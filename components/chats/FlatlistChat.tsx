import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const FlatlistChat = () => {


        type OptionsType = {
            id: number,
            text: string;
        }
    
    const options: OptionsType[] = [
      { id: 1, text: "All" },
      { id: 2, text: "Unread" },
      { id: 3, text: "Favorites 1" },
      { id: 4, text: "Groups" },
      { id: 5, text: "Me" },
      { id: 6, text: "Other" },
      // Doublons pour augmenter à 12
      { id: 7, text: "All 2" },
      { id: 8, text: "Unread 2" },
      { id: 9, text: "Favorites 2" },
      { id: 10, text: "Groups 2" },
      { id: 11, text: "Me 2" },
      { id: 12, text: "Other 2" },
    ];
    return (
        <View className='mt-3'>
            <FlatList
                showsHorizontalScrollIndicator={false}
                horizontal
                contentContainerStyle={{ paddingLeft: 3 }}
                data={options}
                keyExtractor={(item) => (item.id.toString())}
                renderItem={({ item }) => <Text className=' bg-gray-200 font-semibold border py-2 px-5 rounded-full'>{item.text}</Text>}
                ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
            />

        </View>
    )
}

export default FlatlistChat

const styles = StyleSheet.create({})