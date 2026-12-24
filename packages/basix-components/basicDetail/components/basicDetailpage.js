import {h} from 'vue'

import BasicDetailContainer from '@/components/basicPage/components/basicDetailContainer.js.vue'
const BasicDetailPageProps = {
  title: String,
  pageDescription: Object
}
export default {
  name: 'BasicDetailPage',
  props: BasicDetailPageProps,
  setup(props) {
    const buildDetailPage = () => {
      return h(BasicDetailContainer, {
        pageDescription: props.pageDescription,
        title: props.title
      })
    }
    return buildDetailPage
  }
}