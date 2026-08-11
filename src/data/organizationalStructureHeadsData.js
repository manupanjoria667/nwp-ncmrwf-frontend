// tableData.js
const columnsStructureHead = [
  {
    id: 'sn',
    label: { en: 'SN.', hi: 'क्रम संख्या' },
    minWidth: 150,
  },
  {
    id: 'abbr',
    label: { en: 'Group Abr.', hi: 'समूह संक्षेप' },
    minWidth: 190,
  },
  {
    id: 'fullName',
    label: { en: 'Group Full Name', hi: 'समूह का पूरा नाम' },
    minWidth: 250,
  },
  {
    id: 'leader',
    label: { en: 'Team Leader', hi: 'टीम लीडर' },
    minWidth: 250,
  },
];

// groupSubHeadData.js
const rowsStructureHead = {
  en: [
    // {
    //   sn: '1.',
    //   abbr: 'Head/Director',
    //   fullName: 'Head/Director',
    //   leader: 'Dr. V.S. Prasad',
    // },
    {
      sn: '1.',
      abbr: 'DAE',
      fullName: 'Data Assimilation Ensembles',
      leader: 'Dr. John P George',
    },
    {
      sn: '2.',
      abbr: 'MD',
      fullName: 'Model Development',
      leader: 'Dr. Saji Mohandas',
    },
    {
      sn: '3.',
      abbr: 'MEDA',
      fullName: 'Model Evaluation, Diagnostics & Applications',
      leader: 'Dr. Raghavendra Ashrit',
    },
    {
      sn: '4.',
      abbr: 'GFS-WG',
      fullName: 'GFS-Working Group',
      leader: 'Dr. Suryakanti Dutta',
    },
    {
      sn: '5.',
      abbr: 'CBT',
      fullName: 'Capacity Building & Training',
      leader: 'Dr. Ashish Routray',
    },
    {
      sn: '6.',
      abbr: 'CNAI',
      fullName: 'Computer Network & AI',
      leader: 'Dr. Preveen Kumar D.',
    },
    {
      sn: '7.',
      abbr: 'BCWC',
      fullName: 'BIMSTEC Center for Weather & Climate',
      leader: 'Dr. Akhilesh Kumar Mishra',
    },
    {
      sn: '8.',
      abbr: 'ADMIN',
      fullName: 'Administration',
      leader: 'Mr. Biswajit Guha',
    },
  ],
  hi: [
    // {
    //   sn: '1.',
    //   abbr: 'प्रमुख/निदेशक',
    //   fullName: 'प्रमुख/निदेशक',
    //   leader: 'डॉ. वी. एस. प्रसाद',
    // },
    {
      sn: '1.',
      abbr: 'डीएई',
      fullName: 'डेटा एसिमिलेशन एन्सेम्बल',
      leader: 'डॉ. जॉन पी. जॉर्ज',
    },
    {
      sn: '2.',
      abbr: 'एमडी',
      fullName: 'मॉडल डेवलपमेंट',
      leader: 'डॉ. साजी मोहनदास',
    },
    {
      sn: '3.',
      abbr: 'एमईडीए',
      fullName: 'मॉडल मूल्यांकन, डायग्नोस्टिक्स और अनुप्रयोग',
      leader: 'डॉ. राघवेंद्र अश्रित',
    },
    {
      sn: '4.',
      abbr: 'जीएफएस-डब्लूजी',
      fullName: 'जीएफएस-कार्य समूह',
      leader: 'डॉ. सूर्यकांति दत्ता',
    },
    {
      sn: '5.',
      abbr: 'सीबीटी',
      fullName: 'क्षमता निर्माण और प्रशिक्षण',
      leader: 'डॉ. आशीष राउत्रे',
    },
    {
      sn: '6.',
      abbr: 'सीएनएआई',
      fullName: 'कंप्यूटर नेटवर्क और एआई',
      leader: 'डॉ. प्रवीण कुमार डी.',
    },

    {
      sn: '7.',
      abbr: 'बीसीडब्ल्यूसी',
      fullName: 'बिम्सटेक मौसम और जलवायु केंद्र',
      leader: 'डॉ. अखिलेश कुमार मिश्रा',
    },
    {
      sn: '8.',
      abbr: 'प्रशासन',
      fullName: 'प्रशासन',
      leader: 'श्री बिस्वजीत गुहा',
    },
  ],
};

const columnsSubStructureHead = [
  {
    id: 'sn',
    label: { en: 'SN.', hi: 'क्रम संख्या' },
    minWidth: 150,
  },
  {
    id: 'abbr',
    label: { en: 'Group Abr.', hi: 'समूह संक्षेप' },
    minWidth: 190,
  },
  {
    id: 'section',
    label: { en: 'Section Name', hi: 'अनुभाग नाम' },
    minWidth: 300,
  },
  {
    id: 'leader',
    label: { en: 'Team Leader', hi: 'टीम लीडर' },
    minWidth: 250,
  },
];

const rowsSubStructureHead = {
  en: [
    {
      sn: '1.',
      abbr: 'DAG',
      section: 'Data Assimilation Group',
      leader: 'Dr. S. Indira Rani',
    },
    {
      sn: '2.',
      abbr: 'SWG',
      section: 'Surface Working Group',
      leader: 'Dr. Anitha Gera',
    },
    {
      sn: '3.',
      abbr: 'EWG',
      section: 'Ensemble Working Group',
      leader: 'Dr. Anumeha Dube',
    },
    {
      sn: '4.',
      abbr: 'AI/ML',
      section: 'Artificial Intelligence & Machine Learning',
      leader: 'Dr. K. Amar Jyothi',
    },
  ],
  hi: [
    {
      sn: '1.',
      abbr: 'डीएजी',
      section: 'डेटा एसिमिलेशन समूह',
      leader: 'डॉ. एस. इंदिरा रानी',
    },
    {
      sn: '2.',
      abbr: 'एसडब्ल्यूजी',
      section: 'भूतल कार्य समूह',
      leader: 'डॉ. अनिता गेरा',
    },
    {
      sn: '3.',
      abbr: 'ईडब्ल्यूजी',
      section: 'सामूहिक कार्य समूह',
      leader: 'डॉ. अनुमेहा दुबे',
    },
    {
      sn: '4.',
      abbr: 'एआई/एमएल',
      section: 'आर्टिफिशियल इंटेलिजेंस और मशीन लर्निंग',
      leader: 'डॉ. के. अमर ज्योति',
    },
  ],
};

export {
  columnsSubStructureHead,
  rowsSubStructureHead,
  columnsStructureHead,
  rowsStructureHead,
};
