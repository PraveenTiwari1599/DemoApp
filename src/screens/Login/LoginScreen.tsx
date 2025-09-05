import React, { useState, useEffect } from 'react';
import { View, Text,  TouchableOpacity } from 'react-native';
import InputField from '../../Components/InputField';
import Button from '../../Components/Button';
import KeyboardScrollView from '../../Components/KeyboardScrollView';
import { styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../redux/slices/auth/authService';
import { Validators } from '../../helpers/Validators';

const LoginScreen = () => {
  const dispatch: any = useDispatch();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { loader, data } = useSelector((state: any) => state.authReducer);


  const handleLogin = async () => {
    if (
      Validators.checkRequire('User name', username) &&
      Validators.checkPassword('Password', password)
    ) {
      const payload: any = {
        username: username,
        password: password,
      };
      dispatch(loginUser(payload));
    }
  };

  const handleForgotPassword = () => {
    console.log('Forgot password pressed');
  };

  return (
    <View style={styles.container}>
      <KeyboardScrollView>
        <View style={styles.contentContainer}>
          <View style={styles.headerSection}>
            <Text style={styles.welcomeText}>Welcome Back!</Text>
            <Text style={styles.subtitleText}>Please log in to continue</Text>
          </View>
          <InputField
            placeholder="Enter user name"
            value={username}
            onChangeText={setUsername}
            showClearButton={true}
            autoCapitalize="none"
            keyboardType="default"
            returnKeyType="next"
          />
          <InputField
            placeholder="Enter password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            showPasswordToggle={true}
            autoCapitalize="none"
            keyboardType="default"
            returnKeyType="done"
            onSubmitEditing={handleLogin}
          />
          <Button
            buttonText="Login"
            onPress={handleLogin}
            loading={loader}
            style={styles.loginButton}
            textStyle={styles.loginButtonText}
          />

          <TouchableOpacity
            style={styles.forgotPasswordContainer}
            onPress={handleForgotPassword}
            activeOpacity={0.7}
          >
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardScrollView>
    </View>
  );
};

export default LoginScreen;
