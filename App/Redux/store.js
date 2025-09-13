import { createStore, combineReducers, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import { persistStore, persistReducer } from 'redux-persist';

import registrationReducer from './Registration/RegistrationReducer';
import { thunk } from 'redux-thunk';
import AsyncStorage from '@react-native-async-storage/async-storage';
import socialReducer from './Social/SocialReducer';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['registration'],
};

const rootReducer = combineReducers({
  registration: registrationReducer,
  social: socialReducer,
});
const middlewares = [thunk];

const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = createStore(
  persistedReducer,
  composeWithDevTools(applyMiddleware(...middlewares)),
);
export const persistor = persistStore(store);
