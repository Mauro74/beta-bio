import React, {useState} from 'react';
import styled from 'styled-components';

import {MOBILE} from '../../constants/mediaQueries';
import useMobile from '../../hooks/useMobile';
import Section from '../Section';
import MobileNav from '../MobileNav';
import logoUrl from '../../assets/images/logo.svg';
import Nav from '../Nav';
import {Link} from 'react-router-dom';

const Head = styled.div`
  display: flex;
  justify-content: space-between;

  @media ${MOBILE} {
    padding: 1rem 0;
  }
`;

const BBLogo = styled.div`
  width: 20%;
  @media ${MOBILE} {
    width: 30%;
  }
`;

const Header = ({showNav}) => {
  const isMobile = useMobile();
  const [openNav, setOpenNav] = useState(false);

  return (
    <Section flat={isMobile && true} slim={!isMobile && true}>
      <Head>
        <BBLogo>
          <Link to="/">
            <img src={logoUrl} alt="Beta Bionics" />
          </Link>
        </BBLogo>
        <div>
          {showNav && !isMobile && <Nav />}
          {showNav && isMobile && (
            <MobileNav open={openNav} clickEvent={() => setOpenNav(!openNav)} />
          )}
        </div>
      </Head>
    </Section>
  );
};

export default Header;
