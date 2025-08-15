import React, { useState } from 'react';

import {
    ServicesContainer,
    ServiceCard,
    ServiceTitle,
    ServiceDescription,
    Container,
} from "./UslugiStyle";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import Button from "../../components/Button/Button";

export default function Uslugi() {


    const [flipped, setFlipped] = useState(null);

    const handleCardClick = (index) => {
        setFlipped(flipped === index ? null : index);
    };

    return (
        <Container>
            <Header />

            <ServicesContainer>
                <h1>Нашите услуги се прилагодени за сите<br/> видови потреби, обезбедувајќи врвен<br/> квалитет и
                    стручност
                </h1>
                {[
                    {
                        title: "Услуги за Управување со Проекти и Консултативни Услуги",
                        description: "Услуги за управување со градежништво, надгледување на фазите на планирање, проектирање и изградба на проектите."
                    },
                    {
                        title: "Структурно Инженерство",
                        description: "Нудиме експертиза во проектирање и анализа на структурните компоненти на зградите."
                    },
                    {title: "Нова Градба", description: "Изградба на нови објекти со врвен квалитет и прецизност."},
                    {
                        title: "Реновирање, вклучувајќи Проекти за Подобрување на Станарите",
                        description: "Реновирање на постоечки структури и адаптирање на простори за нови потреби."
                    },
                    {
                        title: "Дизајн-Изградба",
                        description: "Преку нашиот дизајн-изградба модел, нудиме ефикасност и контрола на сите аспекти на проектот."
                    },
                    {
                        title: "Уривање",
                        description: "Отстранување на старите објекти и подготовка на локацијата за нови проекти."
                    },
                    {
                        title: "Целосно Градење и Развој на Селективна Локација",
                        description: "Специјализирани сме во управување со сите аспекти на развојот на локацијата, од расчистување до изградба."
                    },
                    {
                        title: "Комерцијални Згради",
                        description: "Изградба на комерцијални простори како што се канцелариски згради и трговски центри."
                    },
                    {
                        title: "Индустриски Згради",
                        description: "Изградба на индустриски објекти како фабрики и магацини."
                    },
                    {
                        title: "Градење на Малопродажни Простори",
                        description: "Нудиме услуги за изградба на малопродажни простори и трговски центри."
                    },
                    {
                        title: "Ископување",
                        description: "Специјализирани сме во ископување и подготовка на локациите за градежни проекти."
                    },
                    {
                        title: "Подземни Комунални Услуги",
                        description: "Управување со подземни комунални услуги и инсталации на локациите."
                    }
                ].map((service, index) => (
                    <ServiceCard key={index}>
                        <div className={`card-inner ${flipped === index ? "flipped" : ""}`}
                             onClick={() => handleCardClick(index)}>
                            <div className="card-front">
                                <ServiceTitle>{service.title}</ServiceTitle>
                                <Button text="ДОЗНАЈ ПОВЕЌЕ" onClick={() => handleCardClick(index)}/>
                            </div>
                            <div className="card-back">
                                <ServiceDescription>{service.description}</ServiceDescription>
                            </div>
                        </div>
                    </ServiceCard>
                ))}
            </ServicesContainer>

            <Footer/>
        </Container>
    );
}
