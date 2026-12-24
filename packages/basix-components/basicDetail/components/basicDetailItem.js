import { h } from 'vue'
import { getClass, getStyle } from '@/components/basicPage/utils'
import basicContainer from './basicContainer'
import BasicDetailItemHeader from './basicDetailItemHeader'
import { getComponent } from '../utils'
/**
 * @description 作为详情的模块组件
 * @item title：详情标题；headerRight：详情标题右侧内容；content：详情内容区域
 */
export const BasicDetailProps = {
  title: String,
  class: [String, Object, Array],
  style: Object,
  pageDescription: [Object, Array]
}
export const slotMap = {
  headerRight: 'headerRight',
  content: 'default'
}
export const renderMap = {
  headerRight: 'headerRight',
  content: 'default'
}
export default {
  name: 'BasicDetailItem',
  props: BasicDetailProps,
  setup(props, {slots}) {
    const pageDescription = props.pageDescription || {}
    const buildHeaderRight = () => {
      const component = getComponent(pageDescription, renderMap.headerRight, slotMap.headerRight)
      if (component) return component
      return h('div', {
        class: 'flex items-center justify-end gap-x-8'
      }, {
        default: () => slots?.[slotMap.headerRight]?.() || ''
      })
    }
    const buildHeader = () => {
      const headerProps = {...pageDescription?.headerProps || {}}
      headerProps.title = props.title || pageDescription.title || ''
      return h(BasicDetailItemHeader, headerProps, {
        headerRight: () => buildHeaderRight()
      })
    }
    const buildContent = () => {
      const component = getComponent(pageDescription, renderMap.content, slotMap.content)
      if (component) return component
      return h('div', {
        class: 'section-content p-16 pt-0'
      }, {
        default: () => slots?.[slotMap.content]?.() || ''
      })
    }
    const buildCardItem = () => {
      return h(basicContainer, {
        class: getClass(props.class, 'section-item bg-[var(--basic-bg-color-normal)] rounded-[8px] mb-[16px] overflow-hidden'),
        style: getStyle(props.style)
      }, {
        default: () => [
          buildHeader(),
          buildContent()
        ]
      })
    }
    return buildCardItem
  }
}