import type { AxiosInstance, AxiosResponse, AxiosRequestConfig, AxiosError, AxiosHeaders, AxiosRequestHeaders } from "axios";
import type { CreateAxiosOptions } from "@/type/aixos";

import { isFunction } from "@/utils/is";
import axios from "axios";


export class httpClient {

  private axiosInstance: AxiosInstance;
  private readonly options: CreateAxiosOptions
  constructor(options: CreateAxiosOptions) {
    this.options = options
    this.axiosInstance = axios.create(options)
    this.setupInterceptors()
  }
  /**
   * @description:  构建拦截器实例
   */
  private setupInterceptors() {
    const transform = this.getTransform()
    if (!transform) {
      return
    }
    const { requestInterceptors, requestInterceptorsCatch, responseInterceptors, responseInterceptorsCatch } = transform
    this.axiosInstance.interceptors.request.use((config: AxiosRequestConfig) => {
      if (requestInterceptors && isFunction(requestInterceptors)) {
        config = requestInterceptors(config)
      }
      return requestInterceptors?.(config)
    }, undefined)

  }



  private getTransform() {
    const { transform } = this.options
    return transform
  }
}
