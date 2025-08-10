import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLoginUserUsingGet } from '@/api/userController.ts'
/*
存储登录用户信息的状态
 */
export const useLoginUserStore = defineStore('loginUser', () => {
  const loginUser = ref<API.LoginUserVO>({
    userName: '未登录',
  })

  async function fetchLoginUser() {
    //真实的远程获取用户信息
    const res = await getLoginUserUsingGet()
    if (res.data.code === 0 && res.data.data) {
      loginUser.value = res.data.data
    }
    // setTimeout(() => {
    //   loginUser.value = {username:"测试用户",id:1}
    // }, 3000)
  }

  //设置登录用户
  function setLoginUser(newLoginUSer: any) {
    loginUser.value = newLoginUSer
  }

  return {
    loginUser,
    setLoginUser,
    fetchLoginUser,
  }
})
