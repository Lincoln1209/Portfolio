import React, { useState } from 'react'
import Container from '../Component/Container'
import Flex from '../Component/Flex'
import List from './List'
import ListItems from './ListItems'
import Button from './Button'
import { NavLink } from 'react-router'
import Image from './Image'
import Logo from '../assets/logo.png'
import { TbBrandFacebook } from "react-icons/tb";
import { RxTwitterLogo } from "react-icons/rx";
import { RiLinkedinBoxFill } from "react-icons/ri";



const NavBar = () => {


    return (
        <>
            <nav className='text-[#E2DCC8] py-5'>
                <Container>
                    <Flex className="justify-between items-center">
                        <Flex className='gap-12 items-center'>

                        <Image src={Logo} className='w-[29px] h-[29px]'/>
                        <TbBrandFacebook />
                        <RxTwitterLogo />
                        <RiLinkedinBoxFill />
                        </Flex>
                                <List className='flex gap-15'>
                                    <NavLink to="/">
                                    <ListItems className=''>Home</ListItems>
                                    </NavLink>
                                    <NavLink to="/Project">
                                    <ListItems className=''>Project</ListItems>
                                    </NavLink>
                                    <NavLink to="/Awards">
                                    <ListItems className=''>Awards</ListItems>
                                    </NavLink>
                                    <NavLink to="/Testimonials">
                                    <ListItems className=''>Testimonials</ListItems>
                                    </NavLink>
                                    <NavLink to="/Blog">
                                    <ListItems className=''>Blog</ListItems>
                                    </NavLink>
                                    <NavLink to="/Contact">
                                    <ListItems className=''>Contact</ListItems>
                                    </NavLink>
                                </List>
                            <h2>+2 (315) 590 83 68</h2>
                    </Flex>
                </Container>
            </nav>
        </>
    )
}

export default NavBar