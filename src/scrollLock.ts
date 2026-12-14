let locks = 0

/** 開いている画面の数だけ、背面のスクロールを止める。戻り値を呼ぶと1つ解除する。 */
export function lockScroll(): () => void {
  locks += 1
  document.body.classList.add('is-scroll-locked')
  return () => {
    locks = Math.max(0, locks - 1)
    if (locks === 0) document.body.classList.remove('is-scroll-locked')
  }
}
