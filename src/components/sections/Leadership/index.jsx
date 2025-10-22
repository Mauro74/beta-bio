import React, {useState, useEffect} from 'react';
import styled from 'styled-components';

import Section from '../../Section';
import Grid from '../../Grid';
import people from '../../../data/people';
import TwoCol from '../../Templates/TwoCol';
import {Element} from 'react-scroll';
import {MOBILE} from '../../../constants/mediaQueries';

const H1 = styled.h1`
  margin: 0;
`;
const Headers = styled.h2`
  font-size: 2.25rem;
  line-height: 1;
  @media ${MOBILE} {
    font-size: 1.25rem;
  }
`;
const TagLine = styled.span`
  font-size: 5.5rem;
  line-height: 5rem;
  @media ${MOBILE} {
    font-size: 3rem;
    line-height: 3rem;
  }
`;
const Paragraph = styled.p`
  position: absolute;
  bottom: 0;
  right: 0;
  @media ${MOBILE} {
    position: static;
  }
`;

const MeetWho = () => (
  <H1>
    <TagLine className="aileron-black">Meet the</TagLine>
    <br />
    <TagLine className="aileron-bold">‘Who’</TagLine>
    <br />
    <TagLine className="aileron-semibold">behind the</TagLine>
    <br />
    <TagLine className="aileron-regular">‘What’</TagLine>
    <br />
    <TagLine className="aileron-light">we do</TagLine>
  </H1>
);

const Par = () => (
  <Paragraph>
    At Beta Bionics, we’re a people-focused company, here to serve the wider
    diabetes community. As you’d expect, we’ve got incredible technical
    expertise and skills on our team to enable us to do that. But just
    as importantly, our people are a great bunch of human beings too. Each one
    dedicated, passionate and driven to helping people with diabetes live
    better, fuller lives.
  </Paragraph>
);

const Leadership = () => {
  const [leaders, setLeaders] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [observers, setObservers] = useState([]);

  useEffect(() => {
    setLeaders(people.filter((person) => person.type === 'leader'));
    setDirectors(people.filter((person) => person.type === 'director'));
    setObservers(people.filter((person) => person.type === 'observer'));
  }, []);

  return (
    <>
      <Element name="leadership" />
      <Section slimBottom>
        <TwoCol colA={<MeetWho />} colB={<Par />} />
      </Section>
      <Section slimTop>
        <Headers className="aileron-bold" id="Leadership">
          Our leadership team
        </Headers>
        <Grid data={leaders} />
        <Element name="directors" />
        <Headers className="aileron-bold">Our board of directors</Headers>
        <Grid data={directors} />
        <Headers className="aileron-bold">Board observers</Headers>
        <Grid data={observers} />
      </Section>
    </>
  );
};

export default Leadership;
