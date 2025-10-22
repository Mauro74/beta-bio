import React from 'react';
import styled from 'styled-components';
import {Element} from 'react-scroll';

import imgUrl from '../../../assets/images/farmer.jpg';
import Section from '../../Section';
import TwoCol from '../../Templates/TwoCol';
import {MOBILE} from '../../../constants/mediaQueries';

const Header = styled.h2`
  font-size: 2.25rem;
  @media ${MOBILE} {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
`;

const ImgContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 4rem 0;
  @media ${MOBILE} {
    display: block;
    margin: 4rem 0 0;
  }
`;

const Tagline = () => <Header className="aileron-bold">Technology</Header>;

const Text = () => (
  <div>
    <p>
      At Beta Bionics, tech is our thing. Long story short, we’re a medical
      device company currently focused on the design, development, and launch of
      a fully automated insulin delivery device – the iLet&reg; bionic pancreas.
      <sup>*</sup>
      To be clear, the iLet bionic pancreas is not yet commercially available,
      because it has not yet been cleared by the FDA or any other regulatory
      body. We will have to obtain regulatory clearances before we can offer the
      iLet bionic pancreas for commercial sale.
    </p>
    <h3 className="aileron-bold">
      How close are we to the launch of the iLet bionic pancreas?
    </h3>
    <p>
      Clinical testing of the iLet bionic pancreas is already under way in the
      bionic pancreas pivotal trial. However, this is not the same as receiving
      regulatory clearance for commercial sale. We plan to use the results from
      the bionic pancreas pivotal trial to support the market application for
      the iLet in the near future.
    </p>
  </div>
);

const Technology = () => {
  return (
    <Element name="technology">
      <Section color="slate" slimBottom>
        <TwoCol colA={<Tagline />} colB={<Text />} />
        <ImgContainer>
          <img src={imgUrl} />
        </ImgContainer>
      </Section>
    </Element>
  );
};

export default Technology;
