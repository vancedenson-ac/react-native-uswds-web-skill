import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { useUSWDSTheme } from '@/uswds';

type TabIconName = React.ComponentProps<typeof FontAwesome>['name'];

function TabBarIcon({ name, color }: { name: TabIconName; color: string }) {
  return <FontAwesome size={24} style={{ marginBottom: -2 }} name={name} color={color} />;
}

export default function TabLayout() {
  const theme = useUSWDSTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.base,
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          borderTopColor: theme.colors['base-lighter'],
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: 'Inventory',
          tabBarLabel: 'Inventory',
          tabBarIcon: ({ color }) => <TabBarIcon name="list-alt" color={color} />,
        }}
      />
    </Tabs>
  );
}
