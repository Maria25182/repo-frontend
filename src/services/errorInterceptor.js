import axios from 'axios';
import { toast } from 'react-toastify';

const errorInterceptor = () => {
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const defaultErrorMessage = 'An unexpected network error occurred';
      
      if (!error.response) {
        // Network error or no response
        toast.error('No internet connection. Please check your network.', {
          position: 'top-right',
          autoClose: 3000,
        });
        return Promise.reject(error);
      }

      const { status, data } = error.response;
      let errorMessage = data?.message || defaultErrorMessage;

      switch (status) {
        case 400:
          errorMessage = 'Bad Request: ' + errorMessage;
          break;
        case 401:
          errorMessage = 'Unauthorized: Please log in again';
          break;
        case 403:
          errorMessage = 'Forbidden: You do not have permission';
          break;
        case 404:
          errorMessage = 'Not Found: The requested resource does not exist';
          break;
        case 500:
          errorMessage = 'Server Error: Internal server problem';
          break;
        case 503:
          errorMessage = 'Service Unavailable: Server is temporarily overloaded';
          break;
        default:
          break;
      }

      toast.error(errorMessage, {
        position: 'top-right',
        autoClose: 3000,
      });

      return Promise.reject(error);
    }
  );
};

export default errorInterceptor;