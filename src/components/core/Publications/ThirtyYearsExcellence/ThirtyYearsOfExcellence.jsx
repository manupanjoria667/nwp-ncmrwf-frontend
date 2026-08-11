import React from 'react';

const ThirtyYearsOfExcellence = ({ loading, error, pdfs, ASSETS_BASE_URL }) => {
  return (
    <div>
      <h2 className="mb-4 border-b-2 border-green-500 pb-2 text-xl font-bold text-slate-800 sm:text-2xl">
        30 Years of Excellence in Operational Numerical Weather Prediction
      </h2>
      {loading && (
        <p className="text-center text-slate-600">Loading content...</p>
      )}
      {error && <p className="text-center text-red-600">Error: {error}</p>}
      {!loading && !error && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {pdfs.map((pdf, index) => (
            <a
              key={index}
              href={`${ASSETS_BASE_URL}${pdf.link}`}
              className="group flex flex-col items-center rounded-lg border border-slate-200 bg-white p-3 text-center shadow-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={pdf.image || 'default-annual-report-image.jpg'}
                alt={pdf.title || '30 Years of Excellence'}
                className="mb-2 h-48 w-auto rounded object-cover shadow-md sm:h-56"
              />
              <span className="text-sm font-semibold text-blue-700 group-hover:text-blue-800">
                {pdf.title}
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThirtyYearsOfExcellence;
