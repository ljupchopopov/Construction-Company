import React from "react";
import {GoArrowDownRight} from "react-icons/go";
import styled from "styled-components";
import {useNavigate} from "react-router-dom";

const ButtonWrapper = styled.button`
    color: white;
    background-image: linear-gradient(45deg, #b90000, #4b1b39, #1a1a1a);
    border: 1px solid transparent;
    border-radius: 40px;
    width: 250px;
    height: 70px;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 0 20px;
    margin-left: 50px;
    margin-right: 30px;
    white-space: nowrap;

    &:hover {
        color: black;
        background-color: white;
        background-image: none;
        border: 1px solid black;
    }

    &:hover .iconWrapper {
        transform: rotate(-45deg);
    }

    .iconWrapper {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 20px;
        height: 20px;
        transition: transform 0.3s ease;
    }
`;


const Button = ({text, redirectTo}) => {

    const navigate = useNavigate();

    const handleClick = () => {
        if (redirectTo)
            navigate(redirectTo)
    }

    return (
        <ButtonWrapper onClick={handleClick}>
            {text}
            <div className="iconWrapper">
                <GoArrowDownRight/>
            </div>
        </ButtonWrapper>
    );
};

export default Button;
