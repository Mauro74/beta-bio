import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-scroll';

const List = styled.ul`
  display: flex;
  gap: 1.8rem;
  margin: 0;
  li {
    margin: 0;
    a {
      color: var(--copy);
    }
  }
`;

const Nav = () => {
  return (
    <List>
      <li>
        <Link smooth={true} duration={800} to="about">
          About
        </Link>
      </li>
      <li>
        <Link smooth={true} duration={800} to="leadership">
          Leadership
        </Link>
      </li>
      <li>
        <Link smooth={true} duration={800} offset={-70} to="directors">
          Directors
        </Link>
      </li>
      <li>
        <Link smooth={true} duration={800} to="technology">
          Technology
        </Link>
      </li>
    </List>
  );
};

export default Nav;
