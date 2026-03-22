import {flow, makeObservable} from "mobx";
import {httpClient, localStorageService} from "@/shared/lib";
import {LC_AUTH_KEY} from "@/shared/const.ts";

export class SessionStore {
    authKey: string | undefined = undefined;

    constructor() {
        makeObservable(this, {
            auth: flow
        })
    }

    async auth(key: string): Promise<void> {
        try {
            await httpClient.post('/auth', { key });
            this.authKey = key;
            localStorageService.set(LC_AUTH_KEY, key);
        } catch (e) {
            throw e;
        }
    }
}
