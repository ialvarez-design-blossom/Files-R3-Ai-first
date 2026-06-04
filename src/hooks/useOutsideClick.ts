import { useEffect, type RefObject } from 'react'

/**
 * Fires `handler` when a mousedown event occurs outside the given `ref` element.
 * @param ref    - Ref attached to the element to watch
 * @param handler - Callback to run when clicking outside
 * @param enabled - Set to false to disable the listener (e.g. when dropdown is closed)
 */
export function useOutsideClick<T extends HTMLElement>(
  ref: RefObject<T>,
  handler: () => void,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return
    const listener = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) handler()
    }
    document.addEventListener('mousedown', listener)
    return () => document.removeEventListener('mousedown', listener)
  }, [ref, handler, enabled])
}
