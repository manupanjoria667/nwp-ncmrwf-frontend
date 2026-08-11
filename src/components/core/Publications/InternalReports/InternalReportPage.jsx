import { useParams, useLocation } from 'react-router-dom';
import PdfWallpaper from '../../../../assets/images/ncmrwf-pdf-wallpapper.jpg';
import { useEffect, useState } from 'react';
import { fetchInternalReportBySeries } from '../../../../services/operations/publicationsAPI';
import { AiOutlineInfoCircle } from 'react-icons/ai';
import { FaFilePdf } from 'react-icons/fa';

const InternalReportPage = () => {
  const location = useLocation();
  const { type, series_number } = useParams();
  const [report, setReport] = useState(location.state?.report || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (report) return;

    const loadReport = async () => {
      try {
        setLoading(true);
        const data = await fetchInternalReportBySeries(series_number);
        setReport(data);
      } catch (err) {
        console.error(err);
        setError('Failed to load report');
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, [report, series_number]);

  const PdfIcon = () => (
    <FaFilePdf className="mr-2 size-5 transition-colors hover:text-orange-700" />
  );

  const publicationDetails = [
    { label: 'Title', value: report?.title || 'N/A' },
    {
      label: 'Series Title',
      value: report?.type
        ? report?.type.charAt(0).toUpperCase() + report?.type.slice(1)
        : 'N/A',
    },
    { label: 'Series Number', value: report?.series_number || 'N/A' },
    {
      label: 'Key Words',
      value: Array.isArray(report?.keywords)
        ? report?.keywords.join(', ')
        : report?.keywords || 'N/A',
    },
    {
      label: 'DOI',
      value: `https://nwp.ncmrwf.gov.in/publications/${report?.report_type}/10.64349/${report?.series_number}`,
    },
    {
      label: 'Year Published',
      value: report?.published_year || 'N/A',
    },
    { label: 'Language', value: report?.language || 'N/A' },
    { label: 'Publisher', value: report?.publisher || 'N/A' },
    { label: 'Pages', value: report?.pages || 'N/A' },
  ];

  if (!report) {
    return (
      <div className="mt-16 flex flex-col items-center text-center">
        <AiOutlineInfoCircle className="text-yellow-500 mb-3 h-10 w-10" />
        <p className="text-lg font-semibold text-orange-700">
          Report data not available
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Please check back later or contact the administrator.
        </p>
      </div>
    );
  }

  return (
    <div className="to-amber-50 min-h-screen bg-gradient-to-br from-orange-50 via-slate-50 text-slate-800">
      {/* Header */}
      <header className="to-amber-500 bg-gradient-to-r from-blue-600 via-blue-500 p-6 shadow-2xl shadow-orange-500/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-lg transition-all duration-300 hover:drop-shadow-xl">
              NCMRWF Publications Archive
            </h1>
            <p className="mt-1 text-lg font-medium text-orange-100">
              Explore scientific reports, technical documents, and research
              findings
            </p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Left Section */}
          <section className="space-y-6 md:col-span-2">
            <article className="group relative rounded-2xl border border-l-4 border-orange-500 bg-white bg-gradient-to-br from-orange-50/30 to-white p-6 shadow-xl transition-all duration-300 ease-in-out hover:scale-[1.015] hover:border-orange-400 hover:shadow-2xl hover:shadow-orange-600/30">
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-100/0 to-orange-200/0 transition-all duration-300 group-hover:from-orange-100/20 group-hover:to-orange-200/10" />
              <div className="relative mb-6 flex items-start gap-4">
                <img
                  src={PdfWallpaper}
                  alt="Document Thumbnail"
                  className="h-32 w-24 rounded-lg object-cover shadow-lg transition-all duration-300 ease-in-out hover:rotate-1 hover:scale-105 hover:shadow-xl"
                />
                <div>
                  <h2 className="text-2xl font-bold leading-tight text-blue-600 transition-colors duration-300 hover:text-orange-800">
                    {report.title}
                  </h2>
                  <p className="pt-3 text-sm font-semibold text-blue-500">
                    {report.authors || 'N/A'}
                  </p>
                </div>
              </div>
              <div className="relative flex flex-wrap gap-4">
                {
                  <a
                    href={`https://nwp.ncmrwf.gov.in${report.link}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-orange-500 bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:from-orange-600 hover:to-orange-700 hover:shadow-xl hover:shadow-orange-500/30"
                  >
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
                    <PdfIcon className="relative z-10 h-5 w-5 text-white" />
                    <span className="relative z-10">VIEW PDF</span>
                  </a>
                }
              </div>
            </article>

            <section className="rounded-2xl border border-orange-100 bg-white/80 p-6 text-sm shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-white/90 hover:shadow-2xl">
              <div className="divide-y divide-orange-100">
                {publicationDetails.map((item, index) => (
                  <div
                    key={index}
                    className="grid gap-2 rounded-lg px-2 py-4 transition-all duration-200 hover:bg-orange-50/50 md:grid-cols-3"
                  >
                    <dt className="font-bold text-orange-800">{item.label}</dt>
                    <dd className="font-medium text-blue-700 md:col-span-2">
                      {item.label === 'DOI' ? (
                        <a
                          href={item.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-600 transition-all duration-300 hover:text-orange-700 hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </div>
            </section>
          </section>

          {/* Right Section (Abstract) */}
          <aside className="rounded-2xl border border-orange-100 bg-white/90 p-6 shadow-xl backdrop-blur-sm transition-all duration-300 hover:bg-white hover:shadow-2xl">
            <div>
              <h2 className="mx-auto mb-4 rounded-lg border-b border-orange-300 bg-blue-600 px-4 py-4 text-base font-bold text-white">
                Abstract
              </h2>
              <p className="space-y-3 text-sm text-slate-700">
                {report.abstract || 'Not Available'}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="mx-auto mb-4 rounded-lg border-b border-orange-300 bg-blue-600 px-4 py-4 text-base font-bold text-white">
                How to cite
              </h2>
              {report?.authors ? (
                <div className="space-y-4 text-slate-700">
                  <blockquote className="border-orange-400 pl-4 text-sm italic leading-relaxed">
                    {report.how_to_cite}
                  </blockquote>

                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      Available from:
                    </p>
                    <a
                      href={`https://nwp.ncmrwf.gov.in/publications/${report?.report_type}/10.64349/${report?.series_number}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-sm text-orange-600 hover:text-orange-700 hover:underline"
                    >
                      {`https://nwp.ncmrwf.gov.in/publications/${report?.report_type}/10.64349/${report?.series_number}`}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-slate-700">Not available</div>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default InternalReportPage;
