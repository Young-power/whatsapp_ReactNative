import {  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Search from '@/components/chats/Search';
import HeaderChat from '@/components/chats/HeaderChat';
import FlatlistChat from '@/components/chats/FlatlistChat';
import User from '@/components/chats/User';
import { useNavigation, useRouter } from 'expo-router';
import LodingOpenApp from '../screen/LodingOpenApp';

const chats = () => {
    const navigation = useNavigation();

    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (loading) {
            navigation.setOptions({
                tabBarStyle: {
                    display: "none"
                }
            })

        } else {
            navigation.setOptions({
                tabBarStyle: {
                    display: "flex",        // réaffiche
                    height: 70,
                    paddingBottom: 10,
                    paddingTop: 1,
                },
            })
        }



        let time = setTimeout(() => {
            setLoading(false);
        }, 1000);

        return () => clearTimeout(time)
    }, [loading]);



    return (
        <>
            {loading ? (<LodingOpenApp />) :
                (<View className='flex-1'>

                    <HeaderChat />
                    <ScrollView showsVerticalScrollIndicator={false} className='bg-white flex-1'>
                        <Search />

                        <FlatlistChat />

                        {/** Message User */}
                        <User />


                    </ScrollView>

                </View>)
            }
        </>




    )
}

export default chats

const styles = StyleSheet.create({})