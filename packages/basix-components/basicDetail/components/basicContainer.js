
import { h, computed } from 'vue'
import { getClass, getStyle } from '../../basicPage/utils/index'
import { isEmpty } from 'lodash-es'

export default {
  name: 'BasicContainer',
  props:{
    pageDescription:Object,
    containerDescription:Object
  },
  setup(props, { slots }) {
    /** 必须用 computed 而非 setup 里直接取值，否则父组件整体替换描述对象后本组件不会再更新 */
    const pageDescription = computed(() => props.pageDescription || props.containerDescription || {})
    const renderChildren = (item) => {
      if (Array.isArray(item.children) && !isEmpty(item.children)) {
        return buildChildren(item)
      }
      if (item.renderChildren) return item.renderChildren(h, item)
      if (item.text) return item.text
      return null
    }

    /** 描述项是否有可渲染内容，用于决定要不要给组件挂 default 插槽 */
    const hasChildren = (item) =>
      (Array.isArray(item.children) && !isEmpty(item.children)) || !!item.renderChildren || !!item.text

    const buildItem = (item) => {
      if (item.render) return item.render(h, item)
      else if (item.slot) return slots?.[item.slot]?.(item)
      else if (item.component) {
        // 原生标签可以直接传 children；组件必须包成函数插槽，
        // 否则 Vue 会告警「Non-function value encountered for default slot」
        if (typeof item.component === 'string') return h(item.component, item.props, renderChildren(item))
        return hasChildren(item)
          ? h(item.component, item.props, { default: () => renderChildren(item) })
          : h(item.component, item.props)
      } else if (item.text) return item.text
      return slots?.default?.() || null
    }
    const buildChildren = (item) => {
      if (Array.isArray(item.children) && !isEmpty(item.children)) {
        return item.children.map(ele => buildItem(ele))
      }
      return buildItem(item)
    }
    const buildContainer = () => {
      const description = pageDescription.value
      return h('div', {
        class: getClass(description?.class || '', 'basic-container p-16 bg-[#fff]'),
        style: getStyle(description?.style || {}, {})
      }, {
        default: () => buildChildren(description)
      })
    }
    return buildContainer
  }
}