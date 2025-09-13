import * as ActionType from './SocialType';

const initialState = {
  dashboardData:[],
};
const socialReducer = (state = initialState, action) => {
  switch (action.type) {
    case ActionType.DASHBOARD_LIST:
      return {
        ...state,
        dashboardData: action.payload,
      };
    default:
      return state;
  }
};
export default socialReducer;