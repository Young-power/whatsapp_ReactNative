import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { data, User } from '../chats/User';

const Channel = () => {
    const club: User[] = [
        { id: 1, name: "Real Madrid", img: "../../assets/images/img1.jpeg", time: "18:30", message: "Le match de ce soir est incroyable !" },
        { id: 2, name: "FC Barcelona", img: "../../assets/images/img2.jpeg", time: "09:15", message: "On se retrouve pour regarder le résumé ?" },
        { id: 3, name: "Manchester United", img: "../../assets/images/img3.jpeg", time: "14:45", message: "Nouveau joueur confirmé pour la saison !" },
        { id: 4, name: "Liverpool", img: "../../assets/images/img4.jpeg", time: "21:00", message: "Victoire mémorable hier soir !" },
        { id: 5, name: "Juventus", img: "../../assets/images/img5.jpeg", time: "11:20", message: "Préparation du prochain match en cours." },
        { id: 6, name: "Paris SG", img: "../../assets/images/img6.jpeg", time: "16:50", message: "On organise une séance d'entraînement demain." },
        { id: 7, name: "Bayern Munich", img: "../../assets/images/img7.jpeg", time: "19:10", message: "Résultat du dernier match disponible !" },
        { id: 8, name: "Chelsea", img: "../../assets/images/img8.jpeg", time: "08:40", message: "N’oubliez pas le tournoi ce week-end." },
        { id: 9, name: "Arsenal", img: "../../assets/images/img9.jpeg", time: "20:30", message: "Bonne chance pour le match de ce soir !" },
        { id: 10, name: "AC Milan", img: "../../assets/images/img10.jpeg", time: "10:05", message: "Peux-tu partager les statistiques du match ?" },
        { id: 11, name: "Inter Milan", img: "../../assets/images/img11.jpeg", time: "17:25", message: "Super performance de l’équipe hier !" },
        { id: 12, name: "Atletico Madrid", img: "../../assets/images/img12.jpeg", time: "13:50", message: "On se retrouve pour la prochaine rencontre ?" },
        { id: 13, name: "Borussia Dortmund", img: "../../assets/images/img13.jpeg", time: "22:15", message: "Discussion sur la stratégie du prochain match." },
    ];

    return (
        <View className='mt-7'>

            <View className='flex-row justify-between items-center px-7'>
                <Text className='text-2xl font-bold'>Channels</Text>
                <Text className='text-xl font-semibold text-white bg-gray-400 p-1 px-3 rounded-full'>
                    Explore
                </Text>
            </View>

            <View>
                {club.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        className='border-b-1'
                        style={{ width: '100%', marginVertical: 10 }}
                    >
                        <View className='flex-row p-2 items-center'>
                            <Image
                                source={require('../../assets/images/real.jpeg')}
                                style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 1 }}
                            />

                            <View className='flex-1 ml-3 p-2 rounded-lg'>
                                <View className='flex-row justify-between items-center'>
                                    <Text className='font-bold text-xl'>{item.name}</Text>
                                    <Text className='text-gray-600 text-lg'>{item.time}</Text>
                                </View>

                                <Text className='mt-1 text-base'>{item.message}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

        </View>
    );
};

export default Channel;

const styles = StyleSheet.create({});
