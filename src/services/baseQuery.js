import axiosInstance from "../utils/httpRequest";
export const axiosBaseQuery =
  ({ baseUrl } = { baseUrl: "" }) =>
  async ({ url, method, params, data }) => {
    try {
      const fullUrl = baseUrl + url;
      console.log("REQUEST:", { fullUrl, method, params, data });

      const result = await axiosInstance({
        url: fullUrl,
        method,
        params,
        data,
      });
;

      return { data: result.data };
    } catch (axiosError) {
      console.error("BASE QUERY ERROR:", {
        message: axiosError.message,
        status: axiosError.response?.status,
        data: axiosError.response?.data,
      });

      return {
        error: {
          status: axiosError.response?.status,
          data: axiosError.response?.data || axiosError.message,
        },
      };
    }
  };