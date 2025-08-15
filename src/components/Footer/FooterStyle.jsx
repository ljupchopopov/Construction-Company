import styled from "styled-components";

const FooterContainer = styled.div`

    display: flex;
    flex-direction: row;
    width: 90%;
    margin: 0 auto;
    height: 200px;
    align-items: center;
    justify-content: space-between;





`

const TextContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    font-size: 16px;
`

const CreditsContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    margin-bottom: 10px;
    color: #666;
    text-align: center;
    
`

export {FooterContainer, TextContainer, CreditsContainer};