import React from 'react';
import styled from 'styled-components';

import certLogo from '../../../assets/images/cert-logo.svg';
import Section from '../../Section';
import TwoCol from '../../Templates/TwoCol';
import {MOBILE} from '../../../constants/mediaQueries';

const PSection = styled.div`
  margin: 0 0 3.4rem;
`;

const Logo = styled.img`
  @media ${MOBILE} {
    margin-bottom: 4rem;
    width: 4.375rem;
  }
`;

const CertLogo = () => <Logo src={certLogo} />;

const Text = () => (
  <>
    <PSection>
      <h3 className="aileron-bold">Hey! We’re a public benefit corporation.</h3>
      <p>
        We believe Beta Bionics is the first medtech company to incorporate as a
        public benefit corporation. This means a few things. Unlike traditional
        corporations, we are obligated to defining and serving our public
        benefit mission. In addition, we take a balanced perspective on the
        impact of our decisions on multiple stakeholders. Our principal
        stakeholders are our shareholders, our employees, and the beneficiaries
        of our public benefit mission. We are committed to balancing purpose
        with profit, and giving back to society as we fulfill our public benefit
        mission. This means that you, your kids, your parents, and anyone else
        living with glycemic dysregulation have a seat at the table of our
        decision making.
      </p>
    </PSection>
    <div>
      <h3 className="aileron-bold">And we're also a B Corp business</h3>
      <p>
        On top of being a public benefit corporation, we’re also a certified B
        Corp. We believe Beta Bionics is not only the first medtech company to
        incorporate as a public benefit corporation, it’s also the first and
        only certified B corporation in the diabetes space. This means we’re
        certified by B Lab® to ensure we meet the highest standards of social
        and environmental performance, public transparency and legal
        accountability to balance purpose with profit.
      </p>
    </div>
  </>
);

const Certified = () => {
  return (
    <Section color="mint" textColor="copy">
      <TwoCol colA={<CertLogo />} colB={<Text />} />
    </Section>
  );
};

export default Certified;
