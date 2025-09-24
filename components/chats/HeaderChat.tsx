import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Feather from '@expo/vector-icons/Feather'

const HeaderChat = () => {
    return (
        <View className='  bg-slate-800 px-5 pt-16 pb-5 w-full flex-row justify-between items-center ' >
            <View>
                <Text className='text-2xl font-extrabold text-white' >WhatsApp</Text>

            </View>
            <View className='flex-row gap-x-5'>
                <Feather name="camera" size={24} color="white" />
                <Feather name="search" size={24} color="white" />
                <Feather name="more-vertical" size={24} color="white" />
            </View>

        </View>
    )
}

export default HeaderChat

const styles = StyleSheet.create({})