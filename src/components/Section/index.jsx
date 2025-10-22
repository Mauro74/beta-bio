import React from 'react';
import styled from 'styled-components';
import {MOBILE} from '../../constants/mediaQueries';

const Main = styled.div`
  width: 100%;
  padding: ${(props) => {
    if (props.slim) {
      return '2.5rem 5rem';
    } else if (props.slimTop) {
      return '2.5rem 5rem 7rem';
    } else if (props.slimBottom) {
      return '7rem 5rem 2.5rem';
    }
    return '7rem 5rem';
  }};
  background-color: ${(props) => `var(--${props.color})`};
  * {
    color: ${(props) => `var(--${props.textColor})`};
  }

  @media ${MOBILE} {
    padding: ${(props) => {
      if (props.slim) {
        return '1.25rem 1.5rem';
      } else if (props.slimTop) {
        return '1.25rem 1.5rem 2.5rem';
      } else if (props.slimBottom) {
        return '2.5rem 1.5rem 1.25rem';
      } else if (props.flat) {
        return '0 1.5rem';
      }
      return '2.5rem 1.5rem';
    }};
  }
`;

const Inner = styled.div`
  max-width: ${(props) => (props.fat ? '846' : '1280')}px;
  margin: 0 auto;
`;

const Section = ({
  children,
  color = 'white',
  cssClass,
  textColor,
  slim,
  slimTop,
  slimBottom,
  flat,
  fat,
}) => {
  return (
    <Main
      color={color}
      className={cssClass}
      textColor={textColor}
      slim={slim}
      slimTop={slimTop}
      slimBottom={slimBottom}
      flat={flat}
    >
      <Inner fat={fat}>{children}</Inner>
    </Main>
  );
};

export default Section;
