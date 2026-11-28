import api from "./api";

import {
    setCsrfToken,
    clearCsrfToken,
} from "./csrfToken";

export const getCsrfToken = async (): Promise<string> => {
    const response = await api.get<{ requestToken: string }>(
        "/auth/csrf"
    );

    const token = response.data.requestToken;

    setCsrfToken(token);

    return token;
};

export const refreshCsrfToken = async (): Promise<string> => {
    return getCsrfToken();
};

export { clearCsrfToken };