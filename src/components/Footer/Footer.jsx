import {CreditsContainer, FooterContainer, TextContainer} from "./FooterStyle";
import logo from "../../assets/image0.jpeg";
import {FaPhoneVolume} from "react-icons/fa6";
import styled from "styled-components";
import Button from "../Button/Button";
import {MdEmail} from "react-icons/md";
import {PiBuildingOfficeFill} from "react-icons/pi";
import {Linija} from "../../pages/HomePage/HomePageStyle";
import React from "react";


const Tel = styled(FaPhoneVolume)`
    width: 30px;
    height: 30px;
`

const Email = styled(MdEmail)`
    width: 30px;
    height: 30px;
`

const Office = styled(PiBuildingOfficeFill)`
    width: 30px;
    height: 30px;
`


export default function Footer() {
    return (
        <>
    <FooterContainer>
            <img src={logo} width={300} height={180}/>
            <TextContainer>
                <Tel/>
                <h2>077-400-300</h2>
            </TextContainer>
            <TextContainer>
                <Email/>
                <h2>planimetrika.construction@gmail.com</h2>
            </TextContainer>
            <TextContainer>
                <Office/>
                <h2>ПОН-ПЕТОК: 08:00 - 16:00</h2>
            </TextContainer>
            <Button text="ПОБАРАЈ ПОНУДА" redirectTo="/Kontakt"/>
    </FooterContainer>
            <Linija width="100%" marginTop="20px" marginBottom="20px" marginLeft="0"/>
            <CreditsContainer>Desinged by Ljupcho Popov.</CreditsContainer>
        </>


    )
}