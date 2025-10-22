import React from 'react';

import Layout from '../components/Layout';
import Section from '../components/Section';
import Footer from '../components/sections/Footer';
import TwoCol from '../components/Templates/TwoCol';
import BackBtn from '../components/BackBtn';
import SectionHeader from '../components/SectionHeader';
import Sticky from '../components/Sticky';

const Copy = () => (
  <>
    <p>
      For existing suppliers, please find our purchase order terms &amp;
      conditions{' '}
      <a
        href="https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/Beta_Bionics_PURCHASE_ORDER_TERMS_AND_CO.pdf"
        target="_blank"
        rel="noopener noreferrer"
      >
        here
      </a>
      .
    </p>
  </>
);

const PurchaseOrders = () => {
  return (
    <Layout showNav={false}>
      <Section>
        <BackBtn />
        <TwoCol
          colA={
            <Sticky top="2">
              <SectionHeader title="Purchase order terms &amp; conditions" />
            </Sticky>
          }
          colB={<Copy />}
          slimCol
        />
        {/* <BackBtn topMargin /> */}
      </Section>
      <Footer />
    </Layout>
  );
};

export default PurchaseOrders;
