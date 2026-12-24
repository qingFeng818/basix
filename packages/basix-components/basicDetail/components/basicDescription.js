import {h, watch} from 'vue'
import { getClass, getStyle } from '../../basicPage/utils/index'
import { isEmpty } from 'basix-utils'
import {ElIcon, ElTooltip} from 'element-plus'
import {InfoFilled} from '@element-plus/icons-vue'
import tagIcon from '../unitComponent/basicTag'
import { statusMap as tagStatusMap } from '@/constants/pageMap'

export const basicDescriptionProps = {
  fields: Array,
  detailData: Object,
  mainKey: {  
    type:String,
    default:'prop'
  }
}

export default {
  name: 'BasicDescription',
  props: basicDescriptionProps,
  setup(props, { slots, attrs }) {
    const buildTip = (item) => {
      if (!item.tip) return null
      return h(ElTooltip, {
        class: getClass('description-tooltip', item.tooltipClass),
        style: getStyle({}, item.tooltipStyle),
        content: item.tip
      }, h('span', {
        class: getClass('description-tooltip-icon', item.tooltipIconClass),
        style: getStyle({}, item.tooltipIconStyle)
      }, [h(ElIcon, null, () => h(InfoFilled))]))
    }

    const buildLabel = (item) => {
      if (item.renderLabel) return item.renderLabel(item, props.detailData)
      if (item.slotLabel) return slots?.[item.slotLabel]?.(item, props.detailData)
      return h('span', {
        class: getClass(item.labelClass, 'module-label text-[#666]')
      }, [item.label, buildTip(item), ':'])
    }
    const getValue = (item, key, detailData) => {
      if (item.formatter) return item.formatter(detailData, item)
      if (item.tagType) {
        const tagProps = item.tagProps || {}
        if (!tagStatusMap[item.tagType]) return detailData[key] || '-'
        const tag = {
          auto: tagProps.auto || false,
          type: item.tagType,
          label: detailData[item[props.mainKey]] || '-',
          class: getClass(tagProps.class, 'module-tag text-[12px]'),
          style: getStyle({}, tagProps.style)
        }
        return h(tagIcon, tag)
      }
      return detailData[item[props.mainKey]] || '-'
    }
    const buildValue = (item) => {
      if (item.renderValue) return item.renderValue(item, props.detailData)
      if (item.slotValue) return slots?.[item.slotValue]?.(item, props.detailData)
      return h('span', {
        class: getClass(item.valueClass, 'module-value text-ellipsis text-[#121212] ml-[8px]'),
        style: getStyle({}, item.valueStyle)
      }, getValue(item, item[props.mainKey], props.detailData))
    }

    const buildDescription = () => {
      return h('div', {
        class: getClass(attrs.class, 'basic-description grid grid-cols-4 gap-x-24 gap-y-12'),
        style: getStyle(attrs.style, {})
      }, {
        default: () => {
          if (isEmpty(props.fields)) return null
          return props.fields.map((item) => {
            return h('div', {
              class: getClass('module-item flex items-center min-w-0 text-[14px]', item.class),
              style: getStyle({}, item.style),
              key: item.prop
            }, [
              buildLabel(item), 
              buildValue(item)
            ])
          })
        }
      })
    }

    return buildDescription
  }
}