import { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

// Component Imports from your new layout
import ProductImageModal from '../ProductImageModal';
import Breadcrumbs from '../../../common/Breadcrumbs'; // Kept as per your layout
import ProductCard from './ProductCard';
import Pagination from '../../../common/Pagination';
import ForecastHours from '../ForecastSidebarMenu/ForecastHours';
import Spinner from '../../../common/Spinner';
import ChangeUTC from './ChangeUTC';

// Service and Slice Imports
import { fetchForecastHours } from '../../../../services/operations/forecastAPI';
import {
  setSpecialProductsPage,
  setSpecialForecastHours,
  setSelectedSpecialForecastHour,
  setSelectedSpecialProductsUTC,
  setSelectedCity,
} from '../../../../slices/allSpecialProductsSliceId';

// Environment variable
const REACT_APP_ASSETS_BASE_URL_NEW =
  process.env.REACT_APP_ASSETS_BASE_URL_NEW || '';

// --- Constants for Product IDs ---
const PRODUCT_IDS = {
  NIOTC: 30,
  STATISCYCLONE: 31,
  STRIKE: 32,
  HOMEPAGE_INDEX: 34,
  INDIA_MAP_PQPF: 35,
  INDIA_MAP: 36,
  MJO_CHARTS: 37,
  OCEAN_METEOGRAM: 12,
};

// Array of product IDs that cause a redirect or have no forecast hours
const PRODUCTS_REQUIRING_NAVIGATION_OR_NO_HOURS = [
  PRODUCT_IDS.NIOTC,
  PRODUCT_IDS.STATISCYCLONE,
  PRODUCT_IDS.STRIKE,
  PRODUCT_IDS.HOMEPAGE_INDEX,
  PRODUCT_IDS.INDIA_MAP_PQPF,
  PRODUCT_IDS.INDIA_MAP,
  PRODUCT_IDS.MJO_CHARTS,
];

const SpecialModelProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // --- Redux State ---
  const {
    forecastUrl,
    selectedProductId,
    specialProductsPage,
    totalSpecialProductsPages,
    specialForecastHours,
    selectedSpecialForecastHour,
    selectedSpecialProductsUTC,
    // ✅ Read city data directly from the Redux store
    cityNames,
    selectedCity,
    // currentSpecialProductName, // For breadcrumbs if used
  } = useSelector((state) => state.allSpecialProductsId);

  // --- Local Component State (matching your new layout's variable names) ---
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]); // Used by your new layout
  const [previewProduct, setPreviewProduct] = useState(null); // Used by your new layout

  // --- Refs (from refined logic) ---
  const userInteractedRef = useRef(false);
  const navigationAttemptedForCurrentProductRef = useRef(false);

  // --- Effect to track user interaction ---
  useEffect(() => {
    const handleUserClick = () => {
      userInteractedRef.current = true;
    };
    window.addEventListener('click', handleUserClick);
    return () => {
      window.removeEventListener('click', handleUserClick);
    };
  }, []);

  // --- Effect to update products to display based on forecastUrl ---
  // useEffect(() => {
  //   if (forecastUrl) {
  //     setProducts(Array.isArray(forecastUrl) ? forecastUrl : [forecastUrl]);
  //   } else {
  //     setProducts([]);
  //   }
  // }, [forecastUrl]);
  // ✅ Safely set products (special handling for Ocean Meteogram)
  useEffect(() => {
    if (forecastUrl) {
      // Normalize forecastUrl: ensure always an array
      const urls = Array.isArray(forecastUrl) ? forecastUrl : [forecastUrl];

      if (selectedProductId === PRODUCT_IDS.OCEAN_METEOGRAM && cityNames) {
        setProducts(
          urls.map((url, idx) => ({
            city: cityNames[idx] || null, // prevent undefined
            url,
          }))
        );
      } else {
        // For non-meteogram products
        setProducts(
          urls.map((url) => ({
            url,
          }))
        );
      }
    } else {
      setProducts([]);
    }
  }, [forecastUrl, selectedProductId, cityNames]);

  // ✅ Ensure first city is auto-selected
  useEffect(() => {
    if (
      selectedProductId === PRODUCT_IDS.OCEAN_METEOGRAM &&
      cityNames &&
      cityNames.length > 0 &&
      !selectedCity
    ) {
      dispatch(setSelectedCity(cityNames[0]));
    }
  }, [selectedProductId, cityNames, selectedCity, dispatch]);
  // --- Effect to reset navigation attempt flag when selectedProductId changes ---
  useEffect(() => {
    navigationAttemptedForCurrentProductRef.current = false;
  }, [selectedProductId]);

  // --- Effect to fetch Forecast Hours for Selected Product ---
  // useEffect(() => {
  //   if (PRODUCTS_REQUIRING_NAVIGATION_OR_NO_HOURS.includes(selectedProductId)) {
  //     dispatch(setSpecialForecastHours([]));
  //     dispatch(setSelectedSpecialForecastHour(undefined));
  //     setLoading(false);
  //     return;
  //   }

  //   if (selectedProductId) {
  //     const loadHours = async () => {
  //       setLoading(true);
  //       try {
  //         const response = await fetchForecastHours(
  //           null,
  //           null,
  //           selectedProductId
  //         );
  //         const hours = response?.hours;

  //         if (Array.isArray(hours) && hours.length > 0) {
  //           dispatch(setSpecialForecastHours(hours));
  //           if (
  //             !selectedSpecialForecastHour ||
  //             !hours.includes(selectedSpecialForecastHour)
  //           ) {
  //             dispatch(setSelectedSpecialForecastHour(hours[0]));
  //           }
  //         } else {
  //           dispatch(setSpecialForecastHours([]));
  //           dispatch(setSelectedSpecialForecastHour(undefined));
  //         }
  //       } catch (error) {
  //         console.error('Error fetching forecast hours:', error);
  //         toast.error(
  //           'Unexpected error occurred while fetching forecast hours.'
  //         );
  //       } finally {
  //         setLoading(false);
  //       }
  //     };
  //     loadHours();
  //   } else {
  //     dispatch(setSpecialForecastHours([]));
  //     dispatch(setSelectedSpecialForecastHour(undefined));
  //     setLoading(false);
  //   }
  // }, [selectedProductId, dispatch, selectedSpecialForecastHour]);

  // Corrected useEffect for forecast hours with safer dependencies
  useEffect(() => {
    if (PRODUCTS_REQUIRING_NAVIGATION_OR_NO_HOURS.includes(selectedProductId)) {
      dispatch(setSpecialForecastHours([]));
      dispatch(setSelectedSpecialForecastHour(undefined)); // Also clear selected hour
      setLoading(false); // Ensure loading is reset
      return; // Crucial: stops further execution for these products
    }

    if (selectedProductId) {
      const loadForecastHourInternal = async () => {
        // Renamed to avoid ambiguity
        setLoading(true);
        try {
          const response = await fetchForecastHours(
            null,
            null,
            selectedProductId
          );
          const hours = response?.hours; // Use optional chaining

          if (Array.isArray(hours) && hours.length > 0) {
            dispatch(setSpecialForecastHours(hours));
            // Read the most current selectedSpecialForecastHour from Redux store for comparison.
            // The `selectedSpecialForecastHour` from `useSelector` at the top is used here.
            if (
              !selectedSpecialForecastHour ||
              !hours.includes(selectedSpecialForecastHour)
            ) {
              dispatch(setSelectedSpecialForecastHour(hours[0]));
            }
          } else {
            dispatch(setSpecialForecastHours([]));
            dispatch(setSelectedSpecialForecastHour(undefined));
          }
        } catch (error) {
          console.error('Error fetching forecast hours:', error);
          toast.error(
            'Unexpected error occurred while fetching forecast hours.'
          );
        } finally {
          setLoading(false);
        }
      };
      loadForecastHourInternal();
    } else {
      // If no selectedProductId, clear hours and loading state
      dispatch(setSpecialForecastHours([]));
      dispatch(setSelectedSpecialForecastHour(undefined));
      setLoading(false);
    }
  }, [selectedProductId, dispatch]); // Dependency array: [selectedProductId, dispatch]

  // --- Effect to Handle Product Redirection/Navigation ---
  useEffect(() => {
    if (
      !userInteractedRef.current ||
      navigationAttemptedForCurrentProductRef.current ||
      !selectedProductId
    ) {
      return;
    }

    let redirectUrl = null;
    let internalNavigatePath = null;

    switch (selectedProductId) {
      case PRODUCT_IDS.NIOTC:
        redirectUrl = `${REACT_APP_ASSETS_BASE_URL_NEW}/NIOTC/niotc.html`;
        break;
      case PRODUCT_IDS.STATISCYCLONE:
        redirectUrl = '/forecast-dashboard/special-products/statiscyclone';
        break;
      case PRODUCT_IDS.STRIKE:
        redirectUrl = `${REACT_APP_ASSETS_BASE_URL_NEW}/STRIKE/strike.html`;
        break;
      case PRODUCT_IDS.HOMEPAGE_INDEX:
        redirectUrl = `${REACT_APP_ASSETS_BASE_URL_NEW}/HomePage/index.php`;
        break;
      case PRODUCT_IDS.INDIA_MAP_PQPF:
        redirectUrl = `${REACT_APP_ASSETS_BASE_URL_NEW}/india_map_pqpf.php`;
        break;
      case PRODUCT_IDS.INDIA_MAP:
        redirectUrl = `${REACT_APP_ASSETS_BASE_URL_NEW}/india-map.php`;
        break;
      case PRODUCT_IDS.MJO_CHARTS:
        redirectUrl = `${REACT_APP_ASSETS_BASE_URL_NEW}/mjo-charts.php`;
        break;
      default:
        return; // No navigation, so navigationAttempted flag is not set to true here
    }

    navigationAttemptedForCurrentProductRef.current = true; // Set flag only if a navigation case is matched

    if (redirectUrl) {
      window.open(redirectUrl, '_blank'); // Open in new tab
    } else if (internalNavigatePath) {
      navigate(internalNavigatePath);
    }
    navigationAttemptedForCurrentProductRef.current = false;
  }, [selectedProductId, navigate]);

  // --- Conditional rendering for "Redirecting..." state ---
  // const isProductThatNavigates =
  //   PRODUCTS_REQUIRING_NAVIGATION_OR_NO_HOURS.includes(selectedProductId);
  // if (isProductThatNavigates && userInteractedRef.current) {
  //   return (
  //     <div className="flex h-screen flex-col items-center justify-center p-4 sm:p-6">
  //       <Spinner size="12" /> {/* Or your preferred size */}
  //       <p className="mt-4 text-slate-600">
  //         Loading Product... If a new tab doesn't open, please check your pop-up
  //         blocker.
  //       </p>
  //     </div>
  //   );
  // }

  // --- JSX from your new layout ---
  // return (
  //   <div className="flex max-h-screen flex-col bg-slate-100">
  //     {/* Main content and sidebar wrapper */}
  //     {/* - Default (Mobile): flex-col (Controls/Sidebar on top, Main Content below) */}
  //     {/* - sm (~640px) and up (Tablets, Desktops): flex-row-reverse (Controls/Sidebar on right, Main Content on left) */}
  //     <div className="flex flex-1 flex-col gap-4 overflow-hidden p-2 sm:gap-6 sm:p-4 md:flex-row-reverse md:p-6">
  //       {/* Controls Section (Now styled as a Sidebar) */}
  //       {/* - Mobile: w-full, max-h-[45vh] (prevents taking too much vertical space), internal scroll */}
  //       {/* - sm (~640px): sm:w-auto, sm:max-w-xs (e.g., 320px) */}
  //       {/* - md (~768px, Tablet Portrait): md:max-w-sm (e.g., 384px) */}
  //       {/* - lg (~1024px, Tablet Landscape/Small Desktop): lg:max-w-md (e.g., 448px) */}
  //       <div
  //         className="flex max-h-[45vh] w-full shrink-0 flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:max-h-full sm:w-auto sm:max-w-xs sm:p-6 md:max-w-sm lg:max-w-md" // Styles for sidebar behavior
  //       >
  //         {/* Breadcrumbs could go here or above the main flex wrapper if they span the full width */}
  //         {/* Example: <Breadcrumbs items={breadcrumbItems} className="mb-4" /> */}

  //         {/* UTC Change Component */}
  //         <div className="flex items-center">
  //           <ChangeUTC
  //             selectedUTC={selectedSpecialProductsUTC}
  //             setSelectedUTC={(utc) =>
  //               dispatch(setSelectedSpecialProductsUTC(utc))
  //             }
  //           />
  //         </div>

  //         {/* {specialForecastHours && specialForecastHours.length > 0 && (
  //           <div className="mt-4 sm:mt-6">
  //             {' '} */}
  //             {/* Added margin for spacing */}
  //             {/* <ForecastHours
  //               selectedHour={selectedSpecialForecastHour}
  //               onSelect={(hour) =>
  //                 dispatch(setSelectedSpecialForecastHour(hour))
  //               }
  //               forecastHours={specialForecastHours}
  //             />
  //           </div>
  //         )} */}
  // {selectedProductId === PRODUCT_IDS.OCEAN_METEOGRAM ? (
  //                       // ✅ Use Redux state (cityNames, selectedCity) to populate the dropdown
  //                     <div className="mt-4">
  //       <label className="block text-sm font-medium text-gray-700 mb-2">
  //           Select City
  //       </label>
  //       {cityNames && cityNames.length > 0 && (
  //           <select
  //               value={selectedCity}
  //               onChange={(e) => dispatch(setSelectedCity(e.target.value))}
  //               className="block w-full rounded-md border border-gray-300 py-2 pl-3 pr-10 text-base focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
  //           >
  //               {/* ✅ Map over the cityNames array directly */}
  //               {cityNames.map((cityName, idx) => (
  //                   <option key={idx} value={cityName}>
  //                       {cityName}
  //                   </option>
  //               ))}
  //           </select>
  //       )}
  //   </div>
  //                   ) : (
  //                       // Default case → keep ForecastHours
  //                       specialForecastHours &&
  //                       specialForecastHours.length > 0 && (
  //                           <div className="mt-4 sm:mt-6">
  //                               <ForecastHours
  //                                   selectedHour={selectedSpecialForecastHour}
  //                                   onSelect={(hour) =>
  //                                       dispatch(setSelectedSpecialForecastHour(hour))
  //                                   }
  //                                   forecastHours={specialForecastHours}
  //                               />
  //                           </div>
  //                       )
  //                   )}

  //         {/* Pagination Controls: Placed within the sidebar */}
  //         {!loading && totalSpecialProductsPages > 1 && (
  //           <div className="mt-auto border-t border-slate-200 pt-4 sm:pt-6">
  //             {' '}
  //             {/* mt-auto pushes to bottom if space allows, responsive padding */}
  //             <Pagination
  //               page={specialProductsPage}
  //               totalPages={totalSpecialProductsPages}
  //               onPageChange={(newPage) =>
  //                 dispatch(setSpecialProductsPage(newPage))
  //               }
  //               showHpa={true} // Assuming this is intended
  //               showTimeLine={true} // Assuming this is intended
  //             />
  //           </div>
  //         )}
  //         {/* If there's no pagination, you might want a simple footer or just let content fill */}
  //         {(loading || totalSpecialProductsPages <= 1) && (
  //           <div className="mt-auto pt-4 text-center sm:pt-6">
  //             <hr className="border-slate-300" />
  //           </div>
  //         )}
  //       </div>

  //       {/* Main Content Area (Loading, No Products, or Product Grid) */}
  //       {/* - Takes remaining space (flex-1) and handles its own scrolling (overflow-y-auto) */}
  //       <div className="flex-1 overflow-y-auto">
  //         {/* Loading State */}
  //         {loading && (
  //           <div className="flex h-full items-center justify-center py-10">
  //             {' '}
  //             {/* h-full to use available space */}
  //             <Spinner size="12" />
  //           </div>
  //         )}

  //         {/* No Products Available Message */}
  //         {!loading && products.length === 0 && (
  //           <div className="flex h-full flex-col items-center justify-center p-4 py-10 text-center">
  //             {' '}
  //             {/* h-full, flex-col for text centering */}
  //             <p className="text-base italic text-slate-500 sm:text-lg">
  //               No products found. Please check the selection or try again
  //               later.
  //             </p>
  //           </div>
  //         )}

  //         {/* Product Display Grid */}
  //         {/* - Responsive columns, padding, and gap are preserved and enhanced. */}
  //         {!loading && products.length > 0 && (
  //           <div
  //             className={`grid gap-4 p-2 sm:gap-6 sm:p-4 ${
  //               // Responsive padding and gap
  //               products.length === 1
  //                 ? 'grid-cols-1 place-items-center'
  //                 : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  //             }`}
  //           >
  //             {products.map((imageUrl, index) => (
  //               <ProductCard
  //                 key={index}
  //                 imageUrl={imageUrl}
  //                 onClick={() => setPreviewProduct(imageUrl)}
  //                 Class={`${
  //                   products.length === 1
  //                     ? 'w-full max-w-lg sm:max-w-xl md:max-w-2xl' // Responsive max-width for single item
  //                     : 'w-full'
  //                 } rounded-xl overflow-hidden shadow-md hover:shadow-lg transition duration-300 bg-white border`}
  //               />
  //             ))}
  //           </div>
  //         )}
  //       </div>
  //     </div>

  //     {/* Image Preview Modal */}
  //     {previewProduct && (
  //       <ProductImageModal
  //         imageUrl={previewProduct}
  //         onClose={() => setPreviewProduct(null)}
  //       />
  //     )}
  //   </div>
  // );
  // --- JSX from your new layout ---
  return (
    <div className="flex max-h-screen flex-col bg-slate-100">
      <div className="flex flex-1 flex-col gap-4 overflow-hidden p-2 sm:gap-6 sm:p-4 md:flex-row-reverse md:p-6">
        <div className="flex max-h-[45vh] w-full shrink-0 flex-col overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:max-h-full sm:w-auto sm:max-w-xs sm:p-6 md:max-w-sm lg:max-w-md">
          {/* UTC Change Component */}
          <div className="flex items-center">
            <ChangeUTC
              selectedUTC={selectedSpecialProductsUTC}
              setSelectedUTC={(utc) =>
                dispatch(setSelectedSpecialProductsUTC(utc))
              }
            />
          </div>
          {selectedProductId === PRODUCT_IDS.OCEAN_METEOGRAM ? (
            <>
              <div className="mt-4">
                <label className="text-gray-700 mb-2 block text-sm font-medium">
                  Select City
                </label>
                {cityNames && cityNames.length > 0 && (
                  <select
                    value={selectedCity}
                    onChange={(e) => dispatch(setSelectedCity(e.target.value))}
                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 block w-full rounded-md border py-2 pl-3 pr-10 text-base focus:outline-none sm:text-sm"
                  >
                    {cityNames.map((cityName, idx) => (
                      <option key={idx} value={cityName}>
                        {cityName}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div className="mt-auto pt-4 text-center sm:pt-6">
                <hr className="border-slate-300" />
              </div>
            </>
          ) : (
            <>
              {specialForecastHours && specialForecastHours.length > 0 && (
                <div className="mt-4 sm:mt-6">
                  <ForecastHours
                    selectedHour={selectedSpecialForecastHour}
                    onSelect={(hour) =>
                      dispatch(setSelectedSpecialForecastHour(hour))
                    }
                    forecastHours={specialForecastHours}
                  />
                </div>
              )}
              {!loading && totalSpecialProductsPages > 1 && (
                <div className="mt-auto border-t border-slate-200 pt-4 sm:pt-6">
                  <Pagination
                    page={specialProductsPage}
                    totalPages={totalSpecialProductsPages}
                    onPageChange={(newPage) =>
                      dispatch(setSpecialProductsPage(newPage))
                    }
                    showHpa={true}
                    showTimeLine={true}
                  />
                </div>
              )}
              {(loading || totalSpecialProductsPages <= 1) && (
                <div className="mt-auto pt-4 text-center sm:pt-6">
                  <hr className="border-slate-300" />
                </div>
              )}
            </>
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="flex h-full items-center justify-center py-10">
              <Spinner size="12" />
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center p-4 py-10 text-center">
              <p className="text-base italic text-slate-500 sm:text-lg">
                No products found. Please check the selection or try again
                later.
              </p>
            </div>
          )}

          {!loading && products.length > 0 && (
            <>
              {selectedProductId === PRODUCT_IDS.OCEAN_METEOGRAM ? (
                products
                  .filter((item) => item.city === selectedCity)
                  .map((item, index) => (
                    <div key={index} className="flex justify-center p-4">
                      <ProductCard
                        imageUrl={item.url}
                        onClick={() => setPreviewProduct(item.url)}
                        className="w-full max-w-4xl overflow-hidden rounded-xl border bg-white shadow-md transition duration-300 hover:shadow-lg"
                      />
                    </div>
                  ))
              ) : (
                <div
                  className={`grid gap-4 p-2 sm:gap-6 sm:p-4 ${
                    products.length === 1
                      ? 'grid-cols-1 place-items-center'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  }`}
                >
                  {products.map((item, index) => (
                    <ProductCard
                      key={index}
                      imageUrl={item.url}
                      onClick={() => setPreviewProduct(item.url)}
                      className="w-full overflow-hidden rounded-xl border bg-white shadow-md transition duration-300 hover:shadow-lg"
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {/* Image Preview Modal */}
      {previewProduct && (
        <ProductImageModal
          imageUrl={previewProduct}
          onClose={() => setPreviewProduct(null)}
        />
      )}
    </div>
  );
};

export default SpecialModelProducts;
