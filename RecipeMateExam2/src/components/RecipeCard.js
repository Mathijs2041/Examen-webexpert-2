import React, { useEffect } from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';

import AnimatedPressable from './AnimatedPressable';
import { colors } from '../theme/colors';

export default function RecipeCard({
                                       recipe,
                                       onPress,
                                       isFavorite = false,
                                       index = 0,
                                   }) {
    const opacity = useSharedValue(0);
    const translateY = useSharedValue(22);

    useEffect(() => {
        const delay = Math.min(index * 60, 480);

        opacity.value = withDelay(
            delay,
            withTiming(1, {
                duration: 350,
                easing: Easing.out(Easing.ease),
            })
        );

        translateY.value = withDelay(
            delay,
            withTiming(0, {
                duration: 350,
                easing: Easing.out(Easing.ease),
            })
        );
    }, [index, opacity, translateY]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            transform: [
                {
                    translateY: translateY.value,
                },
            ],
        };
    });

    return (
        <Animated.View style={animatedStyle}>
            <AnimatedPressable onPress={onPress} style={styles.card}>
                <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />

                <View style={styles.content}>
                    <View style={styles.titleRow}>
                        <Text style={styles.title} numberOfLines={2}>
                            {recipe.strMeal}
                        </Text>

                        {isFavorite ? <Text style={styles.heart}>♥</Text> : null}
                    </View>

                    <Text style={styles.meta} numberOfLines={1}>
                        {recipe.strCategory || 'Categorie onbekend'}
                        {recipe.strArea ? ` • ${recipe.strArea}` : ''}
                    </Text>

                    <Text style={styles.description} numberOfLines={2}>
                        Tik om ingrediënten en instructies te bekijken.
                    </Text>
                </View>
            </AnimatedPressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 22,
        marginBottom: 14,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.border,
        ...Platform.select({
            ios: {
                shadowColor: colors.black,
                shadowOpacity: 0.08,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 8 },
            },
            android: {
                elevation: 3,
            },
        }),
    },
    image: {
        width: '100%',
        height: 190,
        backgroundColor: colors.border,
    },
    content: {
        padding: 16,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
    },
    title: {
        flex: 1,
        color: colors.text,
        fontSize: 19,
        fontWeight: '900',
    },
    heart: {
        color: colors.danger,
        fontSize: 24,
        fontWeight: '900',
    },
    meta: {
        marginTop: 6,
        color: colors.primaryDark,
        fontWeight: '800',
    },
    description: {
        marginTop: 8,
        color: colors.muted,
        lineHeight: 20,
    },
});