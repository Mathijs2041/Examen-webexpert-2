import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as Crypto from 'expo-crypto';

import {
    clearAuthSession,
    getAuthSession,
    getStoredUsers,
    saveAuthSession,
    saveStoredUsers,
} from '../storage/secureStore';

const AuthContext = createContext(null);

async function hashPassword(password) {
    return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password);
}

function createToken(email) {
    return `local-demo-token-${email}-${Date.now()}`;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function restoreSession() {
            try {
                const session = await getAuthSession();

                if (session?.user) {
                    setUser(session.user);
                }
            } catch (error) {
                console.log('Sessie herstellen mislukt:', error);
            } finally {
                setLoading(false);
            }
        }

        restoreSession();
    }, []);

    async function register({ name, email, password }) {
        const normalizedEmail = email.trim().toLowerCase();
        const users = await getStoredUsers();

        const alreadyExists = users.some((storedUser) => storedUser.email === normalizedEmail);

        if (alreadyExists) {
            throw new Error('Er bestaat al een account met dit e-mailadres.');
        }

        const passwordHash = await hashPassword(password);

        const newUser = {
            id: String(Date.now()),
            name: name.trim(),
            email: normalizedEmail,
            passwordHash,
            createdAt: new Date().toISOString(),
        };

        await saveStoredUsers([...users, newUser]);

        const publicUser = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
        };

        const token = createToken(normalizedEmail);

        await saveAuthSession(token, publicUser);
        setUser(publicUser);
    }

    async function login(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        const users = await getStoredUsers();
        const passwordHash = await hashPassword(password);

        const foundUser = users.find(
            (storedUser) =>
                storedUser.email === normalizedEmail && storedUser.passwordHash === passwordHash
        );

        if (!foundUser) {
            throw new Error('E-mailadres of wachtwoord is fout.');
        }

        const publicUser = {
            id: foundUser.id,
            name: foundUser.name,
            email: foundUser.email,
        };

        const token = createToken(normalizedEmail);

        await saveAuthSession(token, publicUser);
        setUser(publicUser);
    }

    async function logout() {
        await clearAuthSession();
        setUser(null);
    }

    const value = useMemo(
        () => ({
            user,
            loading,
            register,
            login,
            logout,
        }),
        [user, loading]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth moet binnen AuthProvider gebruikt worden.');
    }

    return context;
}