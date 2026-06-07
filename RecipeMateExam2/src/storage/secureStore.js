import * as SecureStore from 'expo-secure-store';

const AUTH_TOKEN_KEY = 'recipemate_auth_token';
const CURRENT_USER_KEY = 'recipemate_current_user';
const USERS_KEY = 'recipemate_users';

export async function saveAuthSession(token, user) {
    await SecureStore.setItemAsync(AUTH_TOKEN_KEY, token);
    await SecureStore.setItemAsync(CURRENT_USER_KEY, JSON.stringify(user));
}

export async function getAuthSession() {
    const token = await SecureStore.getItemAsync(AUTH_TOKEN_KEY);
    const userJson = await SecureStore.getItemAsync(CURRENT_USER_KEY);

    if (!token || !userJson) {
        return null;
    }

    return {
        token,
        user: JSON.parse(userJson),
    };
}

export async function clearAuthSession() {
    await SecureStore.deleteItemAsync(AUTH_TOKEN_KEY);
    await SecureStore.deleteItemAsync(CURRENT_USER_KEY);
}

export async function getStoredUsers() {
    const usersJson = await SecureStore.getItemAsync(USERS_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
}

export async function saveStoredUsers(users) {
    await SecureStore.setItemAsync(USERS_KEY, JSON.stringify(users));
}