import { h } from 'vue'
import { pick } from 'lodash-es'
import {getComponent} from '@/components/basicDetail/utils'

import BasicDetailItem, { renderMap as itemRenderMap, slotMap as itemSlotMap } from './basicDetailItem'
import BasicTable, { tableProps } from '../../basicPage/components/basicTable.js'

const BasicDetailItemTableProps = {
  title: String,
  ...tableProps,
  pageDescription: Object
}

export const renderMap = {
  ...itemRenderMap,
  table: 'table'
}

export const slotMap = {
  ...itemSlotMap,
  table: 'table'
}

export default {
  name: 'BasicDetailItemTable',
  props: BasicDetailItemTableProps,
  setup(props, {slots}) {
    const pageDescription = props.pageDescription || {}

    const buildTable = () => {
      const component = getComponent(pageDescription, renderMap.table, slotMap.table)
      const basicTableProps = pick(props, Object.keys(tableProps))
      basicTableProps.title = props.title || pageDescription?.title || ''
      if (component) return component
      return h(BasicTable, basicTableProps)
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
    
    const buildDetailItemTable = () => {
      const itemProps = {}
      itemProps.title = props.title || pageDescription?.title || ''
      return h(BasicDetailItem, itemProps, {
        headerRight: () => buildHeaderRight(),
        default: () => buildTable()
      })
    }
    return buildDetailItemTable
  }
}