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
import { validateRegisterForm } from '../utils/validation';

export default function RegisterScreen() {
    const { register } = useAuth();

    const [name, setName] = useState('Demo Student');
    const [email, setEmail] = useState('demo@recipemate.be');
    const [password, setPassword] = useState('demo123');
    const [confirmPassword, setConfirmPassword] = useState('demo123');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleRegister() {
        const validationError = validateRegisterForm(name, email, password, confirmPassword);

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);
            setError('');

            await register({
                name,
                email,
                password,
            });
        } catch (err) {
            setError(err.message || 'Registreren is mislukt.');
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
                    <Text style={styles.title}>Maak je account</Text>
                    <Text style={styles.subtitle}>
                        Deze demo-app bewaart je account lokaal op dit toestel.
                    </Text>

                    <View style={styles.form}>
                        <Text style={styles.label}>Naam</Text>
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            placeholder="Jouw naam"
                            style={styles.input}
                        />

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

                        <Text style={styles.label}>Herhaal wachtwoord</Text>
                        <TextInput
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            placeholder="Herhaal wachtwoord"
                            secureTextEntry
                            style={styles.input}
                        />

                        {error ? (
                            <View style={styles.errorBox}>
                                <Text style={styles.errorText}>{error}</Text>
                            </View>
                        ) : null}

                        <AppButton
                            title="Account maken"
                            onPress={handleRegister}
                            loading={loading}
                        />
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
        padding: 22,
        justifyContent: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: '900',
        color: colors.text,
        textAlign: 'center',
    },
    subtitle: {
        marginTop: 10,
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
});