import styled from "styled-components";

export const Container = styled.div`
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    overflow-x: hidden;
`;



export const VideoContainer = styled.div`
    width: 100%;
    height: 300px;
    position: relative;
    overflow: hidden;
    margin: 0;

    video {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: -1;
    }
`;

export const TopContainer = styled.div`
    width: 100%;
    height: 800px;
    background-image: linear-gradient(45deg, #b90000, #4b1b39, #1a1a1a);

    justify-content: center;
    align-items: center;
    margin: 0;
    padding: 0;
    margin-top: -55px;

    h1 {
        color: white;
        margin-left: 100px;
        padding-top: 200px;
        font-size: 80px;
        font-family: "Dancing Script", serif;
        letter-spacing: 4px;
    }

    h2 {
        color: white;
        margin-left: 100px;
        font-family: "Dancing Script", serif;
        font-size: 40px;
    }
`;


export const MiddleContainer = styled.div`
    width: 100%;
    height: 600px;
    display: flex;
    flex-direction: row;

    .leftSide {
        width: 50%;
        height: 100%;
        align-items: center;
        text-align: center;
    }


    h1 {
        font-size: 60px;
        margin-top: 50px;
    }

    p {
        font-size: 30px;
        line-height: 1.7;
        font-weight: 500;
    }

    .rightSide {
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
        height: 100%;
        margin-left: 20px;
        width: 50%;
        gap: 1px;
    }

    .rightSide h4 {
        margin-top: 10px;
    }
`;

export const Linija = styled.div`
    width: ${(props) => props.width || '600px'};
    height: 2px;
    background-color: black;
    margin-left: ${(props) => props.marginLeft || '200px'};
    margin-top: ${(props) => props.marginTop || '0px'};
    margin-bottom: ${(props) => props.marginBottom || '0px'};
`;


export const UpperMiddleContainer = styled.div`

    width: 100%;
    height: 700px;
    display: flex;
    flex-direction: row;


    .upperMiddleLeftSide {

        height: 100%;
        width: 50%;
        display: flex;
        flex-direction: column;

    }

    .upperMiddleRightSide {

        height: 100%;
        width: 50%;
        display: flex;
        flex-direction: column;
    }


    .downPartLeftSide {
        width: 100%;
        height: 70%;


        .leftSide {
            width: 100%;
            height: 100%;

            align-items: center;
            text-align: center;
        }

       

        

        


        h1 {
            font-size: 40px;
            margin-top: 100px;

        }

        p {
            font-size: 20px;
            line-height: 1.7;
            font-weight: 500;
        }

    }


    .topPartLeftSide {
        width: 100%;
        height: 30%;

    }


    .topPartLeftSide img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .topPartRightSide {
        width: 100%;
        height: 70%;
        background-image: linear-gradient(45deg, #b90000, #4b1b39, #1a1a1a);
        justify-content: center;
        text-align: center;
        line-height: 40px;

        p {
            color: white;
            margin-top: 150px;
            font-size: 20px;
        }
    }

    .downPartRightSide {
        width: 100%;
        height: 30%;
    }

    .downPartRightSide img {


        width: 100%;
        height: 100%;
        object-fit: cover;

    }

`

export const Numbers = styled.div`
    width: 100%;
    height: 300px;
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: center;

    .border,
    .noBorder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
    }


    .border::before {
        content: '';
        position: absolute;
        left: -150px;
        top: 0;
        bottom: 0;
        width: 2px;
        background-color: black;
    }


    .border::after {
        content: '';
        position: absolute;
        right: -150px;
        top: 0;
        bottom: 0;
        width: 2px;
        background-color: black;
    }

    h1 {
        font-size: 60px;
        margin: 0;
    }

    p {
        font-size: 25px;
        padding-bottom: 30px;
        margin: 0;
    }
`;

export const DownMiddle = styled.div`

    width: 100%;
    height: 200px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    margin-top: 50px;


    

    h1 {
        font-size: 60px;
        font-weight: 800;
    }

    .text {
        display: flex;
        flex-direction: column;
        margin-left: 30px;
        align-items: center;
        text-align: center;
        gap: 0;
        font-size: 20px;
    }

    .text h2 {
        margin-bottom: 90px;
    }
`
export const ImagePart = styled.div`
    width: 100%;
    height: 600px;
    overflow: hidden;
    position: relative;
    display: flex;
    justify-content: center;

    .ImageSlider {
        display: flex;
        width: 300%;
        animation: slide 50s linear infinite;
        gap: 10px
    }

    .ImageSlider img {

        height: 100%;
        object-fit: cover;
    }

    @keyframes slide {
        0% {
            transform: translateX(0); /* Start showing the first 3 images */
        }
        10% {
            transform: translateX(-10%);
        }
        20% {
            transform: translateX(-20%);
        }
        30% {
            transform: translateX(-30%);
        }
        33% {
            transform: translateX(-33.33%); 
        }
        66% {
            transform: translateX(-66.66%); 
        }
        100% {
            transform: translateX(-100%); 
        }
    }
`;
export const Services = styled.div`
    width: 100%;
    height: 1000px;
    display: flex;
    flex-direction: column;
    margin-top: 50px;
    margin-bottom: 50px;
    padding: 0 15px; 

    .topPart {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 150px;

        h1 {
            font-size: 50px;
            animation: fadeInUp 1s ease-out;
        }

        @keyframes fadeInUp {
            0% {
                opacity: 0;
                transform: translateY(30px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }

    .container {
        width: 90%;
        margin: auto;
        margin-bottom: 10px;
        height: 95%;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 20px;
    }

    .small-container {
        width: 48%;
        
        height: 45%;
        margin-bottom: 10px;
        text-align: center;
        margin-top: 30px;
        border: solid 1px lightgray;
        background-image: linear-gradient(45deg, #b90000, #4b1b39, #1a1a1a);
        border-radius: 8px; 
        overflow: hidden;
        position: relative;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        animation: fadeInContainer 1s ease-out;

        &:hover {
            transform: translateY(-20px);  
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);  
        }

        h1 {
            font-size: 30px;
            margin-bottom: 50px;
            font-weight: 700;
            color: white;
            animation: fadeInText 1s ease-out;
        }

        ul {
            gap: 10px;
            display: flex;
            flex-direction: column;
            font-size: 18px;
            color: white;
            animation: fadeInText 1.5s ease-out;
        }

        @keyframes fadeInContainer {
            0% {
                opacity: 0;
                transform: translateY(50px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeInText {
            0% {
                opacity: 0;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
    }
`;



export default {
    TopContainer,
    Container,
    VideoContainer,
    MiddleContainer,
    Linija,
    UpperMiddleContainer,
    Numbers,
    DownMiddle,
    ImagePart,
    Services
};
