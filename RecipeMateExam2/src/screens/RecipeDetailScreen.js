import React, { useEffect, useMemo, useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import ErrorMessage from '../components/ErrorMessage';
import LoadingView from '../components/LoadingView';

import { getMealById } from '../api/mealsApi';
import { useFavorites } from '../context/FavoritesContext';
import { colors } from '../theme/colors';
import { getIngredients } from '../utils/recipeUtils';

export default function RecipeDetailScreen({ route, navigation }) {
    const { idMeal, title } = route.params || {};

    const { toggleFavorite, isFavorite } = useFavorites();

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState('');

    const ingredients = useMemo(() => getIngredients(recipe), [recipe]);
    const favorite = recipe ? isFavorite(recipe.idMeal) : false;

    useEffect(() => {
        navigation.setOptions({
            title: title || 'Receptdetails',
        });
    }, [navigation, title]);

    useEffect(() => {
        async function loadRecipe() {
            try {
                setLoading(true);
                setError('');

                if (!idMeal) {
                    throw new Error('Geen recept ID gevonden.');
                }

                const data = await getMealById(idMeal);
                setRecipe(data);
            } catch (err) {
                setError(err.message || 'Recept laden is mislukt.');
            } finally {
                setLoading(false);
            }
        }

        loadRecipe();
    }, [idMeal]);

    async function handleToggleFavorite() {
        if (!recipe) {
            return;
        }

        try {
            setActionLoading(true);
            await toggleFavorite(recipe);
        } catch (err) {
            Alert.alert('Fout', 'Favoriet aanpassen is mislukt.');
        } finally {
            setActionLoading(false);
        }
    }

    async function handleShare() {
        if (!recipe) {
            return;
        }

        try {
            await Share.share({
                title: recipe.strMeal,
                message: `Bekijk dit recept in RecipeMate: ${recipe.strMeal}\n\nCategorie: ${
                    recipe.strCategory || 'Onbekend'
                }\nRegio: ${recipe.strArea || 'Onbekend'}`,
            });
        } catch (err) {
            Alert.alert('Fout', 'Delen is mislukt.');
        }
    }

    if (loading) {
        return <LoadingView message="Receptdetails worden geladen..." />;
    }

    if (error) {
        return (
            <SafeAreaView style={styles.safeArea} edges={['bottom']}>
                <View style={styles.errorContainer}>
                    <ErrorMessage message={error} />
                    <AppButton title="Terug naar recepten" onPress={() => navigation.goBack()} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <ScrollView contentContainerStyle={styles.container}>
                <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />

                <View style={styles.card}>
                    <Text style={styles.title}>{recipe.strMeal}</Text>

                    <Text style={styles.meta}>
                        {recipe.strCategory || 'Categorie onbekend'} • {recipe.strArea || 'Regio onbekend'}
                    </Text>

                    <View style={styles.actions}>
                        <AppButton
                            title={
                                actionLoading
                                    ? 'Bezig...'
                                    : favorite
                                        ? 'Verwijder favoriet'
                                        : 'Maak favoriet'
                            }
                            variant={favorite ? 'danger' : 'primary'}
                            onPress={handleToggleFavorite}
                        />

                        <AppButton title="Deel recept" variant="outline" onPress={handleShare} />
                    </View>

                    <Text style={styles.sectionTitle}>Ingrediënten</Text>

                    {ingredients.length > 0 ? (
                        ingredients.map((item) => (
                            <View key={item.id} style={styles.ingredientRow}>
                                <Text style={styles.bullet}>•</Text>
                                <Text style={styles.ingredientText}>
                                    {item.measure ? `${item.measure} ` : ''}
                                    {item.name}
                                </Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.emptyText}>Geen ingrediënten gevonden.</Text>
                    )}

                    <Text style={styles.sectionTitle}>Bereiding</Text>

                    <Text style={styles.instructions}>
                        {recipe.strInstructions || 'Geen instructies beschikbaar.'}
                    </Text>

                    {recipe.strYoutube ? (
                        <>
                            <Text style={styles.sectionTitle}>Video</Text>
                            <Text style={styles.linkText}>{recipe.strYoutube}</Text>
                        </>
                    ) : null}
                </View>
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
        paddingBottom: 30,
    },
    image: {
        width: '100%',
        height: 280,
        backgroundColor: colors.border,
    },
    card: {
        marginTop: -26,
        marginHorizontal: 18,
        backgroundColor: colors.white,
        borderRadius: 24,
        padding: 18,
        borderWidth: 1,
        borderColor: colors.border,
    },
    title: {
        fontSize: 28,
        fontWeight: '900',
        color: colors.text,
    },
    meta: {
        marginTop: 8,
        color: colors.primaryDark,
        fontWeight: '800',
    },
    actions: {
        marginTop: 18,
        gap: 10,
    },
    sectionTitle: {
        marginTop: 24,
        marginBottom: 10,
        color: colors.text,
        fontSize: 21,
        fontWeight: '900',
    },
    ingredientRow: {
        flexDirection: 'row',
        marginBottom: 7,
    },
    bullet: {
        color: colors.primary,
        fontSize: 18,
        marginRight: 8,
    },
    ingredientText: {
        flex: 1,
        color: colors.text,
        fontSize: 15,
        lineHeight: 22,
    },
    emptyText: {
        color: colors.muted,
        fontStyle: 'italic',
    },
    instructions: {
        color: colors.text,
        fontSize: 15,
        lineHeight: 24,
    },
    linkText: {
        color: colors.primaryDark,
        fontWeight: '800',
        lineHeight: 22,
    },
    errorContainer: {
        padding: 18,
    },
});