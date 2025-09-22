import { ref } from 'vue'
const usePermission = () => {
  const permissionList = ref<string[]>(['admin', 'common'])
  const hasPermission = (permission: string): boolean => {
    return !permission ? true : permissionList.value.includes(permission)
  }
  const setPermissionList = (list: string[]): void => {
    permissionList.value = list
  }
  return { permissionList, hasPermission, setPermissionList }
}
export default usePermission
