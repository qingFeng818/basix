
import { getClass, getStyle } from '@/components/basicPage/utils'
import BasicSectionTitle from '../../basicPage/components/basicSectionTitle'
import { getComponent } from '../utils'
import { h } from 'vue'
export const BasicDetailItemHeaderProps = {
  title: String,
  class: [String, Object, Array],
  style: Object,
  leftClass: [String, Object, Array],
  leftStyle: Object,
  rightClass: [String, Object, Array],
  rightStyle: Object,
  pageDescription: [Object, Array]
}
export const slotMap = {
  headerRight: 'headerRight'
}
export const renderMap = {
  headerRight: 'headerRight'
}
export default {  
  name: 'BasicDetailItemHeader',
  props: BasicDetailItemHeaderProps,
  setup(props, { slots }) {
    const title = props.title || ''
    const pageDescription = props.pageDescription || {} 
    const buildHeaderLeft = () => {
      return h(BasicSectionTitle, {
        class: getClass(props.leftClass, '-ml-16 section-header-left gap-x-8'),
        title:$tl(title)
      })
    }
    const buildHeaderRight = () => {
      const component = getComponent(pageDescription, renderMap.headerRight, slotMap.headerRight)
      if (component) return component
      return h('div', {
        class: getClass(props.rightClass, 'flex items-center justify-end section-header-right gap-x-8')
      }, {
        default: () => slots?.[slotMap.headerRight]?.()
      })
    }
    const buildDetailItemHeader = () => {
      return h('div', {
        class: getClass(props.class, 'flex items-center justify-between pr-16 pb-12'),
        style: getStyle({}, props.style)
      }, [
        buildHeaderLeft(),
        buildHeaderRight()
      ])
    }
    return buildDetailItemHeader
  }
}