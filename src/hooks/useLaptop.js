import { useMediaQuery } from 'react-responsive';
import { LAPTOP } from '../constants/mediaQueries';

const useLaptop = () => {
   return useMediaQuery({
      query: LAPTOP,
   });
};

export default useLaptop;
