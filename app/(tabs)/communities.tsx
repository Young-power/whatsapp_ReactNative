import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from 'expo-router'
import Feather from '@expo/vector-icons/Feather';
import { User } from '@/components/chats/User';
import Community from '@/components/community/Community';

const communities = () => {

  const navigation = useNavigation();



  useEffect(() => {
    navigation.setOptions({



      headerRight: () => (
        <Feather name="more-vertical" size={24} style={{ marginRight: 15 }} color="black" />
      ),
    });


  }, [navigation])



  return (

    <ScrollView className='flex-1'>
      <Community />

    </ScrollView>

  )
}

export default communities

const styles = StyleSheet.create({


})