import { ref } from 'vue'
import dayjs from 'dayjs'
const useTime = () => {
  // const time = ref<string>('')
  const baseFormat = 'YYYY-MM-DD HH:mm:ss'
  const getTimeFormat = (time: any, format: string = baseFormat) => {
    const timeStamp = time ? new Date(time) : new Date()
    return dayjs(timeStamp).format(format)
  }
  return { getTimeFormat }
}
export default useTime
