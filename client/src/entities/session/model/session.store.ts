import { action, computed, flow, makeObservable, observable } from 'mobx';
import { httpClient, localStorageService } from '@/shared/lib';
import { LC_AUTH_KEY } from '@/shared/const.ts';
import { HttpClientError } from '@/shared/lib/http-client.ts';
import type {AuthResponse} from "@/entities/session/model/auth-response.type.ts";

export class SessionStore {
    authKey: string | undefined = undefined;
    isAuthorized = false;
    isLoading = false;
    isSessionResolved = false;
    error: string | null = null;

    constructor() {
        makeObservable(this, {
            authKey: observable,
            isAuthorized: observable,
            isLoading: observable,
            isSessionResolved: observable,
            error: observable,
            hasAuthKey: computed,
            login: flow.bound,
            restoreSession: flow.bound,
            clearError: action.bound,
        });
    }

    get hasAuthKey(): boolean {
        return Boolean(this.authKey);
    }

    *login(key: string) {
        this.isLoading = true;

        try {
            const response: AuthResponse = yield httpClient.post<AuthResponse>('/auth', {
                key,
            });

            if (!response.success || !response.data?.login) {
                throw new Error('Authentication failed');
            }

            this.authKey = key;
            this.isAuthorized = true;
            localStorageService.set(LC_AUTH_KEY, key);
        } catch (error) {
            this.authKey = undefined;
            this.isAuthorized = false;
            this.error = this.getErrorMessage(error);
            localStorageService.remove(LC_AUTH_KEY);

            throw error;
        } finally {
            this.isLoading = false;
        }
    }

    *restoreSession() {
        this.isLoading = true;
        this.isSessionResolved = false;

        try {
            const authKey = localStorageService.get<string>(LC_AUTH_KEY);

            if (!authKey) {
                this.authKey = undefined;
                this.isAuthorized = false;
                return;
            }

            const response: AuthResponse = yield httpClient.post<AuthResponse>('/auth', {
                key: authKey,
            });

            if (!response.success || !response.data?.login) {
                throw new Error('Authentication failed');
            }

            this.authKey = authKey;
            this.isAuthorized = true;
        } catch (error) {
            this.authKey = undefined;
            this.isAuthorized = false;
            this.error = 'Stored auth key is not valid. Please login again.';
            localStorageService.remove(LC_AUTH_KEY);

        } finally {
            this.isLoading = false;
            this.isSessionResolved = true;
        }
    }

    clearError(): void {
        this.error = null;
    }

    protected getErrorMessage(error: unknown): string {
        if (error instanceof HttpClientError) {
            const response = error.data as AuthResponse | undefined;

            return response?.error?.message ?? error.message;
        }

        if (error instanceof Error) {
            return error.message;
        }

        return 'Unexpected error';
    }
}
