const BASE_URL_V2 = process.env.REACT_APP_BASE_URL_V2;

export const weatherDashboardEndpoints = {
  GET_ALL_WEATHER_DASHBOARD_PRODUCTS: BASE_URL_V2 + `/products/getAllProducts`,
  GET_WEATHER_DASHBOARD_PRODUCT_BY_ID: BASE_URL_V2 + `/products/getProduct`,
  GET_WEATHER_DASHBOARD_PRODUCT_SUGGESTIONS:
    BASE_URL_V2 + `/products/getProductsSuggestions`,
  GET_WEATHER_DASHBOARD_POPULAR_PRODUCT:
    BASE_URL_V2 + `/products/getPopularProducts`,
};
