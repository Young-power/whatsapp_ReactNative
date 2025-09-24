import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from 'expo-router'
import FontAwesome from '@expo/vector-icons/FontAwesome';
const LodingOpenApp = () => {
  const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({
      headerShown: false
    })


  })
  return (
    <View className='flex-1'>
      <View className='flex-1 justify-center items-center'>
        <FontAwesome name="whatsapp" size={70} color="#10b981" style={styles.iconWhatsapp} />
        <View className='absolute mt-[600] items-center j'>
          <Text className='text-lg font-bold'>From</Text>
          <Text className='text-green-500 italic font-extrabold text-xl'  >Mahaman Kamagaté</Text>
        </View>
      </View>


    </View>

  )
}

export default LodingOpenApp

const styles = StyleSheet.create({
  iconWhatsapp: {
    fontWeight: "bold"
  }
})