// Import assets - ensure these paths are correct
import reportImg2223 from '../assets/images/reportsImg/reports2223.png';
import reportImg2324 from '../assets/images/reportsImg/reports2324.png';
import reportImg2425 from '../assets/images/reportsImg/reports2425.png';
import thirtyYearsImg from '../assets/images/reportsImg/30years.png';
import vision2047Img from '../assets/images/reportsImg/vision2047.png';

// --- Static Data (as provided) ---
export const annualReports = [
  {
    year: '2024-2025',
    link: '/Documents/annual-reports-pdf/NCMRWF_Annual_Report_2024_25_FINAL.pdf',
    image: reportImg2425,
  },
  {
    year: '2023-2024',
    link: '/Documents/annual-reports-pdf/NCMRWF_AnnualReport_2023-2024.pdf',
    image: reportImg2324,
  },
  {
    year: '2022-2023',
    link: '/Documents/annual-reports-pdf/NCMRWF_Annual-Report_2022-2023.pdf',
    image: reportImg2223,
  },
];

export const thirtyYearPdfs = [
  {
    title: 'eBook',
    link: '/publication/NCMRWF_30years_Excellence.pdf',
    image: thirtyYearsImg,
  },
];
export const vision2047Pdfs = [
  {
    title: 'eBook',
    link: '/publication/Vision_2047.pdf',
    image: vision2047Img,
  },
];
export const staticLatestPublications = [
  {
    id: 1,
    title:
      'Fidelity of coupled hindcast simulations in representing intraseasonal biases over South Asia',
    link: 'https://link.springer.com/article/10.1007/s00382-025-07686-9',
    authors: [
      'D. Nagarjuna Rao',
      'T. S. Mohan',
      'Ankur Gupta',
      'Kondapalli Niranjan Kumar',
      'Akhilesh Mishra',
      'Imranali M. Momin',
      'Saji Mohandas',
      'Ashis K. Mitra',
      'V. S. Prasad',
    ],
    year: '2025',
    isExternal: true,
  },
  {
    id: 2,
    title:
      'Improvements in the prediction of extreme rainfall events with nested high-resolution rapid refresh modelling system over the Indian Himalayan region',
    link: 'https://www.sciencedirect.com/science/article/pii/S0169809525002832?via%3Dihub', // Example internal link
    authors: [
      'K.B.R.R. Hari Prasad',
      'Ashish Routray',
      'Greeshma M. Mohan',
      'V.S. Prasad',
    ],
    year: '2024',
    isExternal: true,
  },
];
