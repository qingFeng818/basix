import { isEmptyArray, isArray } from './type'
export const recursiveArray = (list, children = 'children', callback) => {
  if (isArray(list) && isEmptyArray(list)) return
  list.forEach(item => {
    callback(item)
    if (isArray(item[children]) && !isEmptyArray(item[children])) {
      recursiveArray(item[children], children, callback)
    } 
  })
}

export const recursiveFilterArray = (list, children = 'children', callback) => {
  const arr = []
  if (isArray(list) && !isEmptyArray(list)) {
    list.forEach(item => {
      if (isArray(item[children]) && !isEmptyArray(item[children])) {
        item[children] = recursiveFilterArray(item[children], children, callback)
      }
      if (callback(item)) arr.push(item)
    })
  }
  return arr
}
