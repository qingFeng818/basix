export default function useCalculateTextWidth(text, font) {
  let measureCtx = document.createElement('canvas').getContext('2d')

  const textWidthCache = new Map()
  const textCacheLimit = 500

  const clearTextCache = () => {
    if (textWidthCache.size >= textCacheLimit) {
      let n = 50
      for (const k of textWidthCache.keys()) {
        if (n-- <= 0) break
        textWidthCache.delete(k)
      }
    }
  }

  const measureText = (text, font) => {
    const content = String(text ?? '')
    const cacheKey = `${font}|${content}`
    const cached = textWidthCache.get(cacheKey)
    if (cached !== undefined) return cached

    let width = content.length * 14
    if (measureCtx) {
      measureCtx.font = font
      width = measureCtx.measureText(content).width
    }
    clearTextCache()
    textWidthCache.set(cacheKey, width)
    return width
  }
  const clearCache = () => {
    textWidthCache.clear()
    measureCtx.font = ''
    measureCtx.clearRect(
      0,
      0,
      measureCtx.canvas.width,
      measureCtx.canvas.height
    )
    measureCtx = null
  }
  return {
    measureText,
    clearCache
  }
}
