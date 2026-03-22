import {env} from '@/shared/lib/utils/env-ultil.ts';

export interface HttpClientRequestOptions extends Omit<RequestInit, 'body'> {
    body?: BodyInit | object | null;
    query?: Record<string, string | number | boolean | null | undefined>;
}

export class HttpClientError extends Error {
    constructor(
        message: string,
        public readonly status: number,
        public readonly data?: unknown,
    ) {
        super(message);
        this.name = 'HttpClientError';
    }
}

class HttpClient {
    constructor(protected readonly baseUrl: string) {}

    async request<T>(
        path = '',
        options: HttpClientRequestOptions = {},
    ): Promise<T> {
        const {query, headers, body, ...requestInit} = options;
        const url = this.buildUrl(path, query);

        const response = await fetch(url, {
            ...requestInit,
            headers: this.buildHeaders(headers, body),
            body: this.buildBody(body),
        });

        if (response.status === 204) {
            return undefined as T;
        }

        const data = await this.parseResponse(response);

        if (!response.ok) {
            throw new HttpClientError(
                `Request failed with status ${response.status}`,
                response.status,
                data,
            );
        }

        return data as T;
    }

    async get<T>(path = '', options: HttpClientRequestOptions = {}): Promise<T> {
        return this.request<T>(path, {
            method: 'GET',
            ...options
        });
    }

    async post<T>(path = '', body?: BodyInit | object | null, options: HttpClientRequestOptions = {}): Promise<T> {
        return this.request<T>(path, {
            method: 'POST',
            body,
            ...options
        });
    }

    async put<T>(path = '', body?: BodyInit | object | null, options: HttpClientRequestOptions = {}): Promise<T> {
        return this.request<T>(path, {
            method: 'PUT',
            body,
            ...options
        });
    }

    async patch<T>(path = '', body?: BodyInit | object | null, options: HttpClientRequestOptions = {}): Promise<T> {
        return this.request<T>(path, {
            method: 'PATCH',
            body,
            ...options
        });
    }

    async delete<T>(path = '', options: HttpClientRequestOptions = {}): Promise<T> {
        return this.request<T>(path, {
            method: 'DELETE',
            ...options
        });
    }

    protected buildUrl(
        path: string,
        query?: HttpClientRequestOptions['query'],
    ): string {
        const normalizedBaseUrl = this.baseUrl.replace(/\/+$/, '');
        const normalizedPath = path.replace(/^\/+/, '');
        const url = new URL(
            normalizedPath ? `${normalizedBaseUrl}/${normalizedPath}` : normalizedBaseUrl,
        );

        if (query) {
            Object.entries(query).forEach(([key, value]) => {
                if (value === undefined || value === null) {
                    return;
                }

                url.searchParams.set(key, String(value));
            });
        }

        return url.toString();
    }

    protected buildHeaders(
        headers: HeadersInit | undefined,
        body: HttpClientRequestOptions['body'],
    ): HeadersInit {
        const preparedHeaders = new Headers(headers);

        if (body && this.isJsonBody(body) && !preparedHeaders.has('Content-Type')) {
            preparedHeaders.set('Content-Type', 'application/json');
        }

        if (!preparedHeaders.has('Accept')) {
            preparedHeaders.set('Accept', 'application/json');
        }

        return preparedHeaders;
    }

    protected buildBody(body: HttpClientRequestOptions['body']): BodyInit | undefined {
        if (body === undefined || body === null) {
            return undefined;
        }

        if (this.isJsonBody(body)) {
            return JSON.stringify(body);
        }

        return body;
    }

    protected async parseResponse(response: Response): Promise<unknown> {
        const contentType = response.headers.get('content-type') ?? '';

        if (contentType.includes('application/json')) {
            return response.json();
        }

        return response.text();
    }

    protected isJsonBody(body: HttpClientRequestOptions['body']): body is object {
        return (
            typeof body === 'object' &&
            !(body instanceof FormData) &&
            !(body instanceof URLSearchParams) &&
            !(body instanceof Blob) &&
            !(body instanceof ArrayBuffer)
        );
    }
}

export const apiClient =  new HttpClient(env('API_URL'));
