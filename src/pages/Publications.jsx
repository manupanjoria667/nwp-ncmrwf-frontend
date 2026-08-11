// src/pages/Publications.jsx (Adjust path as needed)
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Added useNavigate

// Import static
import {
  annualReports,
  thirtyYearPdfs,
  vision2047Pdfs,
  staticLatestPublications,
} from '../data/publicationStaticData';

// Import components
import InternalReportsSection from '../components/core/Publications/InternalReports/InternalReportsSection';
import AnnualReportsSection from '../components/core/Publications/AnnualReports/AnnualReportsSection';
import ThirtyYearsOfExcellence from '../components/core/Publications/ThirtyYearsExcellence/ThirtyYearsOfExcellence';
import Vision from '../components/core/Publications/Vision/Vision';
import PublicationsSection from '../components/core/Publications/AllPublications/PublicationsSection';
import RecentHighlightsSidebar from '../components/core/Publications/RecentHighlights/RecentHighlightsSidebar';

// Import API functions - ensure these paths are correct
import {
  fetchPublications,
  fetchInternalReports,
} from '../services/operations/publicationsAPI';

// --- Environment Variables ---
// Ensure these are set in your .env file (e.g., .env.local)
const ASSETS_BASE_URL = process.env.REACT_APP_ASSETS_BASE_URL || ''; // Fallback to empty string
const ASSETS_BASE_URL_NEW = process.env.REACT_APP_ASSETS_BASE_URL_NEW || ''; // Fallback

const Publications = () => {
  const [activeTab, setActiveTab] = useState('Internal Reports');
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedYear, setSelectedYear] = useState(
    (new Date().getFullYear() - 1).toString()
  ); // Default to current year
  const [internalReports, setInternalReports] = useState([]); // Initialize as empty array
  const [selectedReportType, setSelectedReportType] = useState(''); // Default to 'All Reports'
  const navigate = useNavigate(); // For navigation if needed

  // Fetch journal publications based on selectedYear
  useEffect(() => {
    const getPublications = async () => {
      if (activeTab !== 'Publications' || !selectedYear) return; // Fetch only if tab is active and year is selected
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPublications(selectedYear);
        setPublications(data || []); // Ensure it's an array
      } catch (err) {
        console.error('Error fetching publications:', err);
        setError(err.message || 'Failed to fetch publications.');
        setPublications([]); // Reset on error
      } finally {
        setLoading(false);
      }
    };
    getPublications();
  }, [activeTab, selectedYear]);

  // Fetch internal reports based on activeTab and selectedReportType
  useEffect(() => {
    const getReports = async () => {
      if (activeTab !== 'Internal Reports') return;
      setLoading(true);
      setError(null);
      try {
        const data = await fetchInternalReports(selectedReportType); // API might handle 'all' if type is empty
        // Filtering can be done here or ensure API handles empty selectedReportType as 'all'
        const filteredData = selectedReportType
          ? (data || []).filter((item) => item.type === selectedReportType)
          : data || [];
        setInternalReports(filteredData);
      } catch (err) {
        console.error('Error fetching internal reports:', err);
        setError(err.message || 'Failed to fetch internal reports.');
        setInternalReports([]); // Reset on error
      } finally {
        setLoading(false);
      }
    };
    getReports();
  }, [activeTab, selectedReportType]);

  // --- Helper to get a few latest publications for the sidebar ---
  // This uses the currently fetched 'publications' for the selected year.
  // For a true "overall latest", you might need a separate API endpoint.
  const getLatestPublications = (count = 5) => {
    return publications.slice(0, count);
  };
  const latestPublicationsForSidebar = getLatestPublications(5);

  return (
    // Main container with max-width and padding
    <div className="mx-auto max-w-7xl rounded-lg bg-white p-4 shadow-lg sm:p-6 lg:p-8">
      {/* Tab Navigation */}
      <div className="mb-6 flex flex-wrap justify-center gap-2 sm:gap-3">
        {[
          'Internal Reports',
          'Publications',
          'Annual Reports',
          '30 Years of Excellence',
          'Vision 2047',
        ].map((tab) => (
          <button
            key={tab}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold shadow-md transition-all duration-300 sm:px-4 sm:py-2 sm:text-sm ${
              activeTab === tab
                ? 'scale-105 bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-1' // Enhanced active style
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content Area with Sidebar */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Left Column: Main Tab Content */}
        <div className="flex-grow rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6 lg:w-3/4">
          {/* Publications Tab Content */}
          {activeTab === 'Publications' && (
            <PublicationsSection
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              loading={loading}
              error={error}
              publications={publications}
              ASSETS_BASE_URL={ASSETS_BASE_URL}
              ASSETS_BASE_URL_NEW={ASSETS_BASE_URL_NEW}
            />
          )}

          {/* Annual Reports Tab Content */}
          {activeTab === 'Annual Reports' && (
            <AnnualReportsSection
              annualReports={annualReports}
              loading={loading}
              error={error}
              assetsBaseUrl={ASSETS_BASE_URL_NEW || ASSETS_BASE_URL}
            />
          )}

          {/* Internal Reports Tab Content */}
          {activeTab === 'Internal Reports' && (
            <InternalReportsSection
              internalReports={internalReports}
              selectedReportType={selectedReportType}
              setSelectedReportType={setSelectedReportType}
              loading={loading}
              error={error}
              ASSETS_BASE_URL={ASSETS_BASE_URL}
              ASSETS_BASE_URL_NEW={ASSETS_BASE_URL_NEW}
            />
          )}

          {/* 30 Years of Excellence Tab Content */}
          {activeTab === '30 Years of Excellence' && (
            <ThirtyYearsOfExcellence
              loading={loading}
              error={error}
              pdfs={thirtyYearPdfs}
              ASSETS_BASE_URL={ASSETS_BASE_URL_NEW || ASSETS_BASE_URL}
            />
          )}

          {/* Vision 2047 Tab Content */}
          {activeTab === 'Vision 2047' && (
            <Vision
              loading={loading}
              error={error}
              pdfs={vision2047Pdfs}
              ASSETS_BASE_URL={ASSETS_BASE_URL_NEW || ASSETS_BASE_URL}
            />
          )}
        </div>

        {/* Right Column: Latest Publications Sidebar */}
        <RecentHighlightsSidebar
          publications={staticLatestPublications}
          assetsBaseUrl={ASSETS_BASE_URL_NEW || ASSETS_BASE_URL}
        />
      </div>
    </div>
  );
};

export default Publications;
