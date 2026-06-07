import React, { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import { clearAppCache } from '../storage/asyncStorage';
import { colors } from '../theme/colors';

export default function SettingsScreen() {
    const [enabled, setEnabled] = useState(false);
    const [clearing, setClearing] = useState(false);

    async function handleClearCache() {
        try {
            setClearing(true);
            await clearAppCache();

            Alert.alert(
                'Cache gewist',
                'De opgeslagen recepten-cache is verwijderd. Favorieten blijven bewaard.'
            );
        } catch (error) {
            Alert.alert('Fout', 'Cache wissen is mislukt.');
        } finally {
            setClearing(false);
        }
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <View style={styles.container}>
                <Text style={styles.title}>Instellingen</Text>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <View style={styles.rowText}>
                            <Text style={styles.cardTitle}>Demo instelling</Text>
                            <Text style={styles.description}>
                                Deze switch toont hoe een instellingenpagina kan werken.
                            </Text>
                        </View>

                        <Switch
                            value={enabled}
                            onValueChange={setEnabled}
                            trackColor={{ false: '#D1D5DB', true: '#FDBA74' }}
                            thumbColor={enabled ? colors.primary : colors.white}
                        />
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Offline cache</Text>
                    <Text style={styles.description}>
                        RecipeMate bewaart de laatst geladen recepten. Als de API of internetverbinding
                        niet beschikbaar is, toont de app deze opgeslagen recepten.
                    </Text>

                    <View style={styles.buttonWrapper}>
                        <AppButton
                            title="Cache wissen"
                            variant="outline"
                            loading={clearing}
                            onPress={handleClearCache}
                        />
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Privacy</Text>
                    <Text style={styles.description}>
                        De app gebruikt geen camera of locatie. Login wordt lokaal bewaard via
                        SecureStore. Receptcache en favorieten worden lokaal bewaard via AsyncStorage.
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Versie</Text>
                    <Text style={styles.description}>
                        RecipeMate 1.0.0 — Examenopdracht Web Expert 2.
                    </Text>
                </View>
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
        padding: 22,
    },
    title: {
        fontSize: 30,
        fontWeight: '900',
        color: colors.text,
        marginBottom: 18,
    },
    card: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 22,
        padding: 18,
        marginBottom: 14,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rowText: {
        flex: 1,
        paddingRight: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: colors.text,
    },
    description: {
        marginTop: 8,
        color: colors.muted,
        lineHeight: 22,
    },
    buttonWrapper: {
        marginTop: 16,
    },
});