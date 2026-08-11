import { apiConnector } from '../apiConnector';
import { productionreportEndPoints } from '../apis';

export const fetchProductionReportYears = async () => {
  try {
    const response = await apiConnector(
      'GET',
      productionreportEndPoints.GET_ALL_YEARS
    );

    if (!response?.data) {
      throw new Error('No data received from server for years.');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching Production Report years:', error);
    return [];
  }
};

export const fetchProductionByYear = async (year) => {
  if (!year) {
    console.error('Year parameter is required for fetchProductionByYear.');
    return [];
  }

  try {
    const url = productionreportEndPoints.GET_PRODUCTION_BY_YEAR_PARAM.replace(
      ':year',
      year
    );
    const response = await apiConnector('GET', url);

    if (!response?.data) {
      throw new Error(`No data received from server for year ${year}.`);
    }

    return response.data;
  } catch (error) {
    console.error(`Error fetching Production for year ${year}:`, error);
    return [];
  }
};

export const fetchAllProductionReport = async (filterYear = null) => {
  let url = productionreportEndPoints.GET_ALL_PRODUCTION;
  if (filterYear) {
    url += `?year=${filterYear}`;
  }

  try {
    const response = await apiConnector('GET', url);
    if (!response?.data) {
      throw new Error('No data received from server for Production Report.');
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching all Production Report:', error);
    return [];
  }
};
