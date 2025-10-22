import React from 'react';
import {Link, useHistory} from 'react-router-dom';

import styled from 'styled-components';

import backIcon from '../../assets/images/back.svg';

const Back = styled.div`
  margin-bottom: 4rem;
  a {
    display: flex;
    align-items: center;
    font-family: 'Aileron Bold';
    text-decoration: none;
    gap: 0.4rem;
    margin-top: ${(props) => (props.topMargin ? '2rem' : '0')};
  }
`;

const BackBtn = ({topMargin}) => {
  const history = useHistory();
  return (
    <Back topMargin={topMargin}>
      <a onClick={history.goBack}>
        <img src={backIcon} alt="back" />
        <span className="small">Back</span>
      </a>
    </Back>
  );
};

export default BackBtn;
