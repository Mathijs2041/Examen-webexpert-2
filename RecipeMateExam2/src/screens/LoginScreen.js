import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';
import { validateLoginForm } from '../utils/validation';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();

    const [email, setEmail] = useState('demo@recipemate.be');
    const [password, setPassword] = useState('demo123');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin() {
        const validationError = validateLoginForm(email, password);

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);
            setError('');
            await login(email, password);
        } catch (err) {
            setError(err.message || 'Inloggen is mislukt.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <KeyboardAvoidingView
                style={styles.keyboard}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.container}>
                    <Text style={styles.logo}>🍳</Text>
                    <Text style={styles.title}>Welkom bij RecipeMate</Text>
                    <Text style={styles.subtitle}>
                        Zoek recepten, bewaar favorieten en gebruik de app ook offline.
                    </Text>

                    <View style={styles.form}>
                        <Text style={styles.label}>E-mailadres</Text>
                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            placeholder="naam@example.com"
                            autoCapitalize="none"
                            keyboardType="email-address"
                            style={styles.input}
                        />

                        <Text style={styles.label}>Wachtwoord</Text>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Minstens 6 tekens"
                            secureTextEntry
                            style={styles.input}
                        />

                        {error ? (
                            <View style={styles.errorBox}>
                                <Text style={styles.errorText}>{error}</Text>
                            </View>
                        ) : null}

                        <AppButton
                            title="Inloggen"
                            onPress={handleLogin}
                            loading={loading}
                        />

                        <AppButton
                            title="Nieuw account maken"
                            variant="outline"
                            onPress={() => navigation.navigate('Register')}
                        />

                        <Text style={styles.tip}>
                            Eerste keer? Maak eerst een account aan. Daarna kan je met dezelfde gegevens
                            opnieuw inloggen.
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    keyboard: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 22,
    },
    logo: {
        fontSize: 64,
        textAlign: 'center',
    },
    title: {
        marginTop: 12,
        fontSize: 30,
        fontWeight: '900',
        textAlign: 'center',
        color: colors.text,
    },
    subtitle: {
        marginTop: 10,
        fontSize: 16,
        color: colors.muted,
        textAlign: 'center',
        lineHeight: 23,
    },
    form: {
        marginTop: 28,
        gap: 12,
    },
    label: {
        color: colors.text,
        fontWeight: '800',
    },
    input: {
        backgroundColor: colors.white,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
    },
    errorBox: {
        backgroundColor: '#FEE2E2',
        borderColor: '#FCA5A5',
        borderWidth: 1,
        padding: 12,
        borderRadius: 14,
    },
    errorText: {
        color: colors.danger,
        fontWeight: '700',
    },
    tip: {
        marginTop: 8,
        color: colors.muted,
        lineHeight: 20,
        fontSize: 13,
        textAlign: 'center',
    },
});