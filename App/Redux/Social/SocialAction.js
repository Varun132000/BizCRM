import * as ActionType from './SocialType';
import axios from '../../ApiClient/AxiosInstance';
import { getDashboardApi } from '../../ApiClient/ApiConstant';

export const fetchDashboardData = (callback) => {
    return function (dispatch) {
        axios.get(getDashboardApi)
            .then((response) => {
                const result = response.data;
                dispatch({
                    type: ActionType.DASHBOARD_LIST,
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
