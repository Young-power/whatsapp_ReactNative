import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Status from '@/components/update/Status'
import Channel from '@/components/update/Channel'

const updates = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false} className='flex-1'>
      <Status />
      <Channel />

    </ScrollView>
  )
}

export default updates

const styles = StyleSheet.create({})