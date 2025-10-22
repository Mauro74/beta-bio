import React from 'react';
import styled from 'styled-components';

import Section from '../../Section';
import {MOBILE} from '../../../constants/mediaQueries';

const Ref = styled.div`
  max-width: 49%;
  margin: 0 0 0 auto;
  p {
    font-size: 0.75rem;
    margin-bottom: 0.8rem;
  }
  @media ${MOBILE} {
    max-width: 100%;
  }
`;

const References = () => (
  <Section slim>
    <Ref>
      <p>References:</p>
      <p>
        1. Brown A. 42 Factors That Affect Blood Glucose?! A Surprising Update.
        [online]. Available from: https://diatribe.org/42factors [Accessed June
        2021]
      </p>
      <p>2. Foster NC, et al. Diabetes Technol Ther. 2019; 21(2): 66-72</p>
    </Ref>
  </Section>
);

export default References;
