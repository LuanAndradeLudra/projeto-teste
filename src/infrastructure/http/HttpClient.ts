import axios, { AxiosInstance, AxiosResponse } from 'axios';

export class HttpClient {
  private static instance: HttpClient;
  private readonly client: AxiosInstance;

  private constructor() {
    this.client = axios.create({ timeout: 10_000 });
  }

  static getInstance(): HttpClient {
    if (!HttpClient.instance) {
      HttpClient.instance = new HttpClient();
    }
    return HttpClient.instance;
  }

  get<T = unknown>(url: string): Promise<AxiosResponse<T>> {
    return this.client.get<T>(url);
  }

  getStream(url: string): Promise<AxiosResponse> {
    return this.client.get(url, { responseType: 'stream' });
  }
}
