import { Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      initialRouteName='chats'
      screenOptions={{
        tabBarActiveTintColor: "#86efac",
        tabBarInactiveBackgroundColor: "#fff",
        headerShown: true,
        tabBarStyle: {
          height: 70,
          paddingTop: 1,
          paddingBottom: 10,
        }
      }}>


      <Tabs.Screen
        name="chats"

        options={{
          title: 'WhatsApp',
          headerShown: false,
          tabBarLabel: (color) => (<Text className={`text-lg font-semibold `} >Chats</Text>),
          tabBarIcon: ({ focused }) => (<MaterialIcons name="chat" size={30} color="black" className={`rounded-full `} />)
        }}

      />
      <Tabs.Screen
        name="updates"
        options={{
          title: 'Updates',
          headerTitleStyle: {
            color: "white",
            fontWeight: "bold",
          },
          headerStyle: {
            backgroundColor: "#1e293b"
          },
          headerRight: () => (<View className='flex-row gap-x-5'>
            <Feather name="search" size={24} color="white" />
            <Feather name="more-vertical" size={24} color="white" />
          </View>),
          tabBarLabel: () => (<Text className='text-lg font-semibold'>Updataes</Text>),
          tabBarIcon: () => (<MaterialCommunityIcons name="update" size={30} color="black" />),
        }



        }
      />
      <Tabs.Screen
        name="communities"
        options={{
          title: 'Communities',
          tabBarLabel: () => (<Text className='text-lg font-semibold'>Communities</Text>),
          tabBarIcon: () => (<FontAwesome name="users" size={24} color="black" />),

        }}
      />

      <Tabs.Screen
        name="calls"
        options={
          {
            title: "Calls",
            tabBarLabel: () => (<Text className='text-lg font-semibold'>Calls</Text>),
            tabBarIcon: () => (<Ionicons name="call" size={24} color="black" />),

          }

        }

      />
    </Tabs>
  );
}
