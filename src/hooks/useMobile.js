import { useMediaQuery } from 'react-responsive';
import { MOBILE } from '../constants/mediaQueries';

const useMobile = () => {
   return useMediaQuery({ query: MOBILE });
};

export default useMobile;
