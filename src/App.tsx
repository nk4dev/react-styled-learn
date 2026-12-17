import styled from 'styled-components'
import './App.css'

const GlobalTitle = styled.h1`
    font-size: 1.5em;
   text-align: center;
   color: #BF4F74;
`;

const MainText = styled.p`
  color: #000;
  text-align: center;
`;

const Footer = styled.footer`
  color: #999;
  text-align: center;
`;


const FooterLink = styled.a`
  color: #999;
  text-decoration: none;
  text-align: center;
  &:hover{
     text-decoration: underline;
  }
`;

function App() {
  return (
    <>
      <GlobalTitle>nk4dev&apos;s styled css test site.</GlobalTitle>
      <MainText>
        <p>
          this is styled css learning and testing website.
        </p>
        <p>
          used these libraries.
        </p>
        <ul>
          <li>React</li>
          <li>Vite</li>
          <li>styled-components</li>
        </ul>
      </MainText>
      <Footer>
        <FooterLink href='https://nknighta.me/' target='_blank'>Nknight AMAMIYA@nk4dev</FooterLink>
      </Footer>
    </>
  )
}

export default App
