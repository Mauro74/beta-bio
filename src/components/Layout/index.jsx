import React from 'react';
import styled from 'styled-components';
import Header from '../Header';

const Main = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
`;

const Layout = ({children, showNav}) => {
  // window.scrollTo(0, 0);
  return (
    <Main>
      <Header showNav={showNav} />
      {children}
    </Main>
  );
};

export default Layout;
