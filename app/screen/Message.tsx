import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { useLocalSearchParams, useNavigation } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';
import Feather from '@expo/vector-icons/Feather';
const Message = () => {
    const data = useLocalSearchParams()
    const navigation = useNavigation();
    const id = data?.id;
    const name = data?.name;
    const message = data?.message;

    useEffect(() => {
        navigation.setOptions({
            title: name,
            headerRight: () => (
                <View style={{ flexDirection: 'row', gap: 12, marginRight: 3 }}>
                    <Feather name="video" size={24} color="black" />
                    <Ionicons name="call" size={24} color="black" />
                    <Ionicons name="ellipsis-vertical" size={24} color="black" />
                </View>
            )
        })
    })


    return (
        <View>
            <Text>{id}</Text>
            <Text>{name}</Text>
            <Text>{message}</Text>

        </View>
    )
}

export default Message

const styles = StyleSheet.create({})