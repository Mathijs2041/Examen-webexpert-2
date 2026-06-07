import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

export default function LoadingView({ message = 'Laden...' }) {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.text}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 28,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
    },
    text: {
        marginTop: 12,
        color: colors.muted,
        fontWeight: '700',
    },
});