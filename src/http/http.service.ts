import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig } from 'axios';
import { firstValueFrom } from 'rxjs';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

@Injectable()
export class HttpServiceEx {
  constructor(private readonly http: HttpService) {}

  async request<T = any>(method: HttpMethod, url: string, config: AxiosRequestConfig = {}): Promise<T> {
    const resp$ = this.http.request<T>({ method, url, ...config });
    const { data } = await firstValueFrom(resp$);
    return data;
  }

  get<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.request<T>('GET', url, config);
  }

  post<T = any>(url: string, body?: any, config?: AxiosRequestConfig) {
    return this.request<T>('POST', url, { data: body, ...config });
  }
}