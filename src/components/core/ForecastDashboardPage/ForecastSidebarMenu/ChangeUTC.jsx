import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const wrapperVariants = {
  open: { opacity: 1, height: 'auto', transition: { duration: 0.3 } },
  closed: { opacity: 0, height: 0, transition: { duration: 0.2 } },
};

const getPastThursdays = () => {
  const thursdays = [];
  const today = new Date();
  let currentDate = new Date(today);

  while (currentDate.getUTCDay() !== 4) {
    currentDate.setUTCDate(currentDate.getUTCDate() - 1);
  }

  for (let i = 0; i < 4; i++) {
    const formatted = currentDate.toISOString().split('T')[0];
    thursdays.push({ label: formatted, value: formatted });
    currentDate.setUTCDate(currentDate.getUTCDate() - 7);
  }

  return thursdays;
};

const getUTCOptions = () => {
  const now = new Date();
  const utcHour = now.getUTCHours();
  const utcMinutes = now.getUTCMinutes();
  const today = new Date();
  const yesterday = new Date();
  yesterday.setUTCDate(today.getUTCDate() - 1);

  const formatDate = (date) => date.toISOString().split('T')[0];
  const todayStr = formatDate(today);
  const yesterdayStr = formatDate(yesterday);

  const options = [];

  options.push({ label: `${todayStr} (00 UTC)`, value: `${todayStr}/00` });

  if (utcHour > 18 || (utcHour === 18 && utcMinutes >= 30)) {
    options.push({ label: `${todayStr} (12 UTC)`, value: `${todayStr}/12` });
  }

  options.push({
    label: `${yesterdayStr} (00 UTC)`,
    value: `${yesterdayStr}/00`,
  });
  options.push({
    label: `${yesterdayStr} (12 UTC)`,
    value: `${yesterdayStr}/12`,
  });

  return options;
};

const ChangeUTC = ({ selectedUTC, setSelectedUTC, selectedModel }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [utcOptions, setUtcOptions] = useState([]);

  const isExtendedProduct =
    selectedModel?.model_id === 4 ||
    selectedModel?.model_name?.toLowerCase()?.includes('coupled');

  useEffect(() => {
    const isExtended =
      selectedModel?.model_id === 4 ||
      selectedModel?.model_name?.toLowerCase()?.includes('coupled');

    const options = isExtended ? getPastThursdays() : getUTCOptions();

    setUtcOptions(options);

    // ✅ Only update selectedUTC if it's different
    if (!selectedUTC || selectedUTC.value !== options[0].value) {
      setSelectedUTC(options[0]);
    }

    console.log('Selected Model:', selectedModel);
    console.log('Is extended (using Thursdays)?', isExtended);
    console.log('UTC Options:', options);
  }, [selectedModel]);

  useEffect(() => {
    if (!selectedModel) {
      const options = getUTCOptions();
      setUtcOptions(options);

      if (!selectedUTC || selectedUTC.value !== options[0].value) {
        setSelectedUTC(options[0]);
      }

      console.log('Special Product detected (no model)');
    }
  }, [selectedModel]);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleUTCChange = (utc) => {
    setSelectedUTC(utc);
    setIsOpen(false);
    toast.success(`Selected: ${utc.label}`);
  };

  return (
    <div className="p-4">
      <h2 className="mb-2 text-sm font-semibold text-slate-700">
        {isExtendedProduct ? 'Select Date' : 'Select Date & Hour'}
      </h2>

      <motion.div animate={isOpen ? 'open' : 'closed'} className="relative">
        <button
          onClick={toggleDropdown}
          className="w-36 rounded-md border border-slate-400 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-md transition-all duration-300 hover:border-blue-500 hover:bg-slate-100"
        >
          {selectedUTC?.label ?? 'Select'}
        </button>

        <motion.ul
          initial={wrapperVariants.closed}
          variants={wrapperVariants}
          className="absolute left-0 top-[120%] z-10 w-48 overflow-hidden rounded-md border border-slate-300 bg-white shadow-lg"
        >
          {utcOptions.map((utc) => (
            <motion.li
              key={utc?.value}
              onClick={() => handleUTCChange(utc)}
              className={`cursor-pointer px-4 py-2 text-sm text-slate-800 transition duration-300 ${
                selectedUTC?.value === utc?.value
                  ? 'bg-blue-500 font-semibold text-white'
                  : 'hover:bg-slate-100'
              }`}
            >
              {utc?.label}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </div>
  );
};

export default ChangeUTC;
