import React, {useEffect, useRef, useState} from 'react'; 
import Header from "../../components/Header/Header";
import {
    Container,
    DownMiddle,
    ImagePart,
    Linija,
    MiddleContainer,
    Numbers,
    Services,
    TopContainer,
    UpperMiddleContainer,
    VideoContainer
} from "./HomePageStyle";
import video from "../../assets/video.mp4";
import Zgrada from "../../assets/zgrada1.1.jpg";
import Park from "../../assets/skejtpark.3.jpg";
import Park1 from "../../assets/skejtpartk.7.jpg";
import Proekt1 from "../../assets/projekt1.4.jpg";
import Krov from "../../assets/krov1.3.jpg";
import Zgrada2 from "../../assets/zgrada2.2.jpg";
import Gazda from "../../assets/gazda.jpg";
import Button from "../../components/Button/Button";
import Footer from "../../components/Footer/Footer";


const AnimatedNumber = ({target}) => {
    const [count, setCount] = useState(0);
    const [isInView, setIsInView] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting) {
                    setIsInView(true);
                }
            },
            {threshold: 0.5}
        );
        observer.observe(ref.current);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (isInView) {
            const interval = setInterval(() => {
                setCount((prevCount) => {
                    if (prevCount < target) {
                        return prevCount + 1;
                    } else {
                        clearInterval(interval);
                        return prevCount;
                    }
                });
            }, 50);

            return () => clearInterval(interval);
        }
    }, [isInView, target]);

    return (
        <div ref={ref}>
            <h1>{count}</h1>
        </div>
    );
};

export default function HomePage() {
    return (
        <Container>
            <Header/>
            <VideoContainer>
            <video autoPlay muted loop>
                    <source src={video}/>
            </video>
            </VideoContainer>

            <TopContainer>
                <h1>
                    ГРАДЕЖНИ
                    <br/> УСЛУГИ
                </h1>
                <h2>
                    10 Години на Совршенство во <br/> Резиденцијално и Комерцијално Градежништво
                </h2>
            </TopContainer>

            <MiddleContainer>
                <div className="leftSide">
                    <h1>ШТО НИЕ ПРАВИМЕ</h1>
                    <p>
                        Доживејте беспрекорно управување со проекти и <br/> иновативно структурно инженерство со
                        Планиметрика.<br/> Ние стручно се справуваме со секој аспект од вашиот градежен проект, <br/>
                        обезбедувајќи исклучителен квалитет <br/> и резултати што ги надминуваат вашите очекувања.
                    </p>
                    <Button text="НАШИТЕ УСЛУГИ" redirectTo="/Uslugi"/>
                </div>
                <div className="rightSide">
                    <Linija/>
                    <h3>Сонувате за ремек-дело направено по нарачка?</h3>
                    <h4>
                        Нашите услуги за дизајн/градење ја трансформираат вашата визија во реалност, <br/>
                        а нашата експертиза во нова градба отклучува нови возбудливи можности
                    </h4>
                    <Linija/>
                    <h3>Сакате да го оживеете вашиот простор?</h3>
                    <h4>
                        Нашите услуги за реновирање додаваат стил и функционалност на секоја структура.<br/> И кога е
                        време да се расчисти патот за нешто ново, <br/> нашите услуги за уривање обезбедуваат непречена
                        транзиција.
                    </h4>
                    <Linija/>
                    <h3>Подземни објекти?</h3>
                    <h4>
                        Во Планиметрика, ние управуваме со секој проект со прецизност <br/> и се специјализирани во
                        изработка на волшебни малопродажни простори <br/> што го прават вашиот бизнис да се издвојува.
                        <br/>Верувајте ни да го подигнеме вашето комерцијално присуство!
                    </h4>
                </div>
            </MiddleContainer>

            <UpperMiddleContainer>
                <div className="upperMiddleLeftSide">
                    <div className="topPartLeftSide">
                        <img src={Zgrada}/>
                    </div>
                    <div className="downPartLeftSide">
                        <div className="leftSide">
                            <h1>КОИ СМЕ НИЕ</h1>
                            <p>
                                Основана во 2015 година, Планиметрика Ви нуди висококвалитетни градежни услуги, <br/> со
                                искусен тим и успешни проекти. Посветени сме на исполнување на потребите на нашите
                                клиенти
                                и постигнување на одлични резултати во секој аспект на градежниот процес.
                            </p>
                            <Button text="ЗА НАС" redirectTo="/Uslugi"/>
                        </div>
                    </div>
                </div>
                <div className="upperMiddleRightSide">
                    <div className="topPartRightSide">
                        <p>
                            Со менаџерски тим кој поседува преку 30 години комбинирано градежно искуство, <br/>носиме
                            богатство на знаење и вештини во секој проект.
                        </p>
                    </div>
                    <div className="downPartRightSide">
                        <img src={Park}/>
                    </div>
                </div>
            </UpperMiddleContainer>

            <Numbers>
                <div className="noBorder">
                    <AnimatedNumber target={10}/>
                    <p>Години искуство</p>
                </div>
                <div className="border">
                    <AnimatedNumber target={85}/>
                    <p>Завршени проекти</p>
                </div>
                <div className="noBorder">
                    <AnimatedNumber target={25}/>
                    <p>Бизнис партнери</p>
                </div>
            </Numbers>

            <DownMiddle>
                <div className="text">
                    <h3>Истакнати Проекти</h3>
                    <h2>Ние градиме <br/> долготрајни проекти</h2>
                </div>
                <h1>ШТО НАПРАВИВМЕ</h1>
                <Button text="СИТЕ ПРОЕКТИ" redirectTo="/Proekti"/>
            </DownMiddle>

            <ImagePart>
                <div className="ImageSlider">
                    <img src={Zgrada} alt="Zgrada"/>
                    <img src={Park} alt="Park"/>
                    <img src={Proekt1} alt="Another"/>
                    <img src={Krov} alt="Another"/>
                    <img src={Zgrada2} alt="Another"/>
                    <img src={Gazda} alt="Another"/>
                    <img src={Park1} alt="Another"/>
                    <img src={Zgrada} alt="Zgrada"/>
                    <img src={Park} alt="Park"/>
                    <img src={Proekt1} alt="Another"/>
                    <img src={Krov} alt="Another"/>
                    <img src={Zgrada2} alt="Another"/>
                    <img src={Gazda} alt="Another"/>
                </div>
            </ImagePart>
            <Linija width="100%" marginTop="20px" marginBottom="20px" marginLeft="0"/>
            <Services>
                <div className="topPart">
                    <h1>Нашите услуги ги задоволуваат сите <br/> видови потреби</h1>
                    <Button text="НАШИТЕ УСЛУГИ" redirectTo="/Uslugi"/>

                </div>
                <div className="container">
                    <div className="small-container">
                        <h1>УСЛУГИ ЗА УПРАВУВАЊЕ СО ПРОЕКТ И КОНСУЛТАТИВНИ УСЛУГИ</h1>
                        <ul>
                            <li>
                                <strong>Услуги за управување со градежништвото</strong> : Надгледување на фазите на
                                планирање, проектирање и изградба на проектот за да се обезбеди ефикасност и квалитет.
                            </li>
                            <li>
                                <strong>Структурно инженерство</strong> : Обезбедување експертиза во проектирање и
                                анализа на структурните компоненти на зградите и инфраструктурата.
                            </li>
                        </ul>
                    </div>
                    <div className="small-container">
                        <h1>ГРАДЕЖНИ И <br/>РАЗВОЈНИ УСЛУГИ</h1>
                        <ul>
                            <li>
                                <strong>Дизајн-изградба</strong>: Нудење рационализиран пристап каде што еден ентитет
                                управува и со дизајнот и со градежните аспекти на проектот.
                            </li>
                            <li>
                                <strong>Нова градба и реновирање, вклучително и проекти за подобрување на
                                    станарите</strong> : Вклучување на изградба на целосно нови згради или реновирање на
                                постојните структури за да се исполнат специфичните барања, вклучително и подобрувања за
                                станарите.

                            </li>
                        </ul>
                    </div>
                    <div className="small-container">
                        <h1>ГРАДЕЊЕ И <br/> ИНФРАСТРУКТУРНА ИЗГРАДБА</h1>
                        <ul>
                            <li>
                                <strong>Комерцијални и индустриски објекти</strong>: Изградба на различни видови
                                комерцијални и индустриски објекти, како што се деловни згради, фабрики, магацини итн.
                            </li>
                            <li>
                                <strong>Изградба на мало</strong> : Специјализирана за изградба на малопродажни
                                простори, вклучувајќи продавници, трговски центри и трговски центри.

                            </li>
                        </ul>
                    </div>
                    <div className="small-container">
                        <h1>ПОДГОТВУВАЊЕ НА МЕСТО И <br/>ИНФРАСТРУКТУРНИ УСЛУГИ </h1>
                        <ul>
                            <li>
                                <strong>Уривање</strong>: Отстранување на постојните објекти и расчистување на локациите
                                за нови градежни проекти.
                            </li>
                            <li>
                                <strong>Целосно градење и развој на селективна локација</strong> : Ракување со сите
                                аспекти на развојот на локацијата, вклучувајќи расчистување, оценување и подготовка на
                                земјиштето за изградба.

                            </li>
                            <li>
                                <strong>Ископување и работа на локацијата Подземни комунални услуги:</strong> :
                                Управување со ископување и подземни комунални инсталации потребни за градежни проекти.

                            </li>
                        </ul>
                    </div>
                </div>
                <Linija width="100%" marginTop="20px" marginBottom="20px" marginLeft="0"/>
            </Services>
            <Footer/>
        </Container>
    );
}
