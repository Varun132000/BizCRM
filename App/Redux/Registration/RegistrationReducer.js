import * as ActionType from './RegistrationType';
import { VERIFY_LOGIN } from './RegistrationType';

const initialState = {
  registration: null,
  login: null,
};
const registrationReducer = (state = initialState, action) => {
  switch (action.type) {
    case VERIFY_LOGIN:
      return {
        ...state,
        login: action.payload,
      };
    default:
      return state;
  }
};
export default registrationReducer;