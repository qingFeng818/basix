import { isFunction } from 'basix-utils'

export default function useObserveWidth() {
  const resizeCallbacks = new WeakMap()
  let sharedResizeObserver = null

  const getSharedResizeObserver = () => {
    if (!sharedResizeObserver && typeof ResizeObserver !== 'undefined') {
      sharedResizeObserver = new ResizeObserver((entries) => {
        entries.forEach((entry) => resizeCallbacks.get(entry.target)?.(entry.contentRect.width))
      })
    }
    return sharedResizeObserver
  }
  
  /**
 * 监听容器宽度
 * @param {Element} el 容器元素
 * @param {Function} callback 宽度变化回调
 */
  const observeWidth = (el, callback) => {
    if (!el || !isFunction(callback)) return
    resizeCallbacks.set(el, callback)
    getSharedResizeObserver()?.observe(el)
  }

  /**
 * 取消监听容器宽度
 * @param {Element} el 容器元素
 */
  const unobserveWidth = (el) => {
    if (!el) return
    resizeCallbacks.delete(el)
    sharedResizeObserver?.unobserve(el)
  }

  const clearObserverWidth = () => {
    resizeCallbacks.clear()
    sharedResizeObserver = null
  }

  return {
    observeWidth,
    unobserveWidth,
    clearObserverWidth
  }
}