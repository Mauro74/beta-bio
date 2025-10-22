import React from 'react';
import styled from 'styled-components';
import useMobile from '../../hooks/useMobile';

const Stuck = styled.div`
  position: sticky;
  top: ${(props) => props.top}rem;
`;

const Sticky = ({children, top = '1'}) => {
  const isMobile = useMobile();
  return (
    <>
      {!isMobile ? <Stuck top={top}>{children}</Stuck> : <div>{children}</div>}
    </>
  );
};

export default Sticky;
