const focusable = 'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

/** Tab をダイアログの中だけに留める。端では逆側へ戻す。 */
export function trapTab(
  event: { key: string; shiftKey: boolean; preventDefault: () => void },
  dialog: HTMLElement | null,
) {
  if (event.key !== 'Tab' || !dialog) return
  const items = [...dialog.querySelectorAll<HTMLElement>(focusable)].filter(
    (element) => !element.hasAttribute('disabled'),
  )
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
