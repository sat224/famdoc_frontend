import { defineStore } from 'pinia'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
  const registerNewUser = async (payload: any) => {
    try {
      console.log(payload)
      console.log(import.meta.env.VITE_API_BASE_URL, 'BASE_URL')
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/auth/register`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      )
      const data = await res.json()

      if (res.status === 201 && data) {
        router.push('/auth/login')
      }
    } catch (error) {
      console.log(error, '--error')
    }
  }

  const login = async (payload: any) => {
    try {
      console.log(payload)
      console.log(import.meta.env.VITE_API_BASE_URL, 'BASE_URL')
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        }
      )
      const data = await res.json()
      console.log(data.accessToken, '    accessToken')
      await storeLoggedInUserDetails(data.accessToken)
    } catch (error) {
      console.log(error, '--error')
    }
  }

  async function storeLoggedInUserDetails(token: any) {
    const accessToken = token
    localStorage.setItem('access_token', JSON.stringify(accessToken))
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/users/me`, {
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
      })
      const data = await res.json()
      if (res.status === 200) {
        localStorage.setItem('user', JSON.stringify(data))
        localStorage.setItem('login_status', 'true')
        router.push('/dashboard/me')
      } else {
        localStorage.removeItem('user')
        localStorage.removeItem('login_status')
        router.push('/auth/login')
      }
    } catch (error) {
      localStorage.setItem('login_status', 'false')
    }
  }

  return { registerNewUser, login }
})
