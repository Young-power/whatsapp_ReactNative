import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const calls = () => {
  return (
    <View className='flex-1 justify-center items-center'>
      <ActivityIndicator size={50} />
      <Text>En cours de conception...</Text>
      <Text className='text-xl font-bold'>Calls</Text>


    </View>
  )
}

export default calls

const styles = StyleSheet.create({})