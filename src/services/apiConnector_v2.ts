// apiConnector.ts
import axios, { AxiosRequestConfig, AxiosResponse, Method } from 'axios';

export const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL_V2 || '',
  timeout: 15000,
});

export const apiConnector = async <T = any>(
  method: Method,
  url: string,
  bodyData?: Record<string, any> | null,
  headers?: Record<string, string> | null,
  params?: Record<string, any> | null
): Promise<AxiosResponse<T>> => {
  const config: AxiosRequestConfig = {
    method,
    url,
    data: bodyData ?? undefined,
    headers: headers ?? undefined,
    params: params ?? undefined,
  };

  return axiosInstance.request<T>(config);
};
