import {h} from 'vue'
import BasicDetailItem, { renderMap, slotMap} from './basicDetailItem'
import basicDescription, { basicDescriptionProps } from './basicDescription'
import { getComponent } from '../utils'

export const basicDetailItemDescriptionProps = {
  title: String,
  ...basicDescriptionProps,
  pageDescription: [Object, Array]
}

export default {
  name: 'basicDetailItemDescription',
  props: basicDetailItemDescriptionProps,
  setup(props, {slots}) {

    const pageDescription = props.pageDescription || {}

    const buildDescription = () => {
      return h(basicDescription, {
        fields: props.fields || [],
        detailData: props.detailData || {},
        mainKey: props.mainKey || 'prop'
      })
    }
    const buildHeaderRight = () => {
      const component = getComponent(pageDescription, renderMap.headerRight, slotMap.headerRight)
      if (component) return component
      return h('div', {
        class: 'flex items-center justify-end gap-x-8'
      }, {
        default: () => slots.headerRight?.() || null
      })
    }
    const buildDetailItemDescription = () => {
      const itemProps = {...(pageDescription.props || {})}
      itemProps.title = props.title || pageDescription.title || ''
      return h(BasicDetailItem, itemProps, {
        headerRight: () => buildHeaderRight(),
        default: () => buildDescription()
      })
    }

    return buildDetailItemDescription
  }
}
