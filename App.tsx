// App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import AccountScreen from './src/screens/account/Account';
import HomeScreen from './src/screens/home/Home';
import LoadingScreen from './src/components/LoadingScreen';
import { getTenant } from './src/TenantResolver';

// Define types for the Tab Navigator
type TabParamList = {
  Home: undefined;
  Account: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app initialization - replace this with your actual initialization logic
    const initializeApp = async () => {
      try {
        // Add your app initialization logic here (e.g., load config, check auth, etc.)
        // For now, just a small delay to show the loading screen
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error) {
        console.error('App initialization error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Show loading screen while app is initializing
  if (isLoading) {
    return <LoadingScreen />;
  }

  const Brand = getTenant().default;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: Brand.primaryColor },
          headerTintColor: '#ffffff',
          tabBarActiveTintColor: Brand.primaryColor,
          tabBarIconStyle: { color: Brand.primaryColor },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Account"
          component={AccountScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;