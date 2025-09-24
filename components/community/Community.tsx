import React from 'react'
import {  Image,  StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { User } from '../chats/User';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const Community = () => {
     const data: User[] = [
        { id: 1, name: "New Community", img: "../../assets/images/img1.jpeg", time: "today", message: "Bienvenue dans la communauté !" },
        { id: 2, name: "Évènements", img: "../../assets/images/img2.jpeg", time: "yesterday", message: "Prochain concert samedi." },
        { id: 3, name: "Sport", img: "../../assets/images/img3.jpeg", time: "today", message: "Match ce soir à 20h." },
        { id: 4, name: "Éducation", img: "../../assets/images/img4.jpeg", time: "yesterday", message: "Nouveau cours disponible." },
        { id: 5, name: "Informatique", img: "../../assets/images/img5.jpeg", time: "today", message: "Partage de ressources utiles." },
        { id: 6, name: "Voyages", img: "../../assets/images/img6.jpeg", time: "yesterday", message: "Qui veut partir en week-end ?" },
        { id: 7, name: "Famille", img: "../../assets/images/img7.jpeg", time: "today", message: "Déjeuner prévu dimanche." },
        { id: 8, name: "Amis", img: "../../assets/images/img8.jpeg", time: "yesterday", message: "Sortie prévue demain soir." },
        { id: 9, name: "Musique", img: "../../assets/images/img9.jpeg", time: "today", message: "Nouvel album disponible 🎶" },
        { id: 10, name: "Travail", img: "../../assets/images/img10.jpeg", time: "yesterday", message: "Réunion prévue à 15h." },
        { id: 11, name: "Business", img: "../../assets/images/img11.jpeg", time: "today", message: "Nouvelles opportunités à partager." },
        { id: 12, name: "Cuisine", img: "../../assets/images/img12.jpeg", time: "yesterday", message: "Recette du jour : Tiramisu." },
        { id: 13, name: "Santé", img: "../../assets/images/img13.jpeg", time: "today", message: "Conseil bien-être quotidien." },
      ];
  return (
     <View className='mt-3'>
        {data.map((item) => {

          if (item.id === 1) {

            return <TouchableOpacity

              key={item.id}
              className='border-b-1'
              style={{ width: '100%', marginVertical: 10 }}
            >
              <View className='flex-row p-2 items-center justify-center border-b border-gray-300'>
                <FontAwesome  name="users" size={30} color="black" style={styles.icon} />

                <View className='flex-1  ml-3 p-2 rounded-lg'>
                  <View className='flex-row justify-between items-center'>
                    <Text className='font-bold text-2xl'>{item.name}</Text>
                  </View>

                </View>
              </View>

            </TouchableOpacity>
          }



          return <TouchableOpacity

            key={item.id}
            className='border-b-1'
            style={{ width: '100%', marginVertical: 10 }}
          >
            <View className='flex-row p-2 items-center'>
              <Image
                source={require("../../assets/images/im10.jpeg")}
                style={{ width: 70, height: 70, borderRadius: 20 }}
              />

              <View className='flex-1  ml-3 p-2 rounded-lg'>
                <View className='flex-row justify-between items-center'>
                  <Text className='font-bold text-xl'>{item.name}</Text>
                  <Text className='text-gray-600 text-lg'>{item.time}</Text>
                </View>

                <Text className='mt-1 text-base'>{item.message}</Text>
              </View>
            </View>
          </TouchableOpacity>
        })


        }

      </View>
  )
}

export default Community

const styles = StyleSheet.create({
    icon:{
     marginLeft:20
  }
})