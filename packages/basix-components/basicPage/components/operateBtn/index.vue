<script>
import { computed, defineComponent, h, ref, resolveDynamicComponent } from 'vue'
import { ElDropdown, ElDropdownItem, ElDropdownMenu, ElIcon } from 'element-plus'
export const operatePropsMap = {
  label: 'label',
  title: 'title',
  gap: 'gap',
  maxWidth: 'maxWidth',
  moreText: 'moreText',
  paddingX: 'paddingX',
  borderWidth: 'borderWidth',
  width: 'width',
  calOperate: 'calOperate',
  color: 'color'
}
export default defineComponent({
  name: 'OperateBtn',
  props: {
    row: { type: Object, default: () => {} },
    items: { type: Array, default: () => [] },
    [operatePropsMap.gap]: { type: String, default: '6px' },
    [operatePropsMap.maxWidth]: Number,
    [operatePropsMap.moreText]: { type: String, default: '更多' },
    [operatePropsMap.paddingX]: { type: Number, default: 2 },
    [operatePropsMap.borderWidth]: { type: Number, default: 0 },
    [operatePropsMap.width]: { type: Number, default: 150 },
    [operatePropsMap.calOperate]: Object,
    isCalOperate: { type: Boolean, default: true }
  },
  setup(props, { expose }) {
    const calOperate = props[operatePropsMap.calOperate]
    const visibleCount = ref(Number.MAX_SAFE_INTEGER)
    const allItems = computed(() => props.items)
    const visibleItems = computed(() => allItems.value.slice(0, visibleCount.value))
    const restItems = computed(() => allItems.value.slice(visibleCount.value))

    /**
     * @description 获取容器字体，保证 canvas 测量与页面展示一致
     */
    const getFont = () => {
      const font = calOperate.getFont()
      if (font) return font
      const ele = document.querySelector('.operate-btn-container-dyt')
      if (!ele) return '14px sans-serif'
      const sty = window.getComputedStyle(ele)
      const newFont = sty.font || `${sty.fontStyle} ${sty.fontWeight} ${sty.fontSize} ${sty.fontFamily}`
      calOperate.setFont(newFont)
      return newFont
    }

    /**
     * @description 计算当前容器下可展示的操作项数量
     */
    const compute = () => {
      const width = props[operatePropsMap.width]
      // 宽度未就绪时先全部展示，避免闪烁
      if (!width) {
        visibleCount.value = Number.MAX_SAFE_INTEGER
        return
      }

      const count = calOperate.computeVisibleCount({
        width,
        items: allItems.value,
        gap: parseFloat(props[operatePropsMap.gap]) || 0,
        paddingX: props.paddingX,
        borderWidth: props.borderWidth,
        moreText: props.moreText,
        font: getFont()
      })
      if (count !== visibleCount.value) {
        visibleCount.value = count
      }
    }

    /**
     * 操作项样式，保证渲染宽度与 canvas 计算一致
     * @param {*} item 操作项配置
     */
    const getItemStyle = (item) => ({
      padding: `0 ${item.paddingX ?? props.paddingX}px`,
      borderWidth: `${item.borderWidth ?? props.borderWidth}px`,
      borderStyle: 'solid',
      borderColor: 'transparent',
      color: item.color 
    })

    /**
     * 点击可展示的操作项
     * @param {*} item 操作项配置
     * @param {*} index 索引
     */
    const handleClick = (item, index) => {
      if (item.disabled) return
      item.onClick?.(props.row, item, index)
    }

    /**
     * 点击「更多」中的操作项
     * @param {*} item 操作项配置
     */
    const handleCommand = (item) => {
      if (item.disabled) return
      const index = allItems.value.indexOf(item)
      item.onClick?.(props.row, item, index)
    }

    if (props.isCalOperate) compute()

    expose({ computeLayout: compute })

    /**
     * 渲染操作项图标
     * @param {*} item 操作项配置
     */
    const renderIcon = (item) => {
      if (!item.icon) return null
      return h(ElIcon, { size: item.iconSize || 14 }, () => h(resolveDynamicComponent(item.icon)))
    }

    /**
     * 渲染可展示的操作项
     * @param {*} item 操作项配置
     * @param {*} index 索引
     */
    const renderItem = (item, index) =>
      h(
        'span',
        {
          key: item.key ?? index,
          class: ['operate-btn__item', { 'is-disabled': item.disabled }],
          style: getItemStyle(item),
          onClick: (e) => {
            e.stopPropagation()
            handleClick(item, index)
          }
        },
        [renderIcon(item), h('span', item.label || item.title)]
      )

    /**
     * 渲染「更多」下拉中的操作项
     * @param {*} item 操作项配置
     * @param {*} index 索引
     */
    const renderDropdownItem = (item, index) =>
      h(
        ElDropdownItem,
        {
          key: item.key ?? index,
          command: item,
          disabled: item.disabled
        },
        () =>
          h('span', { class: 'operate-btn__dropdown-item' }, [
            renderIcon(item),
            h('span', { class: 'more-label' }, item.label)
          ])
      )

    /**
     * 渲染「更多」下拉容器（超出列宽时展示剩余操作项）
     */
    const renderMore = () => {
      if (!restItems.value.length || !props.isCalOperate) return null
      return h(
        ElDropdown,
        {
          trigger: 'hover',
          placement: 'bottom-end',
          onCommand: handleCommand
        },
        {
          default: () =>
            h('span', { class: 'operate-btn__item operate-btn__more' }, [
              h('span', props[operatePropsMap.moreText])
            ]),
          dropdown: () =>
            h(ElDropdownMenu, null, {
              default: () => restItems.value.map(renderDropdownItem)
            })
        }
      )
    }

    return () =>
      h(
        'div',
        {
          class: 'operate-btn operate-btn-container-dyt',
          style: { gap: props[operatePropsMap.gap] }
        },
        [...visibleItems.value.map(renderItem), renderMore()]
      )
  }
})
</script>

<style scoped lang="scss">
.operate-btn {
  display: flex;
  align-items: center;
  width: 100%;
  overflow: hidden;
  white-space: nowrap;

  &__item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    box-sizing: content-box;
    color: var(--el-color-primary);
    cursor: pointer;

    &:hover {
      color: var(--el-color-primary-light-3);
    }

    &.is-disabled {
      color: var(--el-text-color-disabled);
      cursor: not-allowed;
    }
  }

  &__more {
    flex-shrink: 0;
  }

  &__dropdown-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
}
</style>
