import React, {useState, useEffect} from 'react';
import styled from 'styled-components';
import {Element} from 'react-scroll';

import Section from '../../Section';
import TwoCol from '../../Templates/TwoCol';
import LinksList from '../../LinksList';
import extLinks from '../../../data/extLinks';
import {MOBILE} from '../../../constants/mediaQueries';

const Header = styled.h2`
  font-size: 2.25rem;
  @media ${MOBILE} {
    font-size: 1.25rem;
    margin-bottom: 1rem;
  }
`;

const Tagline = () => (
  <Header className="aileron-bold">Research &amp; development</Header>
);

const Content = ({work, wip}) => (
  <div>
    <p>
      R&amp;D is a big deal at Beta Bionics. No surprises really. After all,
      we’ve spent several years carefully and painstakingly developing and
      testing the iLet from the early conceptual stages of the bionic pancreas,
      to the iLet we have today.
    </p>

    <p>
      Although our research and development team is advanced and highly
      technical, it’s good to remember that it’s actually driven by people.
      Amazing people who live with diabetes and those who are passionate about
      reducing the emotional and cognitive burden for the diabetes community.
    </p>
    <p className="pull-out">
      At Beta Bionics we believe in sharing our technical progress with the
      people it’s designed to help.
    </p>

    <p>
      So, you can access the findings from our Completed Trials in the link
      below. They make fascinating, and hopefully, positive reading whether you
      live with diabetes or care for someone who does. All easy to view pdfs –
      why not go explore our work?
    </p>
    <LinksList data={work} />
    <p>
      Progress, just like our work never stops moving forward. So why not catch
      up with our Ongoing Trials information in the links below? Obviously, this
      is all work in progress – and simply an overview of where we’re up to on
      various trials – so no hard or fast conclusions. But there are clear
      directions forming that show how our research is making advances in the
      diabetes space. Just click on the links below to find out more.
    </p>
    <LinksList data={wip} />
  </div>
);

const RandD = () => {
  const [work, setWork] = useState([]);
  const [wip, setWip] = useState([]);

  useEffect(() => {
    setWork(extLinks.filter((item) => item.type === 'work'));
    setWip(extLinks.filter((item) => item.type === 'wip'));
  }, []);

  return (
    <Element name="randd">
      <Section color="slate" slim>
        <TwoCol colA={<Tagline />} colB={<Content work={work} wip={wip} />} />
      </Section>
    </Element>
  );
};

export default RandD;
