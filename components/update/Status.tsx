import { FlatList, Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { data } from '../chats/User'
import Ionicons from '@expo/vector-icons/Ionicons';
const Status = () => {
    return (
        <View className='mt-3'>
            <Text className='text-2xl font-semibold pl-2'>Status</Text>
            <FlatList
                data={data}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                (<View className='w-32 h-52 ml-1 rounded-2xl '>

                    {item.id === 1 ? (
                        <View
                            className='bg-gray-300 rounded-[20] flex-1 justify-center items-center'
                            style={{ width: "100%", height: "100%", overflow: "hidden" }}
                        >

                            <View className='relative'>
                                <Image source={require('../../assets/images/im11.jpeg')} style={{ width: 60, height: 60, borderRadius: 60 / 2, borderWidth: 3, borderColor: "#22c55e", marginLeft: 5, marginTop: 5 }} />
                                <Ionicons name="add-circle-sharp" size={24} color="green" className='absolute bottom-0 right-0 bg-black rounded-full' />
                            </View>
                            <Text className='font-bold mt-3'>Add status</Text>
                        </View>) :
                        <ImageBackground
                            source={require('../../assets/images/im10.jpeg')}
                            style={{ width: "100%", height: "100%", overflow: "hidden" }}
                            className='rounded-[20]'
                            blurRadius={7}

                        >

                            <Image source={require('../../assets/images/im5.jpeg')} style={{ width: 60, height: 60, borderRadius: 60 / 2, borderWidth: 3, borderColor: "#22c55e", marginLeft: 5, marginTop: 5 }} />

                        </ImageBackground>}

                </View>)}
                ItemSeparatorComponent={() => <View style={{ width: 10 }} />}

            />

        </View>
    )
}

export default Status

const styles = StyleSheet.create({})