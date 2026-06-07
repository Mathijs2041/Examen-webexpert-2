import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import EmptyState from '../components/EmptyState';
import LoadingView from '../components/LoadingView';
import RecipeCard from '../components/RecipeCard';

import { useFavorites } from '../context/FavoritesContext';
import { colors } from '../theme/colors';

export default function FavoritesScreen({ navigation }) {
    const { favorites, favoritesLoading } = useFavorites();

    if (favoritesLoading) {
        return <LoadingView message="Favorieten worden geladen..." />;
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
            <FlatList
                data={favorites}
                keyExtractor={(item) => item.idMeal}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <EmptyState
                        title="Nog geen favorieten"
                        description="Sla recepten op zodat je ze ook offline makkelijk terugvindt."
                    />
                }
                renderItem={({ item, index }) => (
                    <RecipeCard
                        recipe={item}
                        index={index}
                        isFavorite
                        onPress={() =>
                            navigation.navigate('HomeTab', {
                                screen: 'RecipeDetail',
                                params: {
                                    idMeal: item.idMeal,
                                    title: item.strMeal,
                                },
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
    list: {
        padding: 18,
        paddingBottom: 30,
    },
});