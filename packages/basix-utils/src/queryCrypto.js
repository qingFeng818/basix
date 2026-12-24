
/**
 * 对象 -> Base64 字符串（UTF-8 安全，支持中文值）
 * @param {Object} obj 待编码的 query 对象
 * @returns {String} Base64 字符串
 */
export const encodeQuery = (obj) => {
  const bytes = new TextEncoder().encode(JSON.stringify(obj))
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary)
}

/**
 * Base64 字符串 -> 对象；内容损坏或非 Base64 时返回 {}
 * @param {String} str Base64 字符串（route.query 取出后原样传入，勿二次 decode）
 * @returns {Object} 解码后的 query 对象
 */
export const decodeQuery = (str) => {
  if (!str) return {}
  try {
    const binary = atob(str)
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes)) || {}
  } catch {
    return {}
  }
}

