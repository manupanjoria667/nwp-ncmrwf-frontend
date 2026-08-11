import { useSelector } from 'react-redux';
import { testimonialList } from '../data/shebox-portal-testimonial';

const LeadershipAndPartners = () => {
  const { language } = useSelector((state) => state.language);
  const locale = language?.locale || 'en';

  const item = testimonialList[0].author;

  return (
    <div className="min-h-screen bg-light-default py-4">
      <div className="container mx-auto flex justify-center py-12">
        <div className="max-w-8xl border-gray-300 w-full rounded-lg border shadow-md">
          {/* Main Title */}
          <h3 className="py-4 text-center text-2xl font-bold text-red-800">
            {item.fullName[locale]}
          </h3>

          {/* Blue Bar Subheading */}
          <div className="bg-blue-700 py-2 text-center text-lg font-semibold text-white">
            {item.subfullName.email[locale]}
          </div>

          {/* Portal Description */}
          <div className="text-gray-800 space-y-5 p-6 text-justify">
            <p className="font-bold text-blue-800">
              {item.Details.summary[locale]}
            </p>

            <p>{item.Details.summary1[locale]}</p>

            {/* Portal Link */}
            <p className="font-semibold">
              {item.Link.heading[locale]}{' '}
              <a
                href="https://shebox.wcd.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline hover:text-blue-800"
              >
                https://shebox.wcd.gov.in/
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadershipAndPartners;
