import React, { useCallback, useEffect, useState } from 'react';
import {
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import LoadingView from '../components/LoadingView';
import RecipeCard from '../components/RecipeCard';

import { searchMeals } from '../api/mealsApi';
import { useFavorites } from '../context/FavoritesContext';
import { getRecipesCache, saveRecipesCache } from '../storage/asyncStorage';
import { colors } from '../theme/colors';

export default function HomeScreen({ navigation }) {
    const { isFavorite } = useFavorites();

    const [query, setQuery] = useState('chicken');
    const [recipes, setRecipes] = useState([]);
    const [error, setError] = useState('');
    const [offlineMessage, setOfflineMessage] = useState('');
    const [cacheInfo, setCacheInfo] = useState('');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadRecipes = useCallback(async (searchQuery = 'chicken', isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError('');
            setOfflineMessage('');
            setCacheInfo('');

            const results = await searchMeals(searchQuery);

            setRecipes(results);

            if (results.length > 0) {
                await saveRecipesCache(results);
            }

            if (results.length === 0) {
                setError('Geen recepten gevonden voor deze zoekterm.');
            }
        } catch (err) {
            const cached = await getRecipesCache();

            if (cached?.recipes?.length) {
                setRecipes(cached.recipes);
                setOfflineMessage('Je bekijkt offline opgeslagen recepten.');

                if (cached.savedAt) {
                    const savedDate = new Date(cached.savedAt).toLocaleString('nl-BE');
                    setCacheInfo(`Cache opgeslagen op ${savedDate}.`);
                }
            } else {
                setError('Recepten laden is mislukt. Controleer je internetverbinding.');
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        loadRecipes('chicken');
    }, [loadRecipes]);

    function handleSearch() {
        if (!query.trim()) {
            setError('Geef een zoekterm in.');
            return;
        }

        loadRecipes(query);
    }

    if (loading) {
        return <LoadingView message="Recepten worden geladen..." />;
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <View style={styles.searchBox}>
                <Text style={styles.title}>Zoek recepten</Text>
                <Text style={styles.subtitle}>
                    Zoek bijvoorbeeld op chicken, pasta, beef, salmon of cake.
                </Text>

                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Typ een zoekterm..."
                    returnKeyType="search"
                    onSubmitEditing={handleSearch}
                    style={styles.input}
                />

                <View style={styles.buttonWrapper}>
                    <AppButton title="Zoeken" onPress={handleSearch} />
                </View>

                <ErrorMessage message={error} />

                {offlineMessage ? (
                    <View style={styles.offlineBox}>
                        <Text style={styles.offlineTitle}>{offlineMessage}</Text>
                        {cacheInfo ? <Text style={styles.offlineText}>{cacheInfo}</Text> : null}
                    </View>
                ) : null}
            </View>

            <FlatList
                data={recipes}
                keyExtractor={(item) => item.idMeal}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => loadRecipes(query, true)}
                        tintColor={colors.primary}
                    />
                }
                ListEmptyComponent={
                    <EmptyState
                        title="Geen recepten"
                        description="Probeer een andere zoekterm."
                    />
                }
                renderItem={({ item, index }) => (
                    <RecipeCard
                        recipe={item}
                        index={index}
                        isFavorite={isFavorite(item.idMeal)}
                        onPress={() =>
                            navigation.navigate('RecipeDetail', {
                                idMeal: item.idMeal,
                                title: item.strMeal,
                            })
                        }
                    />
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    searchBox: {
        paddingHorizontal: 18,
        paddingTop: 14,
        paddingBottom: 8,
    },
    title: {
        color: colors.text,
        fontSize: 26,
        fontWeight: '900',
    },
    subtitle: {
        marginTop: 4,
        marginBottom: 14,
        color: colors.muted,
        lineHeight: 22,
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
    buttonWrapper: {
        marginTop: 10,
    },
    offlineBox: {
        marginTop: 10,
        backgroundColor: '#FEF3C7',
        borderColor: '#F59E0B',
        borderWidth: 1,
        borderRadius: 14,
        padding: 12,
    },
    offlineTitle: {
        color: colors.warning,
        fontWeight: '900',
    },
    offlineText: {
        marginTop: 4,
        color: colors.warning,
        fontWeight: '700',
    },
    list: {
        padding: 18,
        paddingBottom: 28,
    },
});