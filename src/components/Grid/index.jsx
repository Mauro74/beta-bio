import React from 'react';
import styled from 'styled-components';

import {MOBILE} from '../../constants/mediaQueries';
import {Link} from 'react-router-dom';

const Container = styled.div`
  display: flex;
  gap: 2%;
  flex-wrap: wrap;
  margin-bottom: 2rem;
`;

const Card = styled.div`
  width: 23.5%;
  margin-bottom: 3rem;
  p {
    margin: 0;
    @media ${MOBILE} {
      font-size: 0.8rem;
    }
  }
  img {
    margin-bottom: 1rem;
  }
  a {
    text-decoration: none;
  }

  @media ${MOBILE} {
    width: 48%;
    margin: 0 0 1.8rem 1%;
    &:nth-child(odd) {
      margin: 0 1% 1.8rem 0;
    }
  }
`;

const Grid = ({data}) => {
  return (
    <Container>
      {data.map((item, i) => (
        <Card key={i}>
          <Link to={`/people/${item.slug || 'name'}`}>
            {item.image && <img src={item.image} alt={item.name} />}
            <p className="aileron-bold">{item.name}</p>
            <p>{item.title}</p>
          </Link>
        </Card>
      ))}
    </Container>
  );
};

export default Grid;
