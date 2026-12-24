import { executeFunction, isOwnProperty, isObject } from './type'
export const toPromise = (promise) => {
  const dataKey = 'rows '
  return promise.then(res => {
    if (!res.code) {
      if (res[dataKey]) {
        return [null, {
          rows: res[dataKey] || [],
          total: res.total || 0
        }]
      }
      return [null, res.data]
    }
    return [res, undefined]
  }).catch(err => [err, undefined])
}

export const createCallableWrapper = (builder) => {
  const fn = (props = {}) => builder(props)
  let cached = null
  const base = () => {
    if (!cached)  cached = builder({})
    return cached
  }
  return new Proxy(fn, {
    get(t, p, receiver) {
      const r = base()
      if (isOwnProperty(r, p)) {
        return r[p]
      }
      return Reflect.get(t, p, receiver)
    },
    has(t, p) {
      return isOwnProperty(base(), p) || isOwnProperty(t, p)
    },
    ownKeys(t) {
      return [...new Set([...Reflect.ownKeys(base()), ...Reflect.ownKeys(t)])]
    },
    getOwnPropertyDescriptor(t, p) {
      const r = base()
      if (isOwnProperty(r, p)) {
        return {
          value: r[p],
          enumerable: true,
          configurable: true,
          writable: true
        }
      }
      return Reflect.getOwnPropertyDescriptor(t, p)
    }
  })
}

export const firstMountedNotCallBack = (t, p) => () => {
  if (!isRef(t)) return
  if (isObject(t.value) && !t.value.isNotFirstLoad) {
    t.value.isNotFirstLoad = true
    return
  }
  return t.value?.[p]?.()
}

export const createFetchWrapper = (fn) => async (data, successCallback, errorCallback) => {
  const [err, res] = await toPromise(fn(data))
  if (!err) {
    executeFunction(successCallback, res)
  } else {
    executeFunction(errorCallback, err)
  }
}

