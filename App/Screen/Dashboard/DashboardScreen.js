import React, { useEffect, useState } from "react";
import { StyleSheet, View, ActivityIndicator, BackHandler, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { WebView } from "react-native-webview";
import { fetchDashboardData } from "../../Redux/Social/SocialAction";
import { getDashboardApi } from "../../ApiClient/ApiConstant";

const DashboardScreen = () => {
  const dispatch = useDispatch();

  const loginData = useSelector((state) => state.registration.login);
  const dashboardData = useSelector((state) => state.social.dashboardData);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loginData.data?.accessToken) {
      dispatch(
        fetchDashboardData((success, result) => {
          if (success) {
            console.log("Dashboard API Success:", result);
          } else {
            console.log("Dashboard API Failed:", result);
          }
          setLoading(false);
        })
      );
    }
  }, [dispatch, loginData]);
  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp()
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: getDashboardApi }}
        startInLoadingState={true}
        style={styles.webview}
      />
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
  loader: { flex: 1, justifyContent: "center", alignItems: "center" },
});
