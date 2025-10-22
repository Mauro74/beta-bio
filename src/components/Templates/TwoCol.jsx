import React from 'react';
import styled from 'styled-components';
import {MOBILE} from '../../constants/mediaQueries';

const Container = styled.div`
  display: flex;
  gap: 2rem;
  align-items: ${(props) => (props.centerAligned ? 'center' : 'unset')};

  @media ${MOBILE} {
    gap: 1rem;
    flex-direction: ${(props) =>
      props.mobStackReverse ? 'column-reverse' : 'column'};
  }
`;
const Child = styled.div`
  width: ${(props) => (props.slimCol ? '60%' : '50%')};
  position: relative;
  @media ${MOBILE} {
    width: 100%;
  }
  &:first-child {
    width: ${(props) => (props.slimCol ? '40%' : '50%')};
    @media ${MOBILE} {
      width: 100%;
    }
  }
`;

const TwoCol = ({colA, colB, centerAligned, mobStackReverse, slimCol}) => {
  return (
    <Container centerAligned={centerAligned} mobStackReverse={mobStackReverse}>
      <Child slimCol={slimCol}>{colA}</Child>
      <Child slimCol={slimCol}>{colB}</Child>
    </Container>
  );
};

export default TwoCol;
