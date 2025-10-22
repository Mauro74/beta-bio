import React from 'react';

import Layout from '../components/Layout';
import Section from '../components/Section';
import BackBtn from '../components/BackBtn';

const NotFound = () => {
  return (
    <Layout>
      <Section>
        <BackBtn />
        <h1 className="aileron-bold smoke">404 - Page Not Found</h1>
      </Section>
    </Layout>
  );
};

export default NotFound;
