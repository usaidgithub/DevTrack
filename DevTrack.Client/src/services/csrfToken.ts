let csrfToken: string | null = null;

export const setCsrfToken = (token: string): void => {
    csrfToken = token;
};

export const getStoredCsrfToken = (): string | null => {
    return csrfToken;
};

export const clearCsrfToken = (): void => {
    csrfToken = null;
};