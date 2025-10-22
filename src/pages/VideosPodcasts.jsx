import React, {useState, useEffect} from 'react';
import styled from 'styled-components';

import Layout from '../components/Layout';
import Section from '../components/Section';
import Footer from '../components/sections/Footer';
import TwoCol from '../components/Templates/TwoCol';
import BackBtn from '../components/BackBtn';
import SectionHeader from '../components/SectionHeader';
// import Sticky from '../components/Sticky';
import videosPodcasts from '../data/videosPodcasts';

const Wrapper = styled.div`
  margin-bottom: 5rem;
`;
const Img = styled.img`
  width: 100%;
  border: solid 2px var(--slate);
`;

const Thumbs = ({data}) => (
  <a href={data.url} target="_blank" rel="noopener noreferrer">
    <Img src={data.image} alt={data.title} />
  </a>
);

const Copy = ({data}) => (
  <>
    <h2 className="aileron-bold">{data.title}</h2>
    <p>{data.copy}</p>
  </>
);

const VideosPodcasts = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(videosPodcasts);
  });

  return (
    <Layout showNav={false}>
      <Section slimTop>
        <BackBtn />
        <SectionHeader title="Videos &amp; Podcasts" />
        {data &&
          data.map((item, i) => {
            return (
              <Wrapper key={i}>
                <TwoCol
                  colA={<Thumbs data={item} />}
                  colB={<Copy data={item} />}
                  slimCol
                />
              </Wrapper>
            );
          })}

        <BackBtn topMargin />
      </Section>
      <Footer />
    </Layout>
  );
};

export default VideosPodcasts;
