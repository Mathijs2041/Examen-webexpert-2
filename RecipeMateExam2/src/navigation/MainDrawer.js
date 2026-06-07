import React from 'react';
import { Alert } from 'react-native';
import {
    createDrawerNavigator,
    DrawerContentScrollView,
    DrawerItem,
} from '@react-navigation/drawer';

import MainTabs from './MainTabs';
import SettingsScreen from '../screens/SettingsScreen';
import AboutScreen from '../screens/AboutScreen';
import { useAuth } from '../context/AuthContext';
import { colors } from '../theme/colors';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
    const { logout } = useAuth();

    function confirmLogout() {
        Alert.alert('Uitloggen', 'Ben je zeker dat je wil uitloggen?', [
            {
                text: 'Annuleren',
                style: 'cancel',
            },
            {
                text: 'Uitloggen',
                style: 'destructive',
                onPress: logout,
            },
        ]);
    }

    return (
        <DrawerContentScrollView {...props}>
            <DrawerItem
                label="App"
                onPress={() => props.navigation.navigate('Main')}
            />

            <DrawerItem
                label="Instellingen"
                onPress={() => props.navigation.navigate('Settings')}
            />

            <DrawerItem
                label="Over deze app"
                onPress={() => props.navigation.navigate('About')}
            />

            <DrawerItem
                label="Uitloggen"
                onPress={confirmLogout}
            />
        </DrawerContentScrollView>
    );
}

export default function MainDrawer() {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerStyle: {
                    backgroundColor: colors.background,
                },
                headerTintColor: colors.text,
                headerTitleStyle: {
                    fontWeight: '900',
                },
                drawerActiveTintColor: colors.primary,
                drawerInactiveTintColor: colors.text,
                drawerStyle: {
                    backgroundColor: colors.background,
                },
            }}
        >
            <Drawer.Screen
                name="Main"
                component={MainTabs}
                options={{
                    title: 'RecipeMate',
                    drawerLabel: 'App',
                }}
            />

            <Drawer.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    title: 'Instellingen',
                    drawerLabel: 'Instellingen',
                }}
            />

            <Drawer.Screen
                name="About"
                component={AboutScreen}
                options={{
                    title: 'Over deze app',
                    drawerLabel: 'Over deze app',
                }}
            />
        </Drawer.Navigator>
    );
}