import 'react-native-gesture-handler';

import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import { FavoritesProvider } from './src/context/FavoritesContext';
import AuthNavigator from './src/navigation/AuthNavigator';
import MainDrawer from './src/navigation/MainDrawer';
import { colors } from './src/theme/colors';

function RootNavigation() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return user ? <MainDrawer /> : <AuthNavigator />;
}

export default function App() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <FavoritesProvider>
                    <NavigationContainer>
                        <StatusBar style="dark" />
                        <RootNavigation />
                    </NavigationContainer>
                </FavoritesProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
});