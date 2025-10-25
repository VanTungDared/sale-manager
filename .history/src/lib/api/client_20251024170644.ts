import axios, { type AxiosRequestConfig } from 'axios'

export const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'https://deli.world-awards.org',
})

instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

export const customInstance = <TData, TVariables = unknown>(
    config: AxiosRequestConfig<TVariables>
) => {
    return instance.request<TData>(config)
}
