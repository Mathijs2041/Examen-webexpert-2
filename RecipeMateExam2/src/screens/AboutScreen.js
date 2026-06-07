import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';

function InfoCard({ title, children }) {
    return (
        <View style={styles.card}>
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.text}>{children}</Text>
        </View>
    );
}

export default function AboutScreen() {
    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Over RecipeMate</Text>

                <InfoCard title="Concept">
                    RecipeMate is een recepten-app voor de examenopdracht Web Expert 2.
                    Gebruikers kunnen recepten zoeken, details bekijken, favorieten bewaren en
                    recepten delen.
                </InfoCard>

                <InfoCard title="Navigatie">
                    De app gebruikt React Navigation met een drawer navigator, bottom tab navigator
                    en native stack navigator.
                </InfoCard>

                <InfoCard title="Authenticatie">
                    De app bevat lokale demo-authenticatie met registratie, login en logout.
                    De actieve sessie wordt lokaal opgeslagen via Expo SecureStore.
                </InfoCard>

                <InfoCard title="Data">
                    Recepten worden opgehaald via de publieke TheMealDB REST API. Favorieten en
                    API-cache worden lokaal bewaard via AsyncStorage.
                </InfoCard>

                <InfoCard title="Offline functionaliteit">
                    Favorieten blijven offline beschikbaar. Bij internetproblemen kan de app de
                    laatst opgeslagen recepten-cache tonen.
                </InfoCard>

                <InfoCard title="Native functionaliteit">
                    De app gebruikt de native Share-functionaliteit van React Native om recepten
                    te delen via apps op het toestel.
                </InfoCard>

                <InfoCard title="Animaties">
                    De app gebruikt Reanimated voor knopanimaties en Moti voor fade/slide animaties
                    op receptkaarten.
                </InfoCard>

                <InfoCard title="Privacy">
                    RecipeMate gebruikt geen camera, microfoon of locatie. Login, favorieten en
                    cache worden alleen lokaal op het toestel bewaard.
                </InfoCard>

                <InfoCard title="Beperkingen">
                    Authenticatie is lokaal en bedoeld voor demonstratie. Er is geen echte backend
                    en geen synchronisatie tussen toestellen.
                </InfoCard>

                <InfoCard title="Toekomstige verbeteringen">
                    Mogelijke uitbreidingen zijn echte backend-authenticatie, cloudsync, dark mode,
                    boodschappenlijstjes en push notificaties.
                </InfoCard>
            </ScrollView>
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
        paddingBottom: 34,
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
    cardTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: colors.text,
    },
    text: {
        marginTop: 8,
        color: colors.muted,
        lineHeight: 23,
    },
});