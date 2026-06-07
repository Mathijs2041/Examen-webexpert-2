import React from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';

import AnimatedPressable from './AnimatedPressable';
import { colors } from '../theme/colors';

export default function AppButton({
                                      title,
                                      onPress,
                                      variant = 'primary',
                                      loading = false,
                                      disabled = false,
                                  }) {
    const isOutline = variant === 'outline';
    const isDanger = variant === 'danger';

    return (
        <AnimatedPressable
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.button,
                isOutline && styles.outline,
                isDanger && styles.danger,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={isOutline ? colors.primary : colors.white} />
            ) : (
                <Text
                    style={[
                        styles.text,
                        isOutline && styles.outlineText,
                    ]}
                >
                    {title}
                </Text>
            )}
        </AnimatedPressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 18,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
        width: '100%',
    },
    outline: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.primary,
    },
    danger: {
        backgroundColor: colors.danger,
    },
    text: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '800',
    },
    outlineText: {
        color: colors.primary,
    },
});