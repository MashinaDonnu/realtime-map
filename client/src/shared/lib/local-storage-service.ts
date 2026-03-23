class LocalStorageService {
    set(key: string, value: unknown): void {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
        } catch (error) {
            console.error(`localStorage set error for key "${key}"`, error);
        }
    }

    get<T>(key: string): T | null {
        try {
            const value = localStorage.getItem(key);
            if (!value) {
                return null;
            }
            return JSON.parse(value) as T;
        } catch (error) {
            console.error(`localStorage get error for key "${key}"`, error);
            return null;
        }
    }

    remove(key: string): void {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error(`localStorage remove error for key "${key}"`, error);
        }
    }

    clear(): void {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('localStorage clear error', error);
        }
    }

    has(key: string): boolean {
        try {
            return localStorage.getItem(key) !== null;
        } catch (error) {
            console.error(`localStorage has error for key "${key}"`, error);
            return false;
        }
    }
}

export default new LocalStorageService();
