import { useMediaQuery } from 'react-responsive';
import { TABLET } from '../constants/mediaQueries';

const useTablet = () => {
   return useMediaQuery({
      query: TABLET,
   });
};

export default useTablet;
