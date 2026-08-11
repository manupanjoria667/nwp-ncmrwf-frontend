import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const InternalReportsSection = ({
  internalReports,
  selectedReportType,
  setSelectedReportType,
  loading,
  error,
  ASSETS_BASE_URL,
  ASSETS_BASE_URL_NEW,
}) => {
  const [selectedReport, setSelectedReport] = useState(null);
  const navigate = useNavigate();

  return (
    <div>
      <h2 className="mb-4 border-b-2 border-blue-500 pb-2 text-xl font-bold text-slate-800 sm:text-2xl">
        Internal Reports
      </h2>

      {/* Report Type Selector */}
      <div className="mb-4">
        <label
          htmlFor="report-type-select"
          className="mr-2 text-sm font-semibold text-slate-700 sm:text-base"
        >
          Select Report Type:
        </label>
        <select
          id="report-type-select"
          className="rounded border border-slate-300 px-3 py-1.5 text-sm shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-base"
          value={selectedReportType}
          onChange={(e) => setSelectedReportType(e.target.value)}
          disabled={loading}
        >
          <option value="">All Reports</option>
          <option value="technical">Technical Reports</option>
          <option value="verification">Verification Reports</option>
          <option value="research">Research Reports</option>
          <option value="observation">Observational Monitoring</option>
          <option value="erp-reports">ERP Reports</option>
          <option value="project">Project Reports</option>
          <option value="mme">MME Reports</option>
          <option value="conference">Conference Reports</option>
        </select>
      </div>

      {/* Content */}
      {loading && (
        <p className="text-center text-slate-600">
          Loading internal reports...
        </p>
      )}
      {error && <p className="text-center text-red-600">Error: {error}</p>}

      {!loading && !error && !internalReports.length && (
        <p className="text-slate-600">
          No internal reports found for the selected type.
        </p>
      )}

      {!loading && !error && internalReports.length > 0 && (
        <ul className="space-y-2 text-sm sm:text-base">
          {internalReports.map((report, index) => (
            <li
              key={report.id || index}
              className="flex items-center justify-between rounded-md border border-slate-200 bg-white p-2.5 shadow-sm"
            >
              <Link
                to={`/publications/${report.report_type}/10.64349/${report.series_number}`}
                state={{ report }}
              >
                {report.title}
              </Link>

              {report.status === 'new' && (
                <span className="ml-2 whitespace-nowrap rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-700">
                  NEW
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default InternalReportsSection;
