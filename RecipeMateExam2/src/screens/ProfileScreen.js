import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { colors } from '../theme/colors';

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const { favorites } = useFavorites();

    function confirmLogout() {
        Alert.alert('Uitloggen', 'Ben je zeker dat je wil uitloggen?', [
            {
                text: 'Annuleren',
                style: 'cancel',
            },
            {
                text: 'Uitloggen',
                style: 'destructive',
                onPress: logout,
            },
        ]);
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <View style={styles.container}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </Text>
                </View>

                <Text style={styles.name}>{user?.name}</Text>
                <Text style={styles.email}>{user?.email}</Text>

                <View style={styles.statsCard}>
                    <Text style={styles.statsNumber}>{favorites.length}</Text>
                    <Text style={styles.statsLabel}>opgeslagen favorieten</Text>
                </View>

                <View style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Authenticatie</Text>
                    <Text style={styles.infoText}>
                        Je bent ingelogd met een lokaal demo-account. De sessie wordt bewaard via
                        SecureStore. Favorieten worden lokaal opgeslagen via AsyncStorage.
                    </Text>
                </View>

                <AppButton title="Uitloggen" variant="danger" onPress={confirmLogout} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        padding: 22,
        alignItems: 'center',
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 24,
    },
    avatarText: {
        color: colors.white,
        fontSize: 40,
        fontWeight: '900',
    },
    name: {
        marginTop: 16,
        fontSize: 25,
        fontWeight: '900',
        color: colors.text,
    },
    email: {
        marginTop: 4,
        color: colors.muted,
        fontWeight: '700',
    },
    statsCard: {
        width: '100%',
        marginTop: 26,
        backgroundColor: colors.white,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 22,
        padding: 20,
        alignItems: 'center',
    },
    statsNumber: {
        fontSize: 36,
        color: colors.primary,
        fontWeight: '900',
    },
    statsLabel: {
        color: colors.text,
        fontWeight: '800',
    },
    infoCard: {
        width: '100%',
        marginTop: 16,
        backgroundColor: colors.white,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 22,
        padding: 18,
        marginBottom: 18,
    },
    infoTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: '900',
    },
    infoText: {
        marginTop: 8,
        color: colors.muted,
        lineHeight: 22,
    },
});