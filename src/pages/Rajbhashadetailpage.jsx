import { useParams, Link } from 'react-router-dom';
import { notices } from '../data/rajbhasha';

const Rajbhashadetailpage = () => {
  const { tabIndex } = useParams();
  const tab = notices.find((n) => n.id === 7)?.subTabs[tabIndex];

  if (!tab) return <p className="p-6 text-center">कोई डेटा उपलब्ध नहीं है।</p>;

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-6 shadow-xl">
        <h2 className="mb-6 text-2xl font-bold text-red-700">{tab.title}</h2>

        <div className="grid grid-cols-2 gap-4">
          {tab.reports.map((report, index) => (
            <div
              key={index}
              className="rounded-lg bg-slate-50 p-4 text-center shadow-md transition duration-300 ease-in-out hover:bg-slate-100"
            >
              <a
                href={report.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-lg font-semibold text-blue-600"
              >
                {report.year}
              </a>
            </div>
          ))}
        </div>
        {/* 
        <div className="mt-6 text-center">
          <Link
            to="/rajbhasha-program/7"
            className="text-sm text-blue-600 hover:underline"
          >
            ← वापस जाएं
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default Rajbhashadetailpage;
