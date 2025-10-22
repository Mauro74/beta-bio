import React from 'react';
import styled from 'styled-components';
import {Element} from 'react-scroll';

import boyImg from '../../../assets/images/boy_new.jpg';
import Section from '../../Section';
import TwoCol from '../../Templates/TwoCol';
import {MOBILE} from '../../../constants/mediaQueries';

const Header = styled.h2`
  font-size: 2.25rem;
  @media ${MOBILE} {
    font-size: 1.25rem;
  }
`;
const Img = styled.img`
  position: absolute;
  bottom: 0;
  left: 0;
  @media ${MOBILE} {
    display: none;
  }
`;
const ImgMobile = styled.img`
  display: none;
  @media ${MOBILE} {
    margin-top: 2rem;
    display: block;
  }
`;

const Tagline = () => (
  <>
    <Header className="aileron-bold">About</Header>
    <Img style={{}} src={boyImg} />
  </>
);

const Text = () => (
  <>
    <div>
      <p>We’re Beta Bionics.</p>
      <p>
        Born out of a real customer need from one of our own. A family learning
        to manage type 1 diabetes, after their infant son developed type 1
        diabetes. Real experiences have shaped and guided us, and driven us to
        make a difference. To improve the lives of people living with diabetes,
        and reduce their data and decision-making overload.
      </p>
      <p>
        Many on our team live with diabetes or care for people who do.  So, at
        Beta Bionics, we get it. We understand the physical, cognitive, and
        emotional impact of diabetes within our community.<sup>1</sup>
      </p>
      <p className="pull-out">
        It’s a powerful and inspiring community to be part of.
      </p>
      <p>
        Seeing things from the inside like this helps give us a unique empathy
        and closer understanding of the challenges people living with diabetes
        face.
      </p>
      <p>
        We’re not happy that fewer than 1 in 5 people in U.S. with type 1
        diabetes achieve the American Diabetes Association therapy goal.
        <sup>2</sup> That’s not good enough. And we’re on a mission to change
        that. A mission like this can’t be delivered by an ordinary company. So
        gladly, we aren’t one. We see things in a different way. We believe it’s
        not just what you do, it’s also the way that you do things that counts.
      </p>
      <p>
        And we’re committed to that. So much so, that we did the ‘un-ordinary’
        thing of incorporating as a public benefit company and becoming a
        Certified B Corporation.
      </p>
    </div>
    <ImgMobile src={boyImg} />
  </>
);

const About = () => {
  return (
    <Element name="about">
      <Section>
        <TwoCol colA={<Tagline />} colB={<Text />} />
      </Section>
    </Element>
  );
};

export default About;
