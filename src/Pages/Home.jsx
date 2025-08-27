import React from 'react'
import Container from '../Component/Container'
import Flex from '../Component/Flex'
import Image from '../Component/Image'
import Profile from '../assets/IMG_9632.jpg'

const Home = () => {
  return (
    <>
      <Container className='mt-20'>
        <Flex className='justify-end items-center'>
            <Image src={Profile} className='h-70 w-70 rounded-full'/>
        </Flex>
      </Container>
    </>
  )
}

export default Home
