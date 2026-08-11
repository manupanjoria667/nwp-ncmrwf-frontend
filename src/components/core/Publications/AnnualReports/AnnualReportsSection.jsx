import React from 'react';

const AnnualReportsSection = ({
  annualReports,
  loading,
  error,
  assetsBaseUrl,
}) => {
  return (
    <div>
      <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl font-bold text-slate-800 sm:text-2xl">
        Annual Reports
      </h2>
      {loading && (
        <p className="text-center text-slate-600">Loading content...</p>
      )}
      {error && <p className="text-center text-red-600">Error: {error}</p>}
      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {annualReports.map((report, index) => (
            <a
              key={index}
              href={`${assetsBaseUrl}${report.link}`}
              className="group flex flex-col items-center rounded-lg border border-slate-200 bg-white p-3 text-center shadow-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={report?.image}
                alt={`Annual Report ${report.year}`}
                className="mb-2 h-48 w-auto rounded object-cover shadow-md sm:h-56"
              />
              <span className="text-sm font-semibold text-blue-700 group-hover:text-blue-800">
                {report.year}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnnualReportsSection;
