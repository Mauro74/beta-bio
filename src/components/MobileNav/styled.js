import styled from 'styled-components';

export const Menu = styled.div`
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  width: 100%;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  background: var(--white);
  transition: all 0.2s 2s ease;

  &.open {
    display: flex;
  }
`;

export const Item = styled.span`
  padding: 2rem 0;
  font-family: 'Wremena Light';
  font-size: 1.875rem;
  line-height: 1;
`;

export const Container = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 3;
`;
export const Burger = styled.div`
  position: ${(props) => (props.open ? 'fixed' : 'absolute')};
  width: 1.8rem;
  height: 1.8rem;
  top: ${(props) => (props.open ? '1rem' : '0')};
  right: ${(props) => (props.open ? '1rem' : '0')};

  span {
    display: block;
    position: absolute;
    height: 3px;
    width: 100%;
    background: var(--copy);
    border-radius: 9px;
    opacity: 1;
    left: 0;
    transform: rotate(0deg);
    transition: 0.25s ease-in-out;
    transform-origin: left center;

    &:nth-child(1) {
      top: 8px;
    }
    &:nth-child(2) {
      top: 18px;
    }
  }

  &.open {
    span:nth-child(1) {
      transform: rotate(45deg);
      top: 3px;
      left: 4px;
    }

    span:nth-child(2) {
      transform: rotate(-45deg);
      top: 24px;
      left: 4px;
    }
  }
`;
