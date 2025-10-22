import React from 'react';
import styled from 'styled-components';
import {MOBILE} from '../../constants/mediaQueries';

const Header = styled.h2`
  font-size: 2.25rem;
  @media ${MOBILE} {
    font-size: 1.25rem;
  }
`;
const SectionHeader = ({title}) => {
  return <Header className="aileron-bold">{title}</Header>;
};

export default SectionHeader;
