import { postLoginApi } from '../../ApiClient/ApiConstant';
import * as ActionType from './RegistrationType';
import axios from '../../ApiClient/AxiosInstance';

export const verifyLogin = (formData, callback) => {
  return function (dispatch) {

    axios.post(postLoginApi, formData, {
      headers: {
        'Content-Type': 'multipart/json',
      },
    })
      .then((response) => {
        const result = response.data;
        dispatch({
          type: ActionType.VERIFY_LOGIN,
          payload: result,
        });
        if (callback) callback(true, result);
      })
      .catch((error) => {
        console.log('data', error)
        if (callback) callback(false, error.response?.data);
      });
  };
};