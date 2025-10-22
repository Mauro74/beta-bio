import React from 'react';
import styled from 'styled-components';

import extLink from '../../assets/images/external-link.svg';

const Container = styled.div`
  margin-bottom: 4rem;
`;

const Item = styled.div`
  display: flex;
  gap: 0.8rem;
  margin-bottom: 2rem;
`;
const Image = styled.div`
  width: 40px;
`;
const Copy = styled.div`
  width: 100%;
`;
const Anchor = styled.a`
  line-height: 1.2;
  font-family: 'Aileron Bold';
  text-decoration: underline !important;
  margin-bottom: 0.8rem;
  display: block;
`;
const Source = styled.p`
  font-size: 1rem;
`;

const LinksList = ({data}) => {
  return (
    <Container>
      {data.map((link, i) => (
        <Item key={i}>
          <Image>
            <img src={extLink} />
          </Image>
          <Copy>
            <Anchor href={link.url} target="_blank" rel="noopener noreferrer">
              {link.title}
            </Anchor>
            <Source>{link.source}</Source>
          </Copy>
        </Item>
      ))}
    </Container>
  );
};

export default LinksList;
