const people = [
  {
    name: 'Tim Benoit-Ledoux',
    slug: 'tim-benoit-ledoux',
    title: 'Interim VP, Legal & Compliance',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Tim_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Tim_846x487.jpg',
    bio:
      'Tim has over a decade of law firm and in-house legal practice experience with an emphasis in intellectual property, life science, medical device, commercial & corporate law, technology transfer, data privacy.  Prior to joining Beta Bionics, Tim served as Senior Legal Counsel for Vapotherm, a publicly traded medical device company, from January 2016 to November 2020.  Tim earned a B.A. in political science from the University of Central Florida and received his J.D. with a specialization in intellectual property from the University of New Hampshire Franklin Pierce School of Law.',
  },
  {
    name: 'Marcie Cain',
    slug: 'marcie-cain',
    title: 'Chief People Officer',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Marcie-Cain_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Marcie-Cain_846x487.jpg',
    bio:
      'Marcie leads people strategy and oversees all aspects of human resources. She brings over 25 years of experience building her career in HR leadership positions for several life science companies including MorphoSys, Boston Heart Diagnostics, HeartWare and Genzyme. She has helped build start up businesses, prepared for commercial launches and supported intense organizational growth. Marcie is passionate about creating and implementing HR strategies that foster a positive and meaningful employee experience and help drive business results. Marcie received a Bachelor’s Degree in Business and Economics from Washington State University.',
  },
  {
    name: 'Gibb Clarke',
    slug: 'gibb-clarke',
    title: 'Chief Financial Officer',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Gibb-Clarke_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Gibb-Clarke_846x487.jpg',
    bio:
      'Gibb is a seasoned executive with extensive experience in both health care and medical device markets. Gibb was an early member of and Director at the Swedish Neuroscience Institute, a neuroscience center of excellence. Subsequently, Gibb Co-founded three additional companies: Pulsar Vascular, Blockade Medical, and Three Rivers Medical. Throughout his career, Gibb has had significant experience in corporate formation and fundraising, investor relations, device design & development, and commercial operations. Gibb is an avid outdoorsman and received an M.B.A. from Duke University and a B.A. from University of Colorado, Boulder.',
  },
  {
    name: 'Joe Conkey',
    slug: 'joe-conkey',
    title: 'VP, Quality Assurance',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Joe-Conkey_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Joe-Conkey_846x487.jpg',
    bio:
      'Joe has over 27 years of experience in the medical device industry with 23 years as a Quality professional, holding various positions within Design Quality, Supplier Quality, Manufacturing Quality and Quality Systems. Prior to joining Beta Bionics, Joe served as the Director of Operations Quality at Medtronic PLC. He received a B.S. in Mechanical Engineering from the Worcester Polytechnic Institute.',
  },
  {
    name: 'Ed Damiano',
    slug: 'ed-damiano-ceo',
    title: 'President & CEO',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Ed-Damiano_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Ed-Damiano_846x487.jpg',
    bio:
      'Ed is a co-founder of Beta Bionics. Ever since his son developed type 1 diabetes at 11 months of age, Ed has been committed to building a bihormonal bionic pancreas. Ed has been a Professor of Biomedical Engineering at Boston University since 2004.  He was an Assistant Professor of Mechanical Engineering at the University of Illinois prior to that. Ed received a Ph.D. in Applied Mechanics and a B.S. in Biomedical Engineering from Rensselaer Polytechnic Institute, and an M.S. in Mechanical Engineering from Washington University in St. Louis.',
  },
  {
    name: 'Firas El-Khatib',
    slug: 'firas-el-khatib',
    title: 'VP, Research & Innovation',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Firas-El-Khatib_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Firas-El-Khatib_846x487.jpg',
    bio:
      'Firas is a co-founder of Beta Bionics. Starting with his Ph.D. work, he has committed himself to building a bionic pancreas for automating blood-glucose management. Firas developed the underlying control algorithm that governs the bionic pancreas autonomous dosing and holds multiple patents related to the underlying technology.  He received M.S. and Ph.D. degrees, each in Mechanical Engineering from the University of Illinois at Urbana-Champaign, and a prior B.Eng. in Mechanical Engineering from the American University of Beirut.',
  },
  {
    name: 'Douglas Ferguson',
    slug: 'douglas-ferguson',
    title: 'VP, Clinical & Regulatory Affairs',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Douglas-F_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Douglas-F_846x487.jpg',
    bio:
      'Douglas has over 30 years of clinical and regulatory experience across a plethora of highly successful small start-up and large medical device companies, including Becton Dickinson, Boston Scientific, and C.R. Bard.  Douglas most recently served as VP of Clinical, Regulatory, and Quality of a start-up medical device company.  Douglas earned a BS in Biomedical Engineering with a focus on Materials Science and Engineering from Johns Hopkins University and an MS in Biomedical Engineering from the University of Alabama and holds his regulatory affairs certification from the Regulatory Affairs Professionals Society.',
  },
  {
    name: 'David Henderson',
    slug: 'david-henderson',
    title: 'VP, Operations',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Dave-Henderson_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Dave-Henderson_846x487.jpg',
    bio:
      'David has over 18 years of industry experience, including the last 12 years of which have been in high growth medical devices. Through his career, David has been entrusted with increasing levels of responsibility in operations leadership positions encompassing Production, Supply Chain, Manufacturing Engineering and Operational Excellence. David has a passion for learning and continuous improvement and graduated from Purdue University with a Bachelors of Science degree in Mechanical Engineering.',
  },
  {
    name: 'Hokan Ojert',
    slug: 'hokan-ojert',
    title: 'VP, Sales',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Hokan_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Hokan_846x487.jpg',
    bio:
      'Hokan has over 20 years of experience in the diabetes space.  His background comprises of various sales, sales leadership and marketing roles supporting oral and injectable diabetes medications, along with pen and infusion devices.  At Sanofi, Hokan was a member of the product launch team for the market leading long-acting insulin, Lantus, co-lead on the development of the Opti-Clik & Solostar pen technologies & was directly responsible for building the sales organization, and associated systems, at Valeritas Inc. Hokan holds a B.S. in Management from the University of Scranton.',
  },
  {
    name: 'Himanshu Patel',
    slug: 'himanshu-patel',
    title: 'VP, Product Development',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Himanshu_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Himanshu_846x487.jpg',
    bio:
      'Himanshu has 20 years of experience designing a wide array of embedded systems and medical devices. Himanshu has successfully developed products for companies like Medtronic, Edwards Life Sciences, Cardiac Science and many medical device startup firms. His responsibilities have included management of the entire software development life cycle including concept, design and development, verification and validation, and manufacturing support. Himanshu received a M.S. in Electrical Engineering from California State University, Northridge and a B.S. in Computer Science and Engineering from Ramiah Institute of Technology, Bangalore University.',
  },
  {
    name: 'Holly Purcell',
    slug: 'holly-purcell',
    title: 'VP, Finance',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Holly_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Holly_846x487.jpg',
    bio:
      'Holly Purcell is a certified public accountant with more than 15 years of accounting and finance experience, 10 years of which were spent in high growth med-tech companies. Prior to joining Beta Bionics, Holly spent 6 years at Vapotherm where she advanced through progressively increasing roles of responsibility. At Beta Bionics, Holly is responsible for oversight of accounting and finance. Holly holds an M.B.A. with a concentration in Corporate Social Responsibility from Southern New Hampshire University and a B.A. in Accounting from Assumption College.',
  },
  {
    name: 'Veena Rao',
    slug: 'veena-rao',
    title: 'Interim Chief Commercial Officer',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Veena-Rao_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Veena-Rao_846x487.jpg',
    bio:
      'Veena has over 20 years of experience in the diabetes space. Most recently, Veena led the external innovation team at Eli Lilly where she worked closely with the Lilly Diabetes team to establish key external relationships in automated insulin delivery, connected pens, glucose monitoring, and areas of digital health.  Veena received an M.B.A. from the University of Virginia Darden School, an M.S. and a Ph.D., each in Chemical Engineering from Stanford University, and a B.S. in Chemical Engineering from the University of Minnesota.',
  },
  {
    name: 'Rachel Reckner',
    slug: 'rachel-reckner',
    title: 'VP, Marketing & Market Access',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Rachel-R_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Rachel-R_846x487.jpg',
    bio:
      'Rachel has almost 20 years of commercialization experience in the healthcare industry. She has held sales, market research, and marketing roles on US, Japanese, and Global teams. Rachel was a brand director for a novel basal insulin and a brand leader for Baqsimi (Nasal Glucagon) at Eli Lilly and Company. After leaving Lilly she joined Astra Zeneca to lead their Type 1 diabetes commercialization program. Rachel earned her Bachelor of Arts from the University of Texas at Austin and an MBA from Texas A&M University.',
  },
  {
    name: 'Mike Rosinko',
    slug: 'mike-rosinko',
    title: 'Chief Technology Officer',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Mike-Rosinko_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Mike-Rosinko_846x487.jpg',
    bio:
      'Prior to joining Beta Bionics, Mike served as VP of R&D at Tandem Diabetes Care where he led the technical team to develop and launch the t:slim insulin pump. He also has more than 20 years of experience in developing medical devices in the areas of electrophysiology, apheresis, laser cardiac surgery and contract engineering. Mike earned an M.B.A. degree from Claremont Graduate University, an M.S. in Electrical Engineering from the University of Southern California, and a B.S. in Electrical Engineering from the University of Pittsburgh.',
  },
  {
    name: 'Stuart Sundem',
    slug: 'stuart-sundem',
    title: 'VP, Customer Care',
    type: 'leader',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/small/Stuart-Sundem_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/leaders/wide/Stuart-Sundem_846x487.jpg',
    bio:
      'Stuart has over 20 years of diabetes health care and medical device industry experience. His focus and passion are to advance innovations in customer care delivery and to design the best business experiences for every customer. Stuart has lived with T1D for 34 years and has seen, used and helped develop many of the diabetes therapy advancements throughout these two plus decades. Stuart graduated from Minnesota State University College of Allied Health and Nursing with a Master of Science in Community Health.',
  },

  ////
  {
    name: 'Martha Goldberg Aronson',
    slug: 'martha-goldberg-aronson',
    title: 'Chair of the board',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/Martha-Goldberg-Aronson_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/Martha-Goldberg-Aronson_846x487.jpg',
    bio:
      'Martha Goldberg Aronson has served as a member of our board of directors since February 2020 and as our chair since February 2021. She currently serves as Lead Independent Director of Conmed Corporation and on the board of Cardiovascular Systems Inc. Her previous board roles include Hutchinson Technology, Methode Electronics and Clinical Innovations. She was the Executive VP and President, Global Healthcare at Ecolab, served as Senior VP and President, North America, at Hill-Rom Holdings and held a variety of management and executive roles of at Medtronic, Inc.',
  },
  {
    name: 'Beth A. Brooke',
    slug: 'beth-a-brooke',
    title: 'Board member',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/Beth-Brooke_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/Beth-Brooke_846x487.jpg',
    bio:
      'Beth Brooke has served as a member of our board of directors since December 2020. Previously, Beth served as the Global Vice Chair, Public Policy, at Ernst & Young LLP. Prior to that, she served as the Global and Americas Vice Chair, Public Policy, Sustainability and Stakeholder Engagement of Ernst & Young LLP as well as an audit and tax partner. Beth served in the U.S. Department of Treasury during the Clinton Administration. Beth currently serves as a director of eHealth, Inc. and is a certified public accountant.',
  },
  {
    name: 'Sean D. Carney',
    slug: 'sean-d-carney',
    title: 'Board member',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/S-Carney_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/S-Carney_846x487.jpg',
    bio:
      'Sean D. Carney has served as a member of our board of directors since February 2020. Sean currently serves as a consultant with Hillhouse Capital and with Care Capital and is on the board of several privately held companies. Previously, Sean was a Managing Director at Warburg Pincus LLC, a private equity firm. He has served on numerous public and private company boards, including Bausch + Lomb, DexCom, Inc. and the Wright Medical Group N.V.',
  },
  {
    name: 'Ed Damiano, PhD',
    slug: 'ed-damiano',
    title: 'Board member',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/Ed-Damiano_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/Ed-Damiano_846x487.jpg',
    bio:
      'Ed is a co-founder of Beta Bionics. Ever since his son developed type 1 diabetes at 11 months of age, Ed has been committed to building a bihormonal bionic pancreas. Ed has been a Professor of Biomedical Engineering at Boston University since 2004.  He was an Assistant Professor of Mechanical Engineering at the University of Illinois prior to that. Ed received a Ph.D. in Applied Mechanics and a B.S. in Biomedical Engineering from Rensselaer Polytechnic Institute, and an M.S. in Mechanical Engineering from Washington University in St. Louis.',
  },
  {
    name: 'Jeff Hitchcock',
    slug: 'jeff-hitchcock',
    title: 'Board member',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/Jeff-Hitchcock_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/Jeff-Hitchcock_846x487.jpg',
    bio:
      'Jeff Hitchcock has served as a member of our board of directors since 2016. Jeff is also the Founder and President of Children with Diabetes, a 501(c)(3) non-profit that provides education and support to families living with type 1 diabetes. Since founding Children with Diabetes in 1995, Jeff and Children with Diabetes have hosted almost 100 conferences and educational events focused on improving the lives of families living with diabetes.',
  },
  {
    name: 'Christy Jones',
    slug: 'christy-jones',
    title: 'Board member',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/Christy-Jones_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/Christy-Jones_846x487.jpg',
    bio:
      'Christy Jones, M.B.A. has served as a member of our board of directors since April 2021. Christy currently serves as Managing Director of Richmond Capital Partners and as a member of the board of directors of Extend Fertility, LLC, which she founded. She previously served on the board of Optiva, Inc. She is also the co-founder of Trilogy Software and served as the President and Founder of pcOrder, which she successfully led from start-up to a NASDAQ-listed public corporation.',
  },
  {
    name: 'Finny Kuruvilla, MD, PhD',
    slug: 'finny-kuruvilla',
    title: 'Board member',
    type: 'director',
    image:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/small/Finny-Kuruvilla_302x302.jpg',
    largeImage:
      'https://s3.eu-west-2.amazonaws.com/uploads-beta-bionics.lxlabs.co.uk/board/wide/Finny-Kuruvilla_846x487.jpg',
    bio:
      'Finny Kuruvilla, M.D., Ph.D. has served as a member of our board of directors since October 2018. Finny is the CIO for Eventide Funds, the Lead Portfolio Manager for the Eventide Gilead Fund, and a Portfolio Manager for the Eventide Healthcare & Life Sciences Fund. Concurrent with Eventide, he was a Principal at Clarus Ventures, LLC. Previously Finny was a research fellow at the Broad Institute of Harvard and MIT and was a clinical fellow at Brigham and Women’s Hospital and Children’s Hospital Boston and a postdoctoral scientist at MIT.',
  },
  {
    name: 'Christian Foged',
    slug: 'christian-foged',
    type: 'observer',
    title: 'Corporate Project Vice President at Novo Nordisk',
    bio: '',
  },
  {
    name: 'Deirdre Ibsen',
    slug: 'deirdre-ibsen',
    type: 'observer',
    title: 'Platform Leader, Diabetes Development at Eli Lilly and Company',
    bio: '',
  },
  {
    name: 'Michael Pratt',
    slug: 'michael-pratt',
    type: 'observer',
    title: 'Managing Director, Technology Development at Boston University',
    bio: '',
  },
  {
    name: 'Adam Steensberg, MD',
    slug: 'adam-steensberg',
    type: 'observer',
    title:
      'Executive Vice President, Research and Development, and Chief Medical Office for Zealand Pharma',
    bio: '',
  },
];

export default people;
