import React from 'react';
import styled from 'styled-components';
import ReactPlayer from 'react-player';

import Section from '../../Section';
import {MOBILE} from '../../../constants/mediaQueries';

const Title = styled.h1`
  font-size: 2.25rem;
  margin-bottom: 6rem;

  @media ${MOBILE} {
    font-size: 20px;
    margin-bottom: 2rem;
  }
`;
const Copy = styled.div`
  font-size: 5.5rem;
  line-height: 5.5rem;
  margin-bottom: 2rem;
  @media ${MOBILE} {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }
`;

const VideoWrapper = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const VideoContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 4rem 0;
  position: relative;
  padding-top: 56.25%;
  @media ${MOBILE} {
    display: block;
    margin: 4rem 0 0;
  }
  .react-player {
    position: absolute;
    top: 0;
    left: 0;
  }
`;

const videoUrl = 'https://youtu.be/Iy2s1LotuXg';

const WeAre = () => {
  return (
    <Section color="pine" textColor="white">
      <Title className="aileron-bold">We’re Beta Bionics.</Title>
      <Copy>
        <span className="aileron-heavy">
          And we’re here to make a difference.
        </span>{' '}
        <span className="aileron-regular">
          To improve the lives of people living with diabetes and to help reduce
          the data and decision-making overload.
        </span>{' '}
        <span className="aileron-thin">
          Many of our team live with diabetes or care for people who do.
        </span>
      </Copy>
      <VideoWrapper>
        <VideoContainer>
          <ReactPlayer
            url={videoUrl}
            width="100%"
            height="100%"
            className="react-player"
            controls
          />
        </VideoContainer>
      </VideoWrapper>
    </Section>
  );
};

export default WeAre;
