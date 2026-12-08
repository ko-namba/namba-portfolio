import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react'
import { MarkdownPlain } from '../content/markdown'
import guide from '../content/yoru-gohan-guide.md?raw'
import {
  amountLabel,
  baseServings,
  buildShoppingList,
  copySelection,
  courses,
  dishById,
  dishesForDay,
  freshMoods,
  freshOffers,
  freshSelection,
  knownDishIds,
  menuSets,
  moodLabel,
  moods as moodCatalog,
  offerIdsAvoidingTaken,
  offersAvoidingTaken,
  scaleQuantity,
  servingChoices,
  takenOnOtherDays,
  shopCategories,
  shoppingNotes,
  weekdays,
  type CourseId,
  type DayMoods,
  type DayOffers,
  type Dish,
  type ExtraItem,
  type MenuSelection,
  type MoodId,
  type ShopCategory,
  type WeekdayId,
} from '../data/yoruGohan'
import './YoruGohanPrototype.css'

const STORAGE_KEY = 'yoru-gohan-plan'
const LEGACY_FAVORITES_KEY = 'yoru-gohan-favorites'

type CourseMenu = Record<CourseId, number>

interface PlanState {
  selection: MenuSelection
  offers: DayOffers
  courseMenu: CourseMenu
  removed: string[]
  extras: ExtraItem[]
  favorites: string[]
  servings: number
  moods: DayMoods
}

function emptyCourseMenu(): CourseMenu {
  return { main: 0, side: 0, soup: 0 }
}

function emptyPlan(): PlanState {
  return {
    selection: freshSelection(),
    offers: freshOffers(),
    courseMenu: emptyCourseMenu(),
    removed: [],
    extras: [],
    favorites: [],
    servings: baseServings,
    moods: freshMoods(),
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function loadPlan(): PlanState {
  const plan = emptyPlan()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const legacy = localStorage.getItem(LEGACY_FAVORITES_KEY)
      if (legacy) plan.favorites = parseFavorites(JSON.parse(legacy))
      return plan
    }
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return plan
    if (isRecord(parsed.selection)) plan.selection = parseSelection(parsed.selection)
    if (Array.isArray(parsed.removed)) {
      plan.removed = parsed.removed.filter((item): item is string => typeof item === 'string')
    }
    if (Array.isArray(parsed.extras)) plan.extras = parseExtras(parsed.extras)
    plan.favorites = parseFavorites(parsed.favorites)
    plan.servings = parseServings(parsed.servings)
    plan.moods = parseMoods(parsed.moods)
    const offers = parseOffers(parsed.offers)
    if (offers) plan.offers = offers
    plan.courseMenu = parseCourseMenu(parsed.courseMenu, parsed.menuIndex)
    return plan
  } catch {
    return plan
  }
}

function parseSelection(value: Record<string, unknown>): MenuSelection {
  const selection = freshSelection()
  for (const day of weekdays) {
    const savedDay = value[day.id]
    if (!isRecord(savedDay)) continue
    for (const course of courses) {
      const id = savedDay[course.id]
      if (id === null) {
        selection[day.id][course.id] = null
        continue
      }
      if (typeof id !== 'string' || !knownDishIds([id]).includes(id)) continue
      if (dishById(id).course !== course.id) continue
      selection[day.id][course.id] = id
    }
  }
  return selection
}

function parseCourseMenu(value: unknown, legacyIndex: unknown): CourseMenu {
  const menu = emptyCourseMenu()
  if (typeof legacyIndex === 'number' && menuSets[legacyIndex]) {
    menu.main = legacyIndex
    menu.side = legacyIndex
    menu.soup = legacyIndex
  }
  if (!isRecord(value)) return menu
  for (const course of courses) {
    const index = value[course.id]
    if (typeof index === 'number' && menuSets[index]) menu[course.id] = index
  }
  return menu
}

function parseServings(value: unknown): number {
  return typeof value === 'number' && servingChoices.some((count) => count === value) ? value : baseServings
}

function parseMoods(value: unknown): DayMoods {
  const saved = freshMoods()
  if (!isRecord(value)) return saved
  const known = new Set<string>(moodCatalog.map((item) => item.id))
  for (const day of weekdays) {
    const mood = value[day.id]
    if (mood === null) {
      saved[day.id] = null
      continue
    }
    if (typeof mood === 'string' && known.has(mood)) saved[day.id] = mood as MoodId
  }
  return saved
}

function parseFavorites(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return knownDishIds(value.filter((id): id is string => typeof id === 'string'))
}

function parseOffers(value: unknown): DayOffers | null {
  if (!isRecord(value)) return null
  const offers = freshOffers()
  for (const day of weekdays) {
    const savedDay = value[day.id]
    if (!isRecord(savedDay)) return null
    for (const course of courses) {
      const ids = savedDay[course.id]
      if (!Array.isArray(ids)) return null
      const valid = ids.filter((id): id is string => {
        if (typeof id !== 'string' || !knownDishIds([id]).includes(id)) return false
        return dishById(id).course === course.id
      })
      if (valid.length === 0) return null
      offers[day.id][course.id] = valid
    }
  }
  return offers
}

function parseExtras(value: unknown[]): ExtraItem[] {
  return value.flatMap((item) => {
    if (!isRecord(item) || typeof item.id !== 'string' || typeof item.name !== 'string') return []
    const name = item.name.trim()
    if (!name) return []
    return [{ id: item.id, name }]
  })
}

function YoruGohanPrototype() {
  const addInputId = useId()
  const [plan, setPlan] = useState<PlanState>(emptyPlan)
  const [ready, setReady] = useState(false)
  const [dayId, setDayId] = useState<WeekdayId>('mon')
  const [draft, setDraft] = useState('')
  const [addError, setAddError] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const [menuNote, setMenuNote] = useState<{ course: CourseId; text: string } | null>(null)
  const scrollTarget = useRef<string | null>(null)
  const [recipeId, setRecipeId] = useState<string | null>(null)
  const recipeOpener = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setPlan(loadPlan())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan))
  }, [plan, ready])

  useEffect(() => {
    const id = scrollTarget.current
    if (!id) return
    scrollTarget.current = null
    const heading = document.getElementById(id)
    if (!heading) return
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [plan])

  const { selection, removed, extras, favorites, servings, moods } = plan
  const day = weekdays.find((item) => item.id === dayId) ?? weekdays[0]
  const lines = buildShoppingList(selection, removed, servings)
  const notes = shoppingNotes(selection, servings)
  const total = lines.length + extras.length
  const favoriteNames = favorites.map((id) => dishById(id).name)
  const today = selection[day.id]
  const dayMood = moods[day.id]
  const recipe = recipeId ? dishById(recipeId) : null

  function updatePlan(patch: Partial<PlanState>) {
    setConfirmReset(false)
    setMenuNote(null)
    setPlan((current) => ({ ...current, ...patch }))
  }

  function selectDish(course: CourseId, id: string) {
    if (dishById(id).course !== course) return
    const nextId = selection[day.id][course] === id ? null : id
    const nextSelection = copySelection(selection)
    nextSelection[day.id][course] = nextId
    updatePlan({
      selection: nextSelection,
      offers: offersAvoidingTaken(nextSelection, plan.offers, course, plan.moods),
    })
  }

  function toggleFavorite(id: string) {
    updatePlan({
      favorites: favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id],
    })
  }

  function removeLine(key: string) {
    updatePlan({ removed: removed.includes(key) ? removed : [...removed, key] })
  }

  function removeExtra(id: string) {
    updatePlan({ extras: extras.filter((item) => item.id !== id) })
  }

  function addExtra(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = draft.trim()
    if (!name) {
      setAddError(true)
      return
    }
    setAddError(false)
    updatePlan({ extras: [...extras, { id: `extra-${Date.now()}`, name }] })
    setDraft('')
  }

  function setServings(count: number) {
    if (count === servings) return
    updatePlan({ servings: count })
  }

  function setDayMood(mood: MoodId | null) {
    if (moods[day.id] === mood) return
    const nextMoods = { ...moods, [day.id]: mood }
    const offers: DayOffers = {
      mon: { ...plan.offers.mon },
      tue: { ...plan.offers.tue },
      wed: { ...plan.offers.wed },
      thu: { ...plan.offers.thu },
      fri: { ...plan.offers.fri },
    }
    for (const course of courses) {
      offers[day.id] = {
        ...offers[day.id],
        [course.id]: offerIdsAvoidingTaken(
          day.id,
          course.id,
          selection[day.id][course.id],
          plan.offers[day.id][course.id],
          takenOnOtherDays(selection, course.id, day.id),
          false,
          mood,
        ),
      }
    }
    updatePlan({ moods: nextMoods, offers })
  }

  function loadCourseDay(course: CourseId) {
    const courseLabel = courses.find((item) => item.id === course)?.label ?? ''
    const picked = selection[day.id][course]
    const dayMood = plan.moods[day.id]
    const offerIds = offerIdsAvoidingTaken(
      day.id,
      course,
      picked,
      plan.offers[day.id][course],
      takenOnOtherDays(selection, course, day.id),
      true,
      dayMood,
    )
    setConfirmReset(false)
    setPlan((current) => {
      const offers = {
        mon: { ...current.offers.mon },
        tue: { ...current.offers.tue },
        wed: { ...current.offers.wed },
        thu: { ...current.offers.thu },
        fri: { ...current.offers.fri },
      }
      offers[day.id] = { ...offers[day.id], [course]: offerIds }
      return { ...current, offers }
    })
    scrollTarget.current = `yg-${dayId}-${course}`
    setMenuNote({
      course,
      text: dayMood
        ? `${day.label}の${courseLabel}の候補を入れ替えました。気分は${moodLabel(dayMood)}です。ほかの曜日で選んだ料理は出ません。`
        : `${day.label}の${courseLabel}の候補を入れ替えました。ほかの曜日で選んだ料理は出ません。`,
    })
  }

  function openRecipe(id: string, opener: HTMLElement) {
    recipeOpener.current = opener
    setRecipeId(id)
  }

  function resetPlan() {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    setPlan((current) => ({
      selection: freshSelection(),
      offers: freshOffers(),
      courseMenu: emptyCourseMenu(),
      removed: [],
      extras: [],
      favorites: current.favorites,
      servings: current.servings,
      moods: current.moods,
    }))
    setConfirmReset(false)
    setMenuNote(null)
    setDayId('mon')
  }

  function onServingsKey(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    moveChoice(event, [...servingChoices], current, setServings, (count) => `yg-servings-${count}`)
  }

  function onMoodKey(event: KeyboardEvent<HTMLButtonElement>, current: MoodId | null) {
    const options: (MoodId | null)[] = [null, ...moodCatalog.map((item) => item.id)]
    moveChoice(event, options, current, setDayMood, (mood) => `yg-mood-${day.id}-${mood ?? 'any'}`)
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = weekdays.length - 1
    const next =
      event.key === 'ArrowRight' ? (index + 1) % weekdays.length
      : event.key === 'ArrowLeft' ? (index + last) % weekdays.length
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null
    if (next === null) return
    event.preventDefault()
    const nextDay = weekdays[next]
    setDayId(nextDay.id)
    document.getElementById(`yg-tab-${nextDay.id}`)?.focus()
  }

  return (
    <div className="yg" id="yoru-gohan-app">
      <header className="yg-header">
        <div className="yg-title-row">
          <p className="yg-name">yoru-Gohan</p>
          <button
            type="button"
            className={confirmReset ? 'yg-reset-button is-confirm' : 'yg-reset-button'}
            onClick={resetPlan}
          >
            {confirmReset ? '本当に選択を解除しますか？' : '全献立の選択解除'}
          </button>
        </div>
        {confirmReset && (
          <p className="yg-note-line" role="status">
            お気に入りは残ります。もう一度押すと、選んだ料理が全部外れます。
          </p>
        )}
        <p className="yg-desc">平日5日の主菜・副菜・汁物を選ぶと、土日に買うものが下にまとまります。</p>
        <p className="yg-fav-status" aria-live="polite">
          {favoriteNames.length === 0 ? 'お気に入りはまだありません。' : `お気に入り：${favoriteNames.join('、')}`}
        </p>
        <details className="yg-help-disclosure">
          <summary>使い方</summary>
          <MarkdownPlain source={guide} />
        </details>
        <a className="yg-jump" href="#yg-shopping">
          買い物リストへ
        </a>
      </header>

      <div className="yg-menu" id="yg-menu">
        <div className="yg-tabs" role="tablist" aria-label="曜日">
          {weekdays.map((item, index) => {
            const selected = item.id === day.id
            return (
              <button
                key={item.id}
                id={`yg-tab-${item.id}`}
                className="yg-tab"
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="yg-day-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setDayId(item.id)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                <span>{item.label}</span>
                <span className="yg-tab-state">{selected ? '表示中' : '開く'}</span>
              </button>
            )
          })}
        </div>

        <div
          className="yg-panel"
          id="yg-day-panel"
          role="tabpanel"
          aria-labelledby={`yg-tab-${day.id}`}
        >
          <p className="yg-today" aria-live="polite">
            今見ている日は{day.label}です。気分は{dayMood ? moodLabel(dayMood) : '指定していません'}。主菜は
            {chosenName(today.main)}、副菜は{chosenName(today.side)}、汁物は{chosenName(today.soup)}です。
          </p>
          <div className="yg-setting">
            <p className="yg-setting-label" id={`yg-mood-label-${day.id}`}>
              この日の気分
            </p>
            <div className="yg-choice-row" role="radiogroup" aria-labelledby={`yg-mood-label-${day.id}`}>
              <button
                type="button"
                id={`yg-mood-${day.id}-any`}
                className="yg-choice"
                role="radio"
                aria-checked={dayMood === null}
                tabIndex={dayMood === null ? 0 : -1}
                onClick={() => setDayMood(null)}
                onKeyDown={(event) => onMoodKey(event, null)}
              >
                <span>指定しない</span>
                <span className="yg-tab-state">{dayMood === null ? '選択中' : '選ぶ'}</span>
              </button>
              {moodCatalog.map((item) => {
                const selected = dayMood === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    id={`yg-mood-${day.id}-${item.id}`}
                    className="yg-choice"
                    data-mood={item.id}
                    role="radio"
                    aria-checked={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setDayMood(item.id)}
                    onKeyDown={(event) => onMoodKey(event, item.id)}
                  >
                    <span>{item.label}</span>
                    <span className="yg-tab-state">{selected ? '選択中' : '選ぶ'}</span>
                  </button>
                )
              })}
            </div>
          </div>
          {courses.map((course) => {
            const groups = dishesForDay(
              day.id,
              course.id,
              favorites,
              today[course.id],
              plan.offers[day.id][course.id],
              takenOnOtherDays(selection, course.id, day.id),
              dayMood,
            )
            return (
              <section key={course.id} className="yg-course" aria-labelledby={`yg-${day.id}-${course.id}`}>
                <div className="yg-course-head">
                  <h3 id={`yg-${day.id}-${course.id}`} tabIndex={-1}>
                    {course.label}
                  </h3>
                  <p className="yg-course-lead" role={menuNote?.course === course.id ? 'status' : undefined}>
                    {menuNote?.course === course.id
                      ? menuNote.text
                      : dayMood
                        ? `気分は${moodLabel(dayMood)}です。この気分に合う料理だけ出しています。ほかの曜日で選んだ料理は出ません。`
                        : 'ほかの曜日で選んだ料理は出ません。下のボタンで、この日の候補を入れ替えられます。'}
                  </p>
                </div>
                {groups.fixed.length === 0 ? (
                  <p className="yg-empty">
                    この気分に合う{course.label}は、今の候補にありません。「別の{course.label}」を押すか、気分を変えてください。
                  </p>
                ) : (
                  <ChoiceList
                    dishes={groups.fixed}
                    selectedId={today[course.id]}
                    favorites={favorites}
                    mood={dayMood}
                    onSelect={(id) => selectDish(course.id, id)}
                    onFavorite={toggleFavorite}
                    onOpen={openRecipe}
                  />
                )}
                {groups.extra.length > 0 && (
                  <>
                    <p className="yg-extra-label">お気に入りからも選べます</p>
                    <ChoiceList
                      dishes={groups.extra}
                      selectedId={today[course.id]}
                      favorites={favorites}
                      mood={dayMood}
                      onSelect={(id) => selectDish(course.id, id)}
                      onFavorite={toggleFavorite}
                      onOpen={openRecipe}
                    />
                  </>
                )}
                <div className="yg-course-tools">
                  <button type="button" className="yg-reload" onClick={() => loadCourseDay(course.id)}>
                    別の{course.label}
                  </button>
                </div>
              </section>
            )
          })}
        </div>
      </div>

      <section className="yg-block" id="yg-shopping" aria-labelledby="yg-shopping-heading">
        <h3 id="yg-shopping-heading">買い物リスト</h3>
        <div className="yg-setting">
          <p className="yg-setting-label" id="yg-servings-label">
            何人分
          </p>
          <div className="yg-choice-row" role="radiogroup" aria-labelledby="yg-servings-label">
            {servingChoices.map((count) => {
              const selected = servings === count
              return (
                <button
                  key={count}
                  type="button"
                  id={`yg-servings-${count}`}
                  className="yg-choice"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setServings(count)}
                  onKeyDown={(event) => onServingsKey(event, count)}
                >
                  <span>{count}人</span>
                  <span className="yg-tab-state">{selected ? '選択中' : '選ぶ'}</span>
                </button>
              )
            })}
          </div>
        </div>
        <p className="yg-count" aria-live="polite">
          {total === 0 ? '買い物リストは空です。' : `買うものは${total}点です。`}
        </p>
        {notes.map((note) => (
          <p key={note} className="yg-note-line">
            {note}
          </p>
        ))}
        <p className="yg-note-line">消した材料は自動では戻りません。必要なら下の欄から追加できます。</p>
        <a className="yg-jump" href="#yg-menu">
          献立へ戻る
        </a>

        {total === 0 ? (
          <p className="yg-empty">リストは空です。料理を選ぶか、買うものを追加してください。</p>
        ) : (
          <>
            {shopCategories.map((category) => {
              const group = lines.filter((line) => line.category === category.id)
              if (group.length === 0) return null
              return (
                <div key={category.id} className="yg-group">
                  <h4>{category.label}</h4>
                  <ShoppingLines lines={group} onRemove={removeLine} />
                </div>
              )
            })}
            {extras.length > 0 && (
              <div className="yg-group">
                <h4>自分で追加</h4>
                <ul className="yg-list">
                  {extras.map((item) => (
                    <li key={item.id} className="yg-line">
                      <span className="yg-line-name">{item.name}</span>
                      <button
                        type="button"
                        className="yg-delete"
                        aria-label={`${item.name}を削除`}
                        onClick={() => removeExtra(item.id)}
                      >
                        削除
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        <form className="yg-add" onSubmit={addExtra}>
          <label className="yg-add-label" htmlFor={addInputId}>
            買うものを追加
          </label>
          <div className="yg-add-row">
            <input
              id={addInputId}
              className="yg-add-input"
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value)
                if (addError) setAddError(false)
              }}
              autoComplete="off"
            />
            <button type="submit" className="yg-add-button">
              追加
            </button>
          </div>
          {addError && (
            <p className="yg-error" role="alert">
              入力エラー：名前を入力してください。
            </p>
          )}
        </form>

      </section>

      <p className="yg-footnote">
        料理名も分量も写真も作り方も架空です。献立とお気に入りはこのブラウザに残り、買い物リストはどこにも送信しません。
      </p>
      {recipe && (
        <RecipeDialog
          dish={recipe}
          servings={servings}
          opener={recipeOpener.current}
          onClose={() => setRecipeId(null)}
        />
      )}
    </div>
  )
}

function chosenName(id: string | null) {
  return id ? dishById(id).name : '未選択'
}

function moveChoice<T>(
  event: KeyboardEvent<HTMLButtonElement>,
  options: T[],
  current: T,
  onPick: (value: T) => void,
  elementId: (value: T) => string,
) {
  const index = Math.max(0, options.indexOf(current))
  const last = options.length - 1
  const next =
    event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % options.length
    : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index + last) % options.length
    : event.key === 'Home' ? 0
    : event.key === 'End' ? last
    : null
  if (next === null) return
  event.preventDefault()
  const value = options[next]
  onPick(value)
  document.getElementById(elementId(value))?.focus()
}

function ShoppingLines({
  lines,
  onRemove,
}: {
  lines: { key: string; name: string; quantity: number; unit: string; category: ShopCategory }[]
  onRemove: (key: string) => void
}) {
  return (
    <ul className="yg-list">
      {lines.map((line) => (
        <li key={line.key} className="yg-line">
          <span className="yg-line-name">{line.name}</span>
          <span className="yg-line-qty">{amountLabel(line)}</span>
          <button
            type="button"
            className="yg-delete"
            aria-label={`${line.name}を削除`}
            onClick={() => onRemove(line.key)}
          >
            削除
          </button>
        </li>
      ))}
    </ul>
  )
}

function ChoiceList({
  dishes,
  selectedId,
  favorites,
  mood,
  onSelect,
  onFavorite,
  onOpen,
}: {
  dishes: ReturnType<typeof dishesForDay>['fixed']
  selectedId: string | null
  favorites: string[]
  mood: MoodId | null
  onSelect: (id: string) => void
  onFavorite: (id: string) => void
  onOpen: (id: string, opener: HTMLElement) => void
}) {
  return (
    <ul className="yg-choices">
      {dishes.map((dish) => {
        const selected = dish.id === selectedId
        const favorite = favorites.includes(dish.id)
        return (
          <li key={dish.id}>
            <article className={selected ? 'yg-card is-selected' : 'yg-card'}>
              <button
                type="button"
                className="yg-open"
                onClick={(event) => onOpen(dish.id, event.currentTarget)}
              >
                <img className="yg-photo" src={dish.image} alt="" />
                <span className="yg-dish">{dish.name}</span>
                <span className="yg-minutes">
                  {dish.minutes}分
                  {mood && dish.moods.includes(mood) ? `・${moodLabel(mood)}` : ''}
                </span>
                <span className="yg-open-label">作り方</span>
              </button>
              {dish.note && <p className="yg-card-note">{dish.note}</p>}
              {mood && selected && !dish.moods.includes(mood) && (
                <p className="yg-card-note">この気分とは違います。選択は残しています。</p>
              )}
              <p className="yg-picked" aria-hidden="true">
                {selected ? '選択中' : '\u00a0'}
              </p>
              <button
                type="button"
                className="yg-select"
                aria-pressed={selected}
                onClick={() => onSelect(dish.id)}
              >
                {selected ? '選択をやめる' : 'この日にする'}
              </button>
              <button
                type="button"
                className="yg-favorite"
                aria-pressed={favorite}
                onClick={() => onFavorite(dish.id)}
              >
                {favorite ? '★ お気に入り済み' : '☆ お気に入りに入れる'}
              </button>
            </article>
          </li>
        )
      })}
    </ul>
  )
}

function RecipeDialog({
  dish,
  servings,
  opener,
  onClose,
}: {
  dish: Dish
  servings: number
  opener: HTMLElement | null
  onClose: () => void
}) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.querySelector<HTMLElement>('button')?.focus()
    const previous = opener
    return () => {
      previous?.focus()
    }
  }, [opener])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key !== 'Tab') return
    const dialog = dialogRef.current
    if (!dialog) return
    const items = [...dialog.querySelectorAll<HTMLElement>('button, a[href]')]
    const first = items[0]
    const last = items[items.length - 1]
    if (!first || !last) return
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function onBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="yg-backdrop" onClick={onBackdrop}>
      <div
        ref={dialogRef}
        className="yg-dialog yg-recipe"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <h3 id={titleId}>{dish.name}</h3>
        <p className="yg-recipe-meta">
          {dish.minutes}分。材料の量は{servings}人分です。
          {servings === baseServings ? '' : '手順に書いた調味料は、2人分の目安です。'}
        </p>
        {dish.note && <p>{dish.note}</p>}
        <h4>作り方</h4>
        <ol>
          {dish.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <h4>買うもの</h4>
        <ul>
          {dish.ingredients.map((ingredient) => (
            <li key={`${ingredient.name}-${ingredient.unit}`}>
              {ingredient.name} {amountLabel({ ...ingredient, quantity: scaleQuantity(ingredient.quantity, servings) })}
            </li>
          ))}
        </ul>
        <p>塩、しょうゆ、油、みそ、酒、砂糖、だし、ごはんは、家にあるものとして書いていません。</p>
        <button type="button" className="yg-add-button" onClick={onClose}>
          閉じる
        </button>
      </div>
    </div>
  )
}

export default YoruGohanPrototype
