import type { AxiosRequestConfig, AxiosResponse } from 'axios'
import type { RequestOptions, Result } from '@/type/axios'

export interface CreateAxiosOptions extends AxiosRequestConfig {
  authenticationScheme?: string
  transform?: AxiosTransform
  requestOptions?: RequestOptions
}

export abstract class transform {
  requestInterceptors?: any
  requestInterceptorsCatch?: any
  responseInterceptors?: any
  responseInterceptorsCatch?: any
}
