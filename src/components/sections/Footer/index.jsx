import React from 'react';
import styled from 'styled-components';
import {Link} from 'react-router-dom';

import Section from '../../Section';
import SectionHeader from '../../SectionHeader';
import ContactLinks from '../../ContactLinks';
import contact from '../../../data/contact';
import {MOBILE} from '../../../constants/mediaQueries';
import twitterLogo from '../../../assets/images/twitter.svg';
import instagramLogo from '../../../assets/images/instagram.svg';
import facebookLogo from '../../../assets/images/facebook.svg';
import linkedinLogo from '../../../assets/images/linkedin.svg';
// import orderPDF from '../../../assets/Beta_Bionics_PURCHASE_ORDER_TERMS_AND_CO.pdf';

const Grid = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 4rem 0;
  @media ${MOBILE} {
    flex-direction: column;
  }
`;

const Contact = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1;
  @media ${MOBILE} {
    flex-direction: column;
  }
`;

const BottomLinks = styled.span`
  color: var(--grey);
  a {
    margin-right: 2rem;
    text-decoration: none;
    &:last-child {
      margin: 0;
    }
    @media ${MOBILE} {
      width: 100%;
      display: block;
      margin-bottom: 1rem;
    }
  }
  @media ${MOBILE} {
    display: block;
    padding-bottom: 2rem;
  }
`;
const Social = styled.div`
  width: 200px;
  display: flex;
  justify-content: space-between;
`;

const Footer = () => {
  return (
    <Section color="pine-dark" textColor="white" slimBottom>
      <SectionHeader title="Get in touch" />
      <Grid>
        <Contact>
          <ContactLinks data={contact} />
        </Contact>
        <Social>
          <a
            href="https://twitter.com/BetaBionics"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={twitterLogo} alt="twitter" />
          </a>
          <a
            href="https://www.instagram.com/betabionics/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={instagramLogo} alt="instagram" />
          </a>
          <a
            href="https://www.facebook.com/betabionics"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={facebookLogo} alt="facebook" />
          </a>
          <a
            href="https://www.linkedin.com/company/beta-bionics/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={linkedinLogo} alt="linkedin" />
          </a>
        </Social>
      </Grid>
      <div style={{maxWidth: '80%'}}>
        <p className="aileron-semibold grey">
          <sup>*</sup>CAUTION: The iLet&reg; bionic pancreas is an
          investigational device limited by Federal (or United States) law to
          investigational use. Not available for sale.
        </p>
        <p className="small grey">
          &copy; 2021 Beta Bionics, Inc. Beta Bionics&reg; and iLet&reg; are
          registered trademarks of Beta Bionics, Inc. All rights reserved. All
          other trademarks are the property of their respective owners. The use
          of third-party trademarks does not constitute an endorsement or imply
          a relationship or other affiliation.
        </p>
        <BottomLinks className="small">
          <Link to="/SuppliersCode">
            Supplier Code of Conduct for Third Parties Supporting Beta Bionics
          </Link>
          <Link to="/PurchaseOrders">Purchase Order Terms and Conditions</Link>
          <Link to="/privacy-policy">Privacy policy</Link>
        </BottomLinks>
      </div>
    </Section>
  );
};

export default Footer;
