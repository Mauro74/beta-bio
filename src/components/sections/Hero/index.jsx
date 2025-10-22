import React from 'react';
import styled from 'styled-components';

import Section from '../../Section';
import TwoCol from '../../Templates/TwoCol';
import heroImg from '../../../assets/images/hero.png';
import {MOBILE} from '../../../constants/mediaQueries';

const Header = styled.h1`
  font-size: 8.3vw;
  line-height: 8vw;
  color: var(--pine-dark);
  margin-bottom: 0;
  position:relative;
  @media ${MOBILE} {
    font-size: 18vw;
    line-height: 16vw;
  }
  sup{
    vertical-align: top;
    position: absolute;
    font-size: 0.16em;
    line-height: 4vw;
    left:100%;
  }
  &.inline-block{
    display:inline-block;
  }
`;
const ImgWrap = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  @media ${MOBILE} {
    display: block;
    img {
      width: 70%;
      margin: 2rem auto;
    }
  }
`;

const Tagline = () => (
  <>
    <Header className="aileron-bold">Made</Header>
    <Header className="aileron-semibold">with</Header>
      <Header className="aileron-regular inline-block">humanity<sup>TM</sup></Header>
  </>
);

const HeroImage = () => (
  <ImgWrap>
    <img src={heroImg} alt="hero" />
  </ImgWrap>
);

const Hero = () => {
  return (
    <Section color="mint">
      <TwoCol
        colA={<Tagline />}
        colB={<HeroImage />}
        centerAligned
        mobStackReverse
      />
    </Section>
  );
};

export default Hero;
