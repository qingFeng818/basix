/**
 * 操作按钮布局计算（模块级共享）
 * 列表中大量 OperateBtn 实例共用一份 canvas、测量缓存、布局缓存、ResizeObserver 与调度器，
 * 组件实例本身只维护自己的可见数量，不再各自持有测量逻辑。
 */
import useCalculateTextWidth from './useCalculateTextWidth'
import { onBeforeUnmount } from 'vue'
// import useObserveWidth from '@/hooks/useObserveWidth'
// import useScheduleLayout from './useScheduleLayout'
export default function usePageOperate({moreArrowWidth = 0, iconGap = 0} = {}) {
  let cachedFont

  const setFont = (font) => {
    cachedFont = font
  }
  const getFont = () => cachedFont
  const reduceWidth = 2 + 24

  const { measureText, clearCache } = useCalculateTextWidth()
  // const { observeWidth, unobserveWidth, clearObserverWidth } = useObserveWidth()
  // const { cancelLayout, scheduleLayout, clearLayout } = useScheduleLayout()

  const layoutCache = new Map()
  const layoutCacheLimit = 300

  /**
 * 生成参与宽度计算的文案签名
 * @param {Array} items 操作项配置数组
 */
  const getItemsSignature = (items) =>
    items
      .map((item) =>
        [item.label ?? '', item.icon ? 1 : 0, item.iconSize ?? '', item.paddingX ?? '', item.borderWidth ?? ''].join(':')
      )
      .join('|')

  /**
 * 计算单个操作项宽度：文案 + 图标 + 左右内边距 + 左右边框
 * @param {*} item 操作项配置
 * @param {String} font canvas 字体
 * @param {Number} paddingX 默认左右内边距
 * @param {Number} borderWidth 默认左右边框宽度
 */
  const getItemWidth = (item, font, paddingX, borderWidth) => {
    const boxExtra = ((item.paddingX ?? paddingX) + (item.borderWidth ?? borderWidth)) * 2
    const iconWidth = item.icon ? (item.iconSize ?? 14) + iconGap : 0
    return measureText(item.label || item.title, font) + boxExtra + iconWidth
  }

  /**
 * 计算可见操作项数量
 * 全部放得下时返回全部；放不下时预留「更多」，仍放不下则继续减少可见项
 * @param {Object} options 计算参数
 * @param {Array} options.items 操作项配置数组（已过滤 hidden）
 * @param {Number} options.width 可用宽度
 * @param {Number} options.gap 操作项间距
 * @param {Number} options.paddingX 默认左右内边距
 * @param {Number} options.borderWidth 默认左右边框宽度
 * @param {String} options.moreText 更多按钮文案
 * @param {String} options.font canvas 字体
 */
  const computeVisibleCount = ({
    items,
    width,
    gap = 0,
    paddingX = 0,
    borderWidth = 0,
    moreText = '更多',
    font = 'sans-serif'
  }) => {
    width -= reduceWidth
    const cacheKey = [font, width, gap, paddingX, borderWidth, moreText, getItemsSignature(items)].join('|')
    const cached = layoutCache.get(cacheKey)
    if (cached !== undefined) return cached

    const widths = items.map((item) => getItemWidth(item, font, paddingX, borderWidth))
    const moreWidth = measureText(moreText, font) + (paddingX + borderWidth) * 2 + moreArrowWidth
    const sumFirst = (count) => widths.slice(0, count).reduce((total, itemWidth) => total + itemWidth, 0)
    let count
    if (sumFirst(items.length) + gap * Math.max(items.length - 1, 0) <= width) {
    // 不需要「更多」
      count = items.length
    } else {
    // 预留「更多」，逐个尝试减少可见项直到放得下
      count = items.length - 1
      while (count >= 0 && sumFirst(count) + gap * count + moreWidth > width) {
        count--
      }
      count = Math.max(count, 0)
    }

    if (layoutCache.size >= layoutCacheLimit) layoutCache.clear()
    layoutCache.set(cacheKey, count)
    return count
  }

  const visibleCountMap = new Map()
  const visibleCountMapLimit = 200
  const setCount = (index, count) => {
    visibleCountMap.set(index, count)
    if (visibleCountMap.size >= visibleCountMapLimit) {
      let n = 50
      while (n--) {
        const index = visibleCountMap.keys().next().value
        visibleCountMap.delete(index)
      }
    }
  }

  const getCount = (index) => {
    return visibleCountMap.get(index) || 0
  }

  const clearOperateCache = () => {
    clearCache()
    // clearLayout()
    // clearObserverWidth()
    layoutCache.clear()
    visibleCountMap.clear()
  }

  onBeforeUnmount(() => {
    clearOperateCache()
  })

  return {
    setFont,
    getFont,
    clearOperateCache,
    measureText,
    computeVisibleCount,
    // observeWidth,
    // unobserveWidth,
    // scheduleLayout,
    // cancelLayout,
    setCount,
    getCount
  }
}

