import React from 'react';
import styled from 'styled-components';

const Item = styled.div`
  min-width: 33%;
  margin-bottom: 3rem;
  h4 {
    font-size: 20px;
    margin-bottom: 0.5rem;
  }
  a {
    font-size: 16px;
    text-decoration: underline !important;
    color: var(--fluo-green);
  }
`;
const ContactLinks = ({data}) => {
  return (
    <>
      {data.map((item, i) => (
        <Item key={i}>
          <h4>{item.title}</h4>
          <a className="aileron-bold" href={`mailto:${item.email}`}>
            {item.email}
          </a>
        </Item>
      ))}
    </>
  );
};

export default ContactLinks;
