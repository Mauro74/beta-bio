import {createGlobalStyle} from 'styled-components';
import {MOBILE} from '../constants/mediaQueries';
import reset from './reset.css';
import fonts from './fonts.css';

const GlobalStyles = createGlobalStyle`
${reset}
${fonts}

:root {
    --white: #ffffff;
    --black: #000000;
    --mint: #E1FBF6;
    --fluo-green: #69EBD0;
    --pine: #005558;
    --pine-dark: #05262C;
    --salmon: #F2C2A3;
    --stone: #C3C1B9;
    --slate: #CAD1D6;
    --grey: #C4C4C4;
    --smoke: #A9A9AB;
    --copy: #27292D;
  }

  body {
    font-family: 'Aileron light', Arial, Helvetica, sans-serif;
    color: var(--text);
  }

  h1,h2,h3 {
    margin: 0 0 2rem;
    line-height: 1;
  }


  p, ul{
    margin: 0 0 2rem;
    font-size: 1.25rem;
    line-height: 1.4;  
    @media ${MOBILE} {
      font-size: 1rem;
    }
  }

ul li {
  margin: 0 0 1.4rem;
}

p {
  &:last-child {
    margin: 0;
  }
}

.small {
  font-size:0.75rem;
}

.no-margin {
  margin: 0;
}

.pull-out {
  font-family: 'Wremena Light';
  font-size: 1.875rem;
  line-height: 1.2;
  @media ${MOBILE} {
    font-size: 1.6rem;
    line-height: 1;
  }
}

.white {
  color: var(--white);
}
.black {
  color: var(--black);
}
.mint {
  color: var(--mint);
}
.fluo-green {
  color: var(--fluo-green);
}
.pine {
  color: var(--pine);
}
.salmon {
  color: var(--salmon);
}
.stone {
  color: var(--stone);
}
.slate {
  color: var(--slate);
}
.grey {
  color: var(--grey);
}
.smoke {
  color: var(--smoke);
}
.copy {
  color: var(--copy);
}
.pine-dark {
  color: var(--pine-dark);
}

.bg-white {
  background-color: var(--white);
}
.bg-black {
  background-color: var(--black);
}
.bg-mint {
  background-color: var(--mint);
}
.bg-fluo-green {
  background-color: var(--fluo-green);
}
.bg-pine {
  background-color: var(--pine);
}
.bg-salmon {
  background-color: var(--salmon);
}
.bg-stone {
  background-color: var(--stone);
}
.bg-slate {
  background-color: var(--slate);
}
.bg-grey {
  background-color: var(--grey);
}
.bg-smoke {
  background-color: var(--smoke);
}
.bg-copy {
  background-color: var(--copy);
}
.bg-pine-dark {
  background-color: var(--pine-dark);
}

  .fixed {
    position: fixed;
    z-index: 2;
    &.top {
      top: 0;
      left: 0;
    }
  }  
`;

export default GlobalStyles;
