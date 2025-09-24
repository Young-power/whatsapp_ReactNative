import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Feather from '@expo/vector-icons/Feather'

const Search = () => {
    return (
        <TouchableOpacity className='mt-3 px-3   '>
            <View className='relative '>
                <Feather name="search" size={24} color="black" className='absolute ml-5 mt-2 z-30' />
                <TextInput keyboardType='default' placeholder='Search..' className='border rounded-full bg-gray-100 pl-16' />

            </View>
        </TouchableOpacity>
    )
}

export default Search

const styles = StyleSheet.create({})