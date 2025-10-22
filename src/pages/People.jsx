import React, {useState, useEffect} from 'react';
import styled from 'styled-components';

import Layout from '../components/Layout';
import Section from '../components/Section';
import Footer from '../components/sections/Footer';
import people from '../data/people';
import TwoCol from '../components/Templates/TwoCol';
import BackBtn from '../components/BackBtn';

const Img = styled.img`
  margin-top: 2rem;
  width: 100%;
`;

const Title = ({person}) => (
  <>
    <p className="aileron-bold no-margin">{person.name}</p>
    <p className="smoke">{person.bio === '' ? '' : person.title}</p>
  </>
);

const Content = ({person}) => (
  <p>{person.bio !== '' ? person.bio : person.title}</p>
);

const People = ({match}) => {
  const [person, setPerson] = useState({});
  const slug = match.params.slug;

  useEffect(() => {
    setPerson(people.filter((p) => p.slug === slug)[0]);
  }, []);

  window.scrollTo(0, 0);
  return (
    <Layout showNav={false}>
      <Section fat slimTop>
        <BackBtn />
        <TwoCol
          colA={<Title person={person} />}
          colB={<Content person={person} />}
          slimCol
        />
        {person.largeImage && person.largeImage !== '' && (
          <Img src={person.largeImage} alt={person.name} />
        )}
      </Section>
      <Footer />
    </Layout>
  );
};

export default People;
