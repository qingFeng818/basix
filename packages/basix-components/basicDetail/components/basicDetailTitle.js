import { h } from 'vue'
// v2 JIT 不支持 bg-[url(...)] 任意值，背景图走 import + inline style
import { getClass, getStyle } from '@/components/basicPage/utils'
import headerBg from '@/assets/img/details/leaseApplyDetailTitle.png'
import useBuildChildren from '@/components/basicDetail/hooks/useBuildChildren.js'

// component
import BasicDetailBackBtn from '@/components/basicDetail/unitComponent/basicDetailBackBtn.js'

export default {
  name: 'BasicDetailTitle',
  props: {
    title: String,
    class: [String, Object, Array],
    backText:String,
    style:Object,
    pageDescription:Object
  },
  setup(props, {slots}) {
    const { buildChildren } = useBuildChildren({ slots })
    const buildBackBtn = () => h(BasicDetailBackBtn, {
      backText:props.backText || $tl('返回')
    })
    const buildTitle = () => {
      return h('span', {
        class: 'text-[20px] text-[#121212] font-medium'
      }, {
        default: () => $tl(props.title || '详情')
      })
    }
    const buildLeft = () => {
      return h('div', {
        class: getClass(props.class, ' flex items-center gap-x-12')
      }, [buildBackBtn(), buildTitle()])
    }
    const buildRight = () => {
      return h('span', {
        class: 'flex items-center gap-x-12' 
      }, props.pageDescription ? buildChildren(props.pageDescription) : slots.right?.())
    }

    const buildHeaderContainer = () => {
      const containerDefaultClass = 'flex items-center justify-between px-16 mb-[16px] h-[60px] rounded-[8px] ]'
      return h('div', {
        class: getClass(props.class, containerDefaultClass),
        style: getStyle(props.style, {
          backgroundImage: `url(${headerBg})`,
          backgroundRepeat: 'no-repeat'
        })
      }, [buildLeft(), buildRight()])
    }
    return buildHeaderContainer
  }
}