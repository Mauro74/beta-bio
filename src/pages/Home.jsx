import React from 'react';

import About from '../components/sections/About';
import Certified from '../components/sections/Certified';
import Hero from '../components/sections/Hero';
import Layout from '../components/Layout';
import Leadership from '../components/sections/Leadership';
import WeAre from '../components/sections/WeAre';
import Technology from '../components/sections/Tecnhology';
import Reports from '../components/sections/Reports';
import References from '../components/sections/References';
import Footer from '../components/sections/Footer';

const Home = () => {
  return (
    <Layout showNav={true}>
      <Hero />
      <WeAre />
      <About />
      <Certified />
      <Leadership />
      <Technology />
      <Reports />
      <References />
      <Footer />
    </Layout>
  );
};

export default Home;
