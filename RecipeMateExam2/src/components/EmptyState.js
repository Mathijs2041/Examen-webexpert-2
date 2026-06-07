import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

export default function EmptyState({ title, description }) {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>🍽️</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    icon: {
        fontSize: 46,
        marginBottom: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: '900',
        color: colors.text,
        textAlign: 'center',
    },
    description: {
        marginTop: 8,
        fontSize: 15,
        color: colors.muted,
        textAlign: 'center',
        lineHeight: 22,
    },
});