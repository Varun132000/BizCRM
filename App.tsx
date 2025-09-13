import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import StackNavigator from './App/Navigator/StackNavigator'
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './App/Redux/store';

const App = () => {
  const InnerApp = () => {
    return(
       <NavigationContainer>
      <StackNavigator/>
    </NavigationContainer>
    )
  }
  return (
     <Provider store={store}>
      <PersistGate persistor={persistor}>
   <InnerApp/>
    </PersistGate>
    </Provider>
  );
}

export default App

const styles = StyleSheet.create({})