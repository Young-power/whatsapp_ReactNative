import { Image, StyleSheet, Text, TouchableOpacity, View, ViewBase } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';

export interface User {
  id: number;
  name: string;
  img: string;    // chemin de l'image
  time: string;   // ex: "today", "tomorrow"
  message: string;
}

export const data: User[] = [
    { id: 1, name: "Mahman", img: "../../assets/images/img1.jpeg", time: "today", message: "Salut, comment ça va ?" },
    { id: 2, name: "Kamagaté", img: "../../assets/images/img2.jpeg", time: "yesterday", message: "On se voit demain ?" },
    { id: 3, name: "Le stratège", img: "../../assets/images/img3.jpeg", time: "today", message: "J’ai fini le projet !" },
    { id: 4, name: "Mahine", img: "../../assets/images/img4.jpeg", time: "yesterday", message: "Tu es dispo ?" },
    { id: 5, name: "Mk", img: "../../assets/images/img5.jpeg", time: "today", message: "Merci pour ton aide !" },
    { id: 6, name: "Fiona", img: "../../assets/images/img6.jpeg", time: "yesterday", message: "On se retrouve à 14h ?" },
    { id: 7, name: "Aicha", img: "../../assets/images/img7.jpeg", time: "today", message: "J’ai envoyé le document." },
    { id: 8, name: "Samira", img: "../../assets/images/img8.jpeg", time: "yesterday", message: "N’oublie pas la réunion." },
    { id: 9, name: "Sakina", img: "../../assets/images/img9.jpeg", time: "today", message: "Bonne journée !" },
    { id: 10, name: "Yassine", img: "../../assets/images/img10.jpeg", time: "yesterday", message: "Tu peux me rappeler ?" },
    { id: 11, name: "Abraf", img: "../../assets/images/img11.jpeg", time: "today", message: "Super boulot !" },
    { id: 12, name: "Maman", img: "../../assets/images/img12.jpeg", time: "yesterday", message: "À demain !" },
    { id: 13, name: "Kasiim", img: "../../assets/images/img13.jpeg", time: "today", message: "On se parle ce soir ?" },
];
const User = () => {


    const router = useRouter();

   const handleClickUser = (item:any):void =>{

      router.push({
        pathname:"/screen/Message",
        params:item
      })

    }



    return (
              <View className='mt-3'>
                       {data.map((item) => (
                           <TouchableOpacity
                           onPress={()=>handleClickUser(item)}
                               key={item.id}
                               className='border-b-1'
                               style={{ width: '100%', marginVertical: 10 }}
                           >
                               <View className='flex-row p-2 items-center'>
                                   <Image
                                       source={require("../../assets/images/im10.jpeg")}
                                       style={{ width: 70, height: 70, borderRadius: 35 }}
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
       
                       ))}
       
                   </View>
    )
}

export default User

const styles = StyleSheet.create({})