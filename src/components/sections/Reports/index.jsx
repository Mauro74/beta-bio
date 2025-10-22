import React, {useState, useEffect} from 'react';
import styled from 'styled-components';

import reports from '../../../data/reports';
import dwnldLogo from '../../../assets/images/download.svg';
import Section from '../../Section';
import SectionHeader from '../../SectionHeader';
import TwoCol from '../../Templates/TwoCol';
import {MOBILE} from '../../../constants/mediaQueries';

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 3rem;
  &:last-child {
    margin-bottom: 0;
  }
  @media ${MOBILE} {
    flex-direction: column;
  }
`;

const ListItem = styled.a`
  display: flex;
  gap: 1rem;
  width: 50%;
  margin-bottom: 2rem;
  .title {
    text-decoration: underline;
    font-weight: bold;
  }
  p {
    font-size: 0.9rem;
    margin: 0;
  }
  @media ${MOBILE} {
    width: 100%;
  }
`;

const ReportsList = ({annual, cfReport}) => {
  return (
    <>
      <h3 className="aileron-bold">Annual reports</h3>
      <List>
        {annual.map((item, i) => {
          return (
            <ListItem href={item.source} download key={i}>
              <div>
                <img src={dwnldLogo} />
              </div>
              <div>
                <p className="title">{item.title}</p>
                <p>Click to download</p>
              </div>
            </ListItem>
          );
        })}
      </List>
      <h3 className="aileron-bold">Annual CF Reg reports</h3>
      <List>
        {cfReport.map((item, i) => {
          return (
            <ListItem href={item.source} download key={i}>
              <div>
                <img src={dwnldLogo} />
              </div>
              <div>
                <p className="title">{item.title}</p>
                <p>Click to download</p>
              </div>
            </ListItem>
          );
        })}
      </List>
    </>
  );
};

const Reports = () => {
  const [annualRep, setAnnualRep] = useState([]);
  const [cfRep, setCfRep] = useState([]);

  useEffect(() => {
    setAnnualRep(reports.filter((report) => report.type === 'annual'));
    setCfRep(reports.filter((report) => report.type === 'cf'));
  }, []);

  return (
    <Section slimBottom>
      <TwoCol
        colA={<SectionHeader title="Our reports" />}
        colB={<ReportsList annual={annualRep} cfReport={cfRep} />}
      />
    </Section>
  );
};

export default Reports;
