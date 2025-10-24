export class StorageManager {
    private static prefix = 'checkout_';

    static setItem(key: string, value: any): void {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(this.prefix + key, serializedValue);
        } catch (error) {
            console.error('Erro ao salvar no localStorage:', error);
        }
    }

    static getItem<T>(key: string, defaultValue?: T): T | null {
        try {
            const item = localStorage.getItem(this.prefix + key);
            if (item === null) {
                return defaultValue || null;
            }
            return JSON.parse(item);
        } catch (error) {
            console.error('Erro ao recuperar do localStorage:', error);
            return defaultValue || null;
        }
    }

    static removeItem(key: string): void {
        try {
            localStorage.removeItem(this.prefix + key);
        } catch (error) {
            console.error('Erro ao remover do localStorage:', error);
        }
    }

    static clear(): void {
        try {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith(this.prefix)) {
                    localStorage.removeItem(key);
                }
            });
        } catch (error) {
            console.error('Erro ao limpar localStorage:', error);
        }
    }

    static hasItem(key: string): boolean {
        return localStorage.getItem(this.prefix + key) !== null;
    }
}

export const STORAGE_KEYS = {
    USER: 'user',
    TOKEN: 'token',
} as const;

export const AuthStorage = {
    saveUser: (user: any) => StorageManager.setItem(STORAGE_KEYS.USER, user),
    getUser: () => StorageManager.getItem(STORAGE_KEYS.USER),
    saveToken: (token: string) =>
        StorageManager.setItem(STORAGE_KEYS.TOKEN, token),
    getToken: () => StorageManager.getItem<string>(STORAGE_KEYS.TOKEN),
    clearAuth: () => {
        StorageManager.removeItem(STORAGE_KEYS.USER);
        StorageManager.removeItem(STORAGE_KEYS.TOKEN);
    },
};

