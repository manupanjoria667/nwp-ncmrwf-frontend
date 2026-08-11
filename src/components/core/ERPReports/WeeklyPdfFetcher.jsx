import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const REACT_APP_ASSETS_BASE_URL_NEW = process.env.REACT_APP_ASSETS_BASE_URL_NEW;
const REACT_APP_ASSETS_BASE_URL_NEW_BASE_PATH =
  process.env.REACT_APP_ASSETS_BASE_URL_NEW_BASE_PATH;

const getPastThursdays = () => {
  const thursdays = [];
  const today = new Date();
  let currentDate = new Date(today);

  // Adjust to the most recent Thursday (including today if it's Thursday)
  while (currentDate.getDay() !== 4) {
    currentDate.setDate(currentDate.getDate() - 1);
  }

  // Collect the last 4 Thursdays (including today if it's Thursday)
  for (let i = 0; i < 4; i++) {
    if (currentDate <= today) {
      thursdays.push(new Date(currentDate));
    }
    currentDate.setDate(currentDate.getDate() - 7);
  }

  // Sort dates in descending order (most recent first)
  return thursdays.sort((a, b) => b - a);
};

const WeeklyPdfFetcher = () => {
  const { region, type } = useParams();
  const [thursdays, setThursdays] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');

  // useEffect(() => {
  //   const thuDates = getPastThursdays();
  //   setThursdays(thuDates);
  // }, []);
  // new update for default selecting latest pdf
  useEffect(() => {
    const thuDates = getPastThursdays();
    setThursdays(thuDates);

    if (thuDates.length > 0) {
      const latestDateStr = thuDates[0].toLocaleDateString('en-CA');
      const mockEvent = { target: { value: latestDateStr } };
      handleChange(mockEvent);
    }
  }, []);
  const handleChange = (e) => {
    const selected = e.target.value;
    setSelectedDate(selected);

    const formattedRegion =
      region === 'india-region' ? 'India-Region' : 'BIMSTEC-Region';
    const formattedType =
      type === 'weeklymean' ? 'Weekly-Mean' : 'Four-week-Mean';

    let pdfName = '';

    if (formattedRegion === 'India-Region') {
      pdfName =
        formattedType === 'Weekly-Mean'
          ? 'india.weekly.pdf'
          : 'india.4weekMean.pdf';
    } else {
      pdfName =
        formattedType === 'Weekly-Mean'
          ? 'extended_india.weekly.pdf'
          : 'extended_india.4weekMean.pdf';
    }

    const url = `${REACT_APP_ASSETS_BASE_URL_NEW}/${REACT_APP_ASSETS_BASE_URL_NEW_BASE_PATH}/${selected}/ERF_PROD/${formattedRegion}/${formattedType}/${pdfName}`;
    // console.log('pdfUrl', url);
    setPdfUrl(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 p-8 text-center">
      <h2 className="mb-6 text-3xl font-bold text-blue-700">
        {region.replace('-', ' ')} - {type.replace('-', ' ')}
      </h2>
      <div className="mb-6">
        <select
          className="border-gray-300 rounded-md border bg-white px-4 py-2 text-lg shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
          onChange={handleChange}
          value={selectedDate}
        >
          {/* <option value="">Select Thursday</option> */}
          {thursdays.map((date) => (
            <option
              key={date.toISOString()}
              value={date.toLocaleDateString('en-CA')}
            >
              {date.toLocaleDateString('en-CA')}
            </option>
          ))}
        </select>
      </div>

      {pdfUrl && (
        <iframe
          src={pdfUrl}
          title="Weekly Report"
          className="h-[80vh] w-full rounded-md border shadow"
        />
      )}
    </div>
  );
};

export default WeeklyPdfFetcher;
