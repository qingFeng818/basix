export const toString = Object.prototype.toString
export const getType = (target) => toString.call(target).slice(8, -1).toLowerCase()
export const isString = (target) => getType(target) === 'string'
export const isNumber = (target) => getType(target) === 'number'
export const isBoolean = (target) => getType(target) === 'boolean'
export const isObject = (target) => getType(target) === 'object'
export const isArray = (target) => getType(target) === 'array'
export const isFunction = (target) => getType(target) === 'function'
export const isNull = (target) => getType(target) === 'null'
export const isUndefined = (target) => getType(target) === 'undefined'
export const isSymbol = (target) => getType(target) === 'symbol'
export const isDate = (target) => getType(target) === 'date'
export const isRegExp = (target) => getType(target) === 'regexp'
export const isMap = target => getType(target) === 'map'
export const isSet = target => getType(target) === 'set'
export const isWeakMap = target => getType(target) === 'weakmap'
export const isWeakSet = target => getType(target) === 'weakset'
export const isArrayBuffer = target => getType(target) === 'arraybuffer'
export const isUint8Array = target => getType(target) === 'uint8array'
export const isInt32Array = target => getType(target) === 'int32array'
export const isUint32Array = target => getType(target) === 'uint32array'
export const isFloat32Array = target => getType(target) === 'float32array'
export const isFloat64Array = target => getType(target) === 'float64array'



export const isEmptyObject = (target) => isObject(target) && JSON.stringify(target) === '{}'
export const isEmptyArray = (target) => isArray(target) && target.length === 0
export const isEmptyString = (target) => isString(target) && target === ''
export const isEmpty = (target) => isNull(target) || isUndefined(target) || isEmptyString(target) || isEmptyObject(target) || isEmptyArray(target)


export const executeFunction = (fn, ...args) => {
  if (isFunction(fn)) return fn(...args)
  return fn
}
export const isChinese = (str) => {
  if (!isString(str)) return false
  return /[\u4e00-\u9fff\u3400-\u4dbf]/.test(str)
}
export const isAllChinese = (str) => {
  if (!isString(str)) return false
  return /^[\u4e00-\u9fa5]+$/.test(str)
}
export const hasPropertyFn = Object.prototype.hasOwnProperty
export const isOwnProperty = (target, attribute) => {
  return isObject(target) && hasPropertyFn.call(target, attribute)
}
export const isOwnProperties = (target, attributes) => {
  return attributes.some((attribute) => isOwnProperty(target, attribute))
}
export const getPropertiesValue = (target, attributes) => {
  if (isArray(attributes)) {
    let result = null
    for (const attribute of attributes) {
      if (
        !result &&
        isOwnProperty(target, attribute) &&
        !isEmpty(target[attribute])
      ) {
        result = target[attribute]
        break
      }
    }
    return result
  }
  return undefined
}
export const assertAttribute = (condition, rawValue) => condition ? rawValue : undefined

