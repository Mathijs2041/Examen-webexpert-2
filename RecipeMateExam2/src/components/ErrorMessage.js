import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

export default function ErrorMessage({ message }) {
    if (!message) {
        return null;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FEE2E2',
        borderColor: '#FCA5A5',
        borderWidth: 1,
        padding: 12,
        borderRadius: 14,
        marginTop: 10,
    },
    text: {
        color: colors.danger,
        fontWeight: '700',
        lineHeight: 20,
    },
});