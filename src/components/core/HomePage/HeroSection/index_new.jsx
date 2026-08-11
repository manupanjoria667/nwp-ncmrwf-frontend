import MapComponent from '../MapComponent';
import { useSelector } from 'react-redux';

const handleMapClick = () => {
  window.open('https://nwp.ncmrwf.gov.in/dashboard/', '_blank');
};

const HeroSection = () => {
  const { language } = useSelector((state) => state.language);
  const locale = language?.locale;

  return (
    <div
      onClick={handleMapClick}
      className="relative z-10 w-full cursor-pointer overflow-hidden rounded-md border border-slate-300 bg-[#7b7d7d]"
    >
      <h2 className="relative mb-3 w-full text-center text-2xl font-bold text-white">
        {locale === 'en'
          ? 'GIS-Based Weather Analysis Tool'
          : 'जीआईएस आधारित मौसम मानचित्रण और विश्लेषण'}
      </h2>
      <MapComponent />
    </div>
  );
};

export default HeroSection;
