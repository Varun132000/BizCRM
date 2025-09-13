import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { verifyLogin } from '../../../Redux/Registration/RegistrationAction';


const Login = () => {
  const navigation = useNavigation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const loginData = useSelector((state) => state.registration.login);
  // useEffect(() => {
  //   if (loginData.data?.accessToken) {
  //     navigation.push('DashboardScreen');
  //   }
  // }, [loginData, navigation]);
  const handleLogin = () => {
    let newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!password.trim()) newErrors.password = 'Password is required';
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const formData = {
        username: username,   
        password: password,   
      };
      dispatch(
        verifyLogin(formData, (success, data) => {
          console.log('Login Response:', success, data);
          if (success) {
            navigation.navigate('DashboardScreen');
          } else {
            Alert.alert('Login Failed', data?.message || 'Invalid username or password');
          }
        })
      );
    }
  };

  const handleUsernameChange = (text) => {
    setUsername(text);
    if (errors.username && text.trim()) {
      setErrors((prev) => ({ ...prev, username: null }));
    }
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (errors.password && text.trim()) {
      setErrors((prev) => ({ ...prev, password: null }));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={require('../../../Assests/Images/deep_Logo.jpeg')} style={styles.image} />

        <Text style={styles.title}>Biz Flow Login</Text>
        <Text style={styles.subtitle}>Enter your credentials to access your account</Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          value={username}
          onChangeText={handleUsernameChange}
          placeholder="Enter your username"
          style={styles.input}
          placeholderTextColor="#888"
        />
        {errors.username ? <Text style={styles.error}>{errors.username}</Text> : null}

        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={handlePasswordChange}
          placeholder="Enter your password"
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#888"
        />
        {errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Image source={require('../../../Assests/Images/login_icon1.png')} style={styles.icon} />
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  card: {
    width: '85%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  image: { width: '100%', height: 80, resizeMode: 'contain', marginBottom: 15 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', color: '#007AFF', marginBottom: 5 },
  subtitle: { fontSize: 14, textAlign: 'center', color: '#666', fontWeight: '400', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '500', color: '#333', marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 8,
    padding: 12, marginBottom: 8, fontSize: 16, backgroundColor: '#f9f9f9',
  },
  error: { color: 'red', fontSize: 12, marginBottom: 10 },
  button: {
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  icon: { width: 40, height: 40, marginRight: 8,tintColor: '#fff' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
