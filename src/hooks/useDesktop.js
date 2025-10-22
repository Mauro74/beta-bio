import { useMediaQuery } from 'react-responsive';
import { DESKTOP } from '../constants/mediaQueries';

const useDesktop = () => {
   return useMediaQuery({
      query: DESKTOP,
   });
};

export default useDesktop;
