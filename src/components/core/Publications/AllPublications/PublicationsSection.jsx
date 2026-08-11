const PublicationsSection = ({
  selectedYear,
  setSelectedYear,
  loading,
  error,
  publications,
  ASSETS_BASE_URL_NEW,
  ASSETS_BASE_URL,
}) => {
  return (
    <div>
      <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl font-bold text-slate-800 sm:text-2xl">
        Publications
      </h2>

      {/* Year Selector */}
      <div className="mb-4">
        <label
          htmlFor="year-select"
          className="mr-2 text-sm font-semibold text-slate-700 sm:text-base"
        >
          Select Year:
        </label>
        <select
          id="year-select"
          className="rounded border border-slate-300 px-3 py-1.5 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-base"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          disabled={loading}
        >
          {Array.from(
            { length: new Date().getFullYear() - 1989 },
            (_, i) => new Date().getFullYear() - i - 1
          ).map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Data States */}
      {loading && (
        <p className="text-center text-slate-600">
          Loading publications for {selectedYear}...
        </p>
      )}
      {error && <p className="text-center text-red-600">Error: {error}</p>}
      {!loading && !error && publications.length === 0 && (
        <p className="text-slate-600">
          No publications found for {selectedYear}.
        </p>
      )}
      {!loading && !error && publications.length > 0 && (
        <ul className="space-y-3 text-sm sm:text-base">
          {publications.map((pub, index) => (
            <li
              key={pub.id || index}
              className="rounded-md border border-slate-200 bg-white p-3 shadow-sm"
            >
              <p className="font-medium text-slate-800">
                {(pub.authors || []).join(', ')} ({pub.year || selectedYear})
              </p>
              <p className="italic text-slate-700">{pub.title}</p>
              <p className="text-xs text-slate-600">{pub.journal}</p>
              {pub.doi && (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  className="text-xs text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DOI: {pub.doi}
                </a>
              )}
              {pub.link && (
                <a
                  href={`${ASSETS_BASE_URL_NEW || ASSETS_BASE_URL}/${pub.link}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 inline-flex items-center space-x-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 transition-colors duration-150 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                  aria-label="View publication PDF"
                >
                  View PDF
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PublicationsSection;
