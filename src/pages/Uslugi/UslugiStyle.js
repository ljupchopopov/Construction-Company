import styled from 'styled-components';

// Container for all services
export const Container = styled.div`
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    overflow-x: hidden;
`;

export const ServicesContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr); 
    gap: 20px;
    padding: 20px;
    background-image: linear-gradient(45deg, #b90000, #4b1b39, #1a1a1a);
    opacity: 0;
    animation: fadeIn 1s forwards 0.3s;  
    
    @keyframes fadeIn {
        0% {
            opacity: 0;
        }
        100% {
            opacity: 1;
        }
    }
    
    h1 {
        font-size: 40px;
        color: white;
    }
`;

export const ServiceCard = styled.div`
    background-color: #fff;
    
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    width: 80%;
    margin: auto;
    height: 150px;
    perspective: 1000px; 

    &:hover {
        transform: translateY(-10px); 
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
    }

    .card-inner {
        position: relative;
        width: 100%;
        height: 100%;
        transition: transform 2s;
        transform-style: preserve-3d; /* Makes flip possible */
    }

    .flipped {
        transform: rotateY(180deg); /* Flip the card when clicked */
    }

    .card-front,
    .card-back {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        backface-visibility: hidden; 
        display: flex;
        justify-content: space-between;
        flex-direction: row;
        align-items: center;
    }
    

    .card-back {
        background-color: white;
        transform: rotateY(180deg);
        font-weight: 500;
        font-size: 20px;
    }
    
    
`;

export const ServiceTitle = styled.h3`
    font-size: 1.5em;
    color: #333;
    margin-bottom: 10px;
`;

export const ServiceDescription = styled.p`
    font-size: 1em;
    color: #555;
    line-height: 1.5;
    margin-bottom: 20px;
`;


