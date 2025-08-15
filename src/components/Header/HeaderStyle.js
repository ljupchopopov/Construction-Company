import styled from "styled-components";

const Container = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 180px;
    align-items: start;
    justify-content: space-between;
    padding-left: 20px;
    background-color: white;
   
    
    
    





`
const Text = styled.div`
    display: flex;
    flex-direction: row;
    gap: 20px;
    height: 180px;
    align-items: center;
    text-align: center;
    margin-right: 50px;

`

const Button = styled.button`
    width: 150px;
    height: 70px;
    font-size: 20px;
    color: black;
    background-color: white;
    font-weight: 500;
    border: none;
    transition: all 0.3s ease;

    &:hover {
        color: white;
        background-image: linear-gradient(45deg, #b90000, #4b1b39, #1a1a1a);
        transform: scale(1.1);
        box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.2);
        height: 40px;
    }

`

export {Container, Text, Button}