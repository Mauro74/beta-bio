import React from 'react';
import {Link} from 'react-scroll';

import {Burger, Menu, Container, Item} from './styled';

const MobileNav = ({clickEvent, open}) => {
  return (
    <Container>
      <Menu className={open && 'open'}>
        <Item>
          <Link smooth={true} duration={800} to="about" onClick={clickEvent}>
            About
          </Link>
        </Item>
        <Item>
          <Link
            smooth={true}
            duration={800}
            to="leadership"
            onClick={clickEvent}
          >
            Leadership
          </Link>
        </Item>
        <Item>
          <Link
            smooth={true}
            duration={800}
            offset={-70}
            to="directors"
            onClick={clickEvent}
          >
            Directors
          </Link>
        </Item>
        <Item>
          <Link
            smooth={true}
            duration={800}
            to="technology"
            onClick={clickEvent}
          >
            Technology
          </Link>
        </Item>
        {/* <Item>
          <Link smooth={true} duration={800} to="randd" onClick={clickEvent}>
            Research &amp;
            <br />
            Development
          </Link>
        </Item> */}
      </Menu>
      <Burger open={open} className={open && 'open'} onClick={clickEvent}>
        <span />
        <span />
      </Burger>
    </Container>
  );
};

export default MobileNav;
