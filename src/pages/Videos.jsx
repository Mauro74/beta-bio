import React, {useState, useEffect} from 'react';
import styled from 'styled-components';

import Layout from '../components/Layout';
import Section from '../components/Section';
import Footer from '../components/sections/Footer';
import TwoCol from '../components/Templates/TwoCol';
import BackBtn from '../components/BackBtn';
import SectionHeader from '../components/SectionHeader';
import Sticky from '../components/Sticky';
import videos from '../data/videos';
import posterImg from '../assets/images/poster.jpg';

const Player = styled.video`
  width: 100%;
  height: auto;
`;
const Wrapper = styled.div`
  margin-bottom: 5rem;
`;

const VideoPlayer = ({data}) => {
  return (
    <>
      {data.map((item) => {
        return (
          <Wrapper>
            <h3 className="aileron-bold">{item.title}</h3>
            <Player controls poster={posterImg}>
              <source src={`${item.source}`} type="video/mp4" />
            </Player>
          </Wrapper>
        );
      })}
    </>
  );
};

const Videos = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(videos);
  });

  return (
    <Layout showNav={false}>
      <Section slimTop>
        <BackBtn />

        <TwoCol
          colA={
            <Sticky top="2">
              <SectionHeader title="Videos" />
            </Sticky>
          }
          colB={<VideoPlayer data={data} />}
          slimCol
        />

        <BackBtn topMargin />
      </Section>
      <Footer />
    </Layout>
  );
};

export default Videos;
