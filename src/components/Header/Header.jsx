import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Text } from "./HeaderStyle";
import logo from "../../assets/image0.jpeg";

export default function Header() {
    const navigate = useNavigate();


    const handleRedirect = (path) => {
        navigate(path);
    };

    return (
        <Container>
            <img src={logo} width={300} height={180} alt="Logo"/>
            <Text>

                <Button onClick={() => handleRedirect("/")}>ПОЧЕТНА</Button>
                <Button onClick={() => handleRedirect("/Uslugi")}>УСЛУГИ</Button>
                <Button onClick={() => handleRedirect("/Proekti")}>ПРОЕКТИ</Button>
                <Button onClick={() => handleRedirect("/Za-Nas")}>ЗА НАС</Button>
            </Text>
        </Container>
    );
}
