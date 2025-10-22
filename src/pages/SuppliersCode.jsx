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
      As a Public Benefit Corporation, Beta Bionics, Inc. (“Company”) is
      committed to the highest standards of social and environmental
      responsibility, ethical conduct and to act in the best interests of the
      community of people living with Type 1 diabetes and other conditions of
      glycemic dysregulation. The Company is committed to meeting or exceeding
      as many of the goals set forth by B Labs for “B Corporations,” which are
      material to the Company and aligned with our values. Therefore, suppliers
      doing business with us (“Suppliers”) are required to provide safe working
      conditions, treat workers with dignity and respect, act fairly and
      ethically, and use environmentally responsible practices wherever they
      make products or perform services for the Company. The Company requires
      all Suppliers to operate within the principles of the Supplier Code of
      Conduct (“Code”) and go beyond mere compliance with the law, which is also
      required, by drawing upon internationally recognized standards to advance
      social and environmental responsibility. When differences arise between
      standards and legal requirements, the stricter standards, in compliance
      with applicable laws, shall apply. This Code outlines the Company’s
      expectations for Supplier conduct regarding labor and human rights, health
      and safety, environmental protection, ethics, and management practices.
      The Code applies to the entire supply chain including sub-suppliers and
      sub-contractors. Standards apply equally to all of Supplier’s permanent,
      temporary, and agency workers, as well as piece-rate, salaried, hourly
      employees, part-time, night, minor, and migrant workers.
    </p>
    <p>
      At our core we believe all workers in our supply chain deserve a fair and
      ethical workplace. Workers must be treated with the utmost dignity and
      respect, and Suppliers shall uphold the highest standards of human rights.
    </p>
    <p className="aileron-bold">Nondiscrimination</p>
    <p>
      Supplier shall not discriminate against any worker based on age,
      disability, ethnicity, gender, marital status, national origin, political
      affiliation, race, religion, sexual orientation, gender identity, union
      membership, or any other status protected by country law, in hiring and
      other employment practices. Supplier shall not require pregnancy or
      medical tests, except where required by applicable laws or regulations or
      prudent for workplace safety and shall not improperly discriminate based
      on test results.
    </p>
    <p className="aileron-bold">Anti-Harassment and Abuse</p>
    <p>
      Supplier shall commit to a workplace free of harassment and abuse.
      Supplier shall not threaten workers with, or subject them to, harsh or
      inhumane treatment, including but not limited to verbal abuse and
      harassment, psychological harassment, mental and physical coercion, and
      sexual harassment.
    </p>
    <p className="aileron-bold">
      Prevention of Involuntary Labor and Human Trafficking
    </p>
    <p>
      Supplier shall ensure that all work is voluntary. Supplier shall not
      traffic persons or use any form of slave, forced, bonded, indentured, or
      prison labor. Involuntary labor includes the transportation, harboring,
      recruitment, transfer, receipt, or employment of persons by means of
      threat, force, coercion, abduction, fraud, or payments to any person
      having control over another person for the purpose of exploitation.
    </p>
    <p>
      Supplier shall not withhold workers’ original government-issued
      identification and travel documents. Supplier shall ensure that workers’
      contracts clearly convey the conditions of employment in a language
      understood by the workers. Supplier shall not impose unreasonable
      restrictions on movement within the workplace or upon entering or exiting
      company-provided facilities.
    </p>
    <p>
      Supplier shall ensure that the third-party recruitment agencies it uses
      are compliant with the provisions of this Code and applicable laws.
      Suppliers recruiting foreign contract workers either directly or through
      third party agencies shall be responsible for payment of all
      recruitment-related fees and expenses.
    </p>
    <p className="aileron-bold">Prevention of Underage Labor</p>
    <p>
      Supplier shall employ only workers who are at least 15 years of age or the
      applicable minimum legal age, whichever is higher. Supplier may provide
      legitimate workplace apprenticeship programs for educational benefit that
      are consistent with Article 6 of ILO Minimum Age Convention No. 138 or
      light work consistent with Article 7 of ILO Minimum Age Convention No.
      138.
    </p>
    <p className="aileron-bold">Juvenile Worker Protections</p>
    <p>
      Supplier may employ juveniles who are older than the applicable legal
      minimum age but are younger than 18 years of age, provided they do not
      perform work that might jeopardize their heath, safety, or morals,
      consistent with ILO Minimum Age Convention No. 138. Supplier shall not
      require juvenile workers to work overtime or perform night work. Supplier
      shall ensure proper management of student workers through proper
      maintenance of student records, rigorous due diligence of educational
      partners, and protection of students’ rights in accordance with applicable
      law and regulations. Supplier shall provide appropriate support and
      training to all student workers.
    </p>
    <p className="aileron-bold">Working Hours</p>
    <p>
      A workweek shall be restricted to 60 hours, including overtime, and
      workers shall take at least one day off every seven days except in
      emergencies or unusual situations. Regular work week shall not exceed 48
      hours. Supplier shall follow all applicable laws and regulations with
      respect to working hours and days of rest. Overtime must comply with all
      applicable laws and regulations.
    </p>
    <p className="aileron-bold">Wages and Benefits</p>
    <p>
      Supplier shall ensure that all workers receive at least the legally
      mandated minimum wages and benefits. Supplier shall offer vacation time,
      leave periods, and time off for legally recognized holidays. Supplier
      shall compensate workers for overtime hours at the legal premium rate.
      Supplier shall communicate pay structure and pay periods to all workers.
      Supplier shall pay accurate wages in a timely manner, and wage deductions
      shall not be used as a disciplinary measure. All use of temporary and
      outsourced labor will be within the limits of the local law.
    </p>
    <p className="aileron-bold">
      Freedom of Association and Collective Bargaining
    </p>
    <p>
      Supplier shall freely allow workers to associate with others, form, and
      join (or refrain from joining) organizations of their choice, and bargain
      collectively, without interference, discrimination, retaliation, or
      harassment. In the absence of formal representation, Supplier shall ensure
      that workers have a mechanism to report grievances and that facilitates
      open communication between management and workers.
    </p>
    <p className="aileron-bold">Health and Safety</p>
    <p>
      Worker health, safety, and well-being is important to the Company.
      Supplier shall provide and maintain a safe work environment and integrate
      sound health and safety management practices into its business. Workers
      shall have the right to refuse unsafe work and to report unhealthy working
      conditions.
    </p>
    <p className="aileron-bold">
      Occupational Health, Safety, and Hazard Prevention
    </p>
    <p>
      Supplier shall identify, evaluate, and manage occupational health and
      safety hazards through a prioritized process of hazard elimination,
      engineering controls, and/or administrative controls. Supplier shall
      provide workers with job-related, appropriately maintained personal
      protective equipment and instruction on its proper use.
    </p>
    <p className="aileron-bold">
      Emergency Prevention, Preparedness, and Response
    </p>
    <p>
      Supplier shall identify and assess potential emergency situations. For
      each situation, Supplier shall develop and implement emergency plans and
      response procedures that minimize harm to life, environment, and property.
      To the extent that Supplier transports goods for the Company into the
      United States, Supplier shall comply with the C-TPAT (Customs-Trade
      Partnership Against Terrorism) security procedures on the U.S. Customs
      website at{' '}
      <a href="http://www.cbp.gov" target="_blank" rel="noopener noreferrer">
        www.cbp.gov
      </a>{' '}
      (or other website established for such purpose by the U.S. government).
      Supplier shall have a system for workers to report health and safety
      incidents and near misses, as well as a system to investigate, track, and
      manage such reports. Supplier shall implement corrective action plans to
      mitigate risks, provide necessary medical treatment, and facilitate
      workers’ return to work.
    </p>
    <p className="aileron-bold">Ergonomics</p>
    <p>
      Supplier shall identify, evaluate, and control worker exposure to tasks
      that pose ergonomic risk such as excessive force, improper lifting
      positions, or repetitiveness. Supplier shall integrate this process into
      the qualification of all new or modified production lines, equipment,
      tools, and workstations.
    </p>
    <p className="aileron-bold">Working and Living Conditions</p>
    <p>
      Supplier shall provide workers with reasonably accessible and clean toilet
      facilities and potable water. Supplier-provided dining, food preparation,
      and storage facilities shall be sanitary. Worker dormitories provided by
      Supplier or a third-party shall be clean and safe and provide reasonable
      living space.
    </p>
    <p className="aileron-bold">Health and Safety Communication</p>
    <p>
      Supplier shall provide workers with appropriate workplace health and
      safety training in a language and vocabulary workers can understand.
      Health and safety related information shall be clearly posted in the
      facility.
    </p>
    <p className="aileron-bold">Worker Health and Safety Committees</p>
    <p>
      Supplier is encouraged to initiate and support worker health and safety
      committees to enhance ongoing health and safety education and to encourage
      worker input on, and participation in, health and safety issues in the
      workplace.
    </p>
    <p className="aileron-bold">Inclusivity and Diversity</p>
    <p>
      The Company believes strongly in fostering an inclusive and diverse
      environment. Suppliers are expected to value and incorporate diversity and
      inclusion policies and practices in operations and their supply chain. The
      Company’s Supplier management team takes into consideration qualified
      women-owned, minority-owned, LGBT+-owned and other small businesses, as
      those businesses are an integral part of the community the Company serves.
    </p>
    <p className="aileron-bold">Environment</p>
    <p>
      The Company is committed to protecting the environment, and environmental
      responsibility is at the core of how we operate. Supplier shall develop,
      implement, and maintain environmentally responsible business practices.
    </p>
    <p className="aileron-bold">
      Hazardous Substance Management and Restriction
    </p>
    <p>
      Supplier shall implement a systematic approach to identify, manage,
      reduce, and responsibly dispose of or recycle hazardous substances.
      Supplier shall comply with the Company quality standards for all goods it
      manufactures for and provides to the Company.
    </p>
    <p className="aileron-bold">Non-Hazardous Waste Management</p>
    <p>
      Supplier shall implement a systematic approach to identify, manage,
      reduce, and responsibly dispose of or recycle non-hazardous waste. It is
      strongly encouraged that your waste management (inclusive of water, air,
      noise, etc.) be managed by an ISO 14001 Certified Environmental Management
      System.
    </p>
    <p className="aileron-bold">Wastewater Management</p>
    <p>
      Supplier shall implement a systematic approach to identify, control, and
      reduce wastewater produced by its operations. Supplier shall conduct
      routine monitoring of the performance of its wastewater treatment systems.
      Supplier shall implement a systematic approach to prevent contamination of
      stormwater runoff. Supplier shall prevent illegal discharges and spills
      from entering storm drains.
    </p>
    <p className="aileron-bold">Air Emissions Management</p>
    <p>
      Supplier shall identify, manage, reduce, and responsibly control air
      emissions emanating from its operations that pose a hazard to the
      environment. Supplier shall conduct routine monitoring of the performance
      of its air emission control systems.
    </p>
    <p className="aileron-bold">Boundary Noise</p>
    <p>
      Supplier shall identify, control, monitor, and reduce noise generated by
      the facility that affects boundary noise levels.
    </p>
    <p className="aileron-bold">Environmental Permits and Reporting</p>
    <p>
      Supplier shall obtain, keep current, and comply with all required
      environmental permits. Supplier shall comply with the reporting
      requirements of applicable permits and regulations.
    </p>
    <p className="aileron-bold">Pollution Prevention and Resource Reduction</p>
    <p>
      Supplier shall reduce energy, water, and natural resource consumption by
      implementing conservation and substitution measures. Supplier shall
      minimize hazardous substances consumption by implementing reduction and
      substitution measures.
    </p>
    <p className="aileron-bold">Ethics</p>
    <p>
      The Company expects the highest standards of ethical conduct in all of our
      endeavors. Supplier shall always be ethical in every aspect of its
      business, including relationships, practices, sourcing, and operations.
    </p>
    <p className="aileron-bold">Business Integrity</p>
    <p>
      Supplier shall not engage in corruption, extortion, embezzlement, or
      bribery to obtain an unfair or improper advantage. Supplier shall abide by
      all applicable anti-corruption laws and regulations of the countries in
      which it operates, including the Foreign Corrupt Practices Act (“FCPA”)
      and applicable international anti-corruption conventions.
    </p>
    <p className="aileron-bold">Disclosure of Information</p>
    <p>
      Supplier shall accurately record information regarding its business
      activities, labor, health and safety, and environmental practices and
      shall disclose such information, without falsification or
      misrepresentation, to all appropriate parties.
    </p>
    <p className="aileron-bold">Protection of Intellectual Property</p>
    <p>
      Supplier shall respect intellectual property rights and safeguard customer
      information. Supplier shall manage technology and know-how in a manner
      that protects intellectual property rights.
    </p>
    <p className="aileron-bold">
      Whistleblower Protection and Anonymous Complaints
    </p>
    <p>
      Supplier shall provide an anonymous complaint mechanism for managers and
      workers to report workplace grievances. Supplier shall protect
      whistleblower confidentiality and prohibit retaliation. Supplier is
      encouraged to help foster social and economic development and contribute
      to the sustainability of the communities in which it operates.
    </p>
    <p className="aileron-bold">Responsible Sourcing of Minerals</p>
    <p>
      Supplier shall exercise due diligence, in accordance with the OECD Due
      Diligence Guidance for Responsible Supply Chains of Minerals from
      Conflict-Affected and High-Risk Areas, on its entire supply chain with
      respect to the sourcing of all tin, tantalum, tungsten, and gold contained
      in its products, to determine whether those metals are from the Democratic
      Republic of the Congo (“DRC”) or any adjoining country and, if so, to
      determine whether those metals directly or indirectly financed or
      benefited armed groups that are perpetrators of serious human rights
      abuses in the DRC or an adjoining country. Countries that adjoin the DRC
      are Angola, Burundi, Central African Republic, the Republic of the Congo,
      Rwanda, South Sudan, Tanzania, Uganda, and Zambia.
    </p>
    <p className="aileron-bold">REACH and RoHS Commitment</p>
    <p>
      Supplier certifies, to the best of its knowledge, that none of the
      products provided to the Company contain any of the Substances of Very
      High Concern (“SVHC”) from the Registration, Evaluation, Authorisation and
      Restriction of Chemicals (“ROHS”)candidate list. In addition, Supplier
      certifies, to the best of its knowledge, that all products conform to the
      requirements from the Restriction of Hazardous Substances Directive
      (“RoHS”). If required, Supplier shall provide a written certification to
      this effect.
    </p>
    <p className="aileron-bold">Management Commitment</p>
    <p>
      The Company believes that sound management systems and commitment are key
      to enriching the social and environmental well-being of our supply chain.
      The Company holds its Suppliers accountable to this Code and all of its
      standards. Supplier shall implement or maintain, as applicable, a
      management system that facilitates compliance with this Code and the law,
      identifies and mitigates related operational risks, and facilitates
      continuous improvement.
    </p>
    <p className="aileron-bold">Company Statement</p>
    <p>
      Supplier shall develop a company statement affirming its commitment to
      high standards of social and environmental responsibility, ethical
      conduct, and continuous improvement. Supplier shall post this statement in
      the primary local language at all of its facilities. Management
      Accountability and Responsibility
    </p>
    <p>
      Supplier shall identify company representatives responsible for ensuring
      implementation and periodic review of its management systems. Supplier
      shall have a Corporate Social Responsibility (“CSR”) or Sustainability
      representative that reports directly to executive management and has the
      responsibility and authority to manage social and environmental compliance
      requirements for the business.
    </p>
    <p className="aileron-bold">Risk Assessment and Management</p>
    <p>
      Supplier shall develop and maintain a process to identify labor and human
      rights, health and safety, environmental, business ethics, and legal
      compliance risks associated with its operations; determine the relative
      significance of each risk; and implement appropriate procedures and
      controls to control the identified risks.
    </p>
    <p className="aileron-bold">
      Performance Objectives with Implementation Plans and Measures
    </p>
    <p>
      Supplier shall have written standards, performance objectives, targets,
      and implementation plans, including periodic assessments of the
      performance against those objectives.
    </p>
    <p className="aileron-bold">Audits and Assessments</p>
    <p>
      Supplier shall perform periodic evaluations of its facilities and
      operations, and the facilities and operations of its subcontractors and
      next-tier suppliers to ensure compliance with this Code and the law.
      Supplier will permit the Company and/or a third party designated by the
      Company to periodically evaluate Supplier’s facilities and operations, and
      those of its subcontractors and next-tier suppliers, to the extent they
      are providing goods or services to the Company, for the Company’s benefit,
      or for use in the Company’s products.
    </p>
    <p className="aileron-bold">Documentation and Records</p>
    <p>
      Supplier shall have processes to identify, understand, and implement
      applicable laws and regulations and requirements of this Code. Suppliers
      shall maintain documents and records to ensure regulatory compliance.
    </p>
    <p className="aileron-bold">Training and Communication</p>
    <p>
      Supplier shall develop and maintain management and worker training
      programs to facilitate proper implementation of its policies and
      procedures and to fulfill Supplier’s continuous improvement objectives.
      Supplier shall have a process for communicating clear and accurate
      information about its performance, practices, policies, and expectations
      to its workers, next-tier supplier(s), and customers. Supplier shall have
      an ongoing process to obtain feedback on its practices related to this
      Code and to foster continuous improvement.
    </p>
    <p className="aileron-bold">Traceability</p>
    <p>
      The Company and our Suppliers are jointly responsible for ensuring social
      and environmental responsibility and the integrity of our product content
      claims from the source through the finished goods factory level. The only
      way to work towards this goal is to have transparency and traceability
      into all levels of our supply chain. The Company requires Suppliers to map
      and continuously track and monitor all locations in all levels of their
      supply chain and upon request provide transparency information into the
      owned and/or subcontracted mills, plants, factories and other sites that
      are involved in the production of our products.
    </p>
    <p className="aileron-bold">Code Communication</p>
    <p>
      All suppliers are required to: (1) post the Company Code standards and
      separate Company grievance phone number document in a conspicuous place
      frequented by all employees in the local languages spoken by employees,
      supervisors and managers; and (2) undertake annual, documented training
      efforts to educate current and new employees about the Code standards and
      use of the Company grievance phone number.
    </p>
    <p className="aileron-bold">Quality</p>
    <p>
      Quality is the result of clarity, capable and well-integrated systems, and
      good communication. To achieve this, factories must have a clearly
      documented quality system and quality improvement plan. That system must
      include reliable "in process" and final finished goods audits and
      procedures that meet the Company’s quality standards. These audits must be
      performed by a trained quality assurance (“QA”) staff person provided by
      the Supplier. The QA staff person must be granted the autonomy and support
      he/she needs in order to provide an unbiased report on the quality of
      every shipment of finished goods. Compliance with our quality requirements
      is monitored by the Company’s Quality Department.
    </p>
    <p className="aileron-bold">Corrective Action Process</p>
    <p>
      Supplier shall have a process for timely correction of any deficiencies or
      violations, of this Code, identified by an internal or external audit,
      assessment, inspection, investigation, or review.
    </p>
    <p className="aileron-bold">Contact Us</p>
    <p>
      If Suppliers are violating any of these Code elements, we would like to
      know about it. Please bring these issues to our attention by contacting
      our VP, Legal and Compliance, by sending us an email at
      <a href="mailto:social_responsibility@betabionics.com">
        social_responsibility@betabionics.com
      </a>
      , or via the Lighthouse Ethics and Compliance Hotline.
    </p>

    <ul>
      <li>
        Website:{' '}
        <a
          href="http://www.lighthouse-services.com/betabionics"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.lighthouse-services.com/betabionics
        </a>
      </li>
      <li>
        Toll-Free Telephone:
        <ul>
          <li>English speaking USA and Canada: 866-860-0008</li>
          <li>Spanish speaking USA and Canada: 800-216-1288</li>
          <li>Spanish speaking Mexico: 01-800-681-5340</li>
          <li>French speaking Canada: 855-725-0002</li>
        </ul>
      </li>

      <li>
        E-mail:{' '}
        <a href="mailto:reports@lighthouse-services.com">
          reports@lighthouse-services.com
        </a>{' '}
        (must include Company name with report)
      </li>
      <li>Fax: (215) 689-3885 (must include Company name with report)</li>
    </ul>
    <p>
      When reporting via email, please feel free to write in your local
      language. Please note that the information provided by you may be the
      basis of an internal and/or external investigation into the issue you are
      reporting, and your anonymity will be protected to the extent possible by
      Lighthouse. However, your identity may become known during the course of
      the investigation depending on the information you have provided and scope
      of the investigation. This Whistleblower hotline is an additional
      communication tool for specific types of situations, and it is provided
      because we believe that it is a good business practice to do so. Regular
      business matters that do not require anonymity should be directed to the
      VP, Legal and Compliance at the toll-free phone number posted next to this
      Code or you can email us at{' '}
      <a href="mailto:social_responsibility@betabionics.com">
        social_responsibility@betabionics.com
      </a>
      . Please feel free to write in your local language. All information
      received will be kept in strict confidence and your identity protected.
    </p>
    <p>
      THIS CODE OF CONDUCT AND OUR SEPARATE ETHICS AND COMPLIANCE PHONE NUMBER
      DOCUMENT MUST BE POSTED NEXT TO EACH OTHER WITHIN SUPPLIER’S FACTORY IN A
      CONSPICUOUS, FREELY ACCESSIBLE AREA IN THE LOCAL LANGUAGE(S) OF THE
      EMPLOYEE.
    </p>
    <p>
      Beta Bionics consulted with the following recognized standards in
      preparing the Supplier Code of Conduct:
    </p>
    <p>
      International Organization for Standardization (ISO)
      <ul>
        <li>
          ISO 14000 series is a set of international voluntary standards and
          guidelines regarding environmental management systems, eco labeling,
          environmental auditing, environmental performance evaluation,
          environmental aspects in product standards, and life cycle
          assessments.
        </li>
        <li>
          ISO 45001 is an international standard for occupational health and
          safety.
        </li>
      </ul>
    </p>
    <p>
      Social Accountability International (SAI)
      <ul>
        <li>
          SA 8000 is an international standard to ensure good working conditions
          that covers topics such as preventing child labor and forced labor,
          workplace safety and health, freedom of association and right to
          collective bargaining, anti-discrimination, discipline, remuneration,
          working hours, and HR management systems.
        </li>
      </ul>
    </p>
    <p>
      In addition, standards issued by organizations such as the International
      Labour Organization (ILO), Organisation for Economic Co-operation and
      Development (OECD), National Fire Protection Association (NFPA) and the
      Ethical Trading Initiative (ETI) were used as references in preparing this
      Code and may be useful sources of additional information.
    </p>
  </>
);

const SuppliersCode = () => {
  return (
    <Layout showNav={false}>
      <Section>
        <BackBtn />
        <TwoCol
          colA={
            <Sticky top="2">
              <SectionHeader title="Supplier Code of Conduct for Third Parties Supporting Beta Bionics" />
            </Sticky>
          }
          colB={<Copy />}
          slimCol
        />
        <BackBtn topMargin />
      </Section>
      <Footer />
    </Layout>
  );
};

export default SuppliersCode;
