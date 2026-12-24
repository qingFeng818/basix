export default function useScheduleLayout() {
  /**
 * 布局调度：同一帧内所有实例的计算合并到一次 rAF 中执行
 */
  const layoutTasks = new Set()
  let layoutRafId = 0
  const cancelLayout = (task) => {
    layoutTasks.delete(task)
  }

  const scheduleLayout = (task) => {
    layoutTasks.add(task)
    if (layoutRafId) return
    layoutRafId = requestAnimationFrame(() => {
      layoutRafId = 0
      const tasks = [...layoutTasks]
      layoutTasks.clear()
      tasks.forEach((item) => item())
    })
  }

  const clearLayout = () => {
    layoutTasks.clear()
    cancelLayout()
  }
  return {
    clearLayout,
    cancelLayout,
    scheduleLayout
  }
}