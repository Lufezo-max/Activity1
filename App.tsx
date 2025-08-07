import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image } from 'react-native';

export default function App() {
  return (
    <View >
      <View> 
        <Image source={require('.\img\welcom_to_react.png')}></Image>
      </View>
      <Text style= {styles.welcomeText}>Welcome to your React App </Text>
      <Text> Enter Name: </Text>
      <TextInput placeholder="First Name"/>
      <Text>Enter Surname</Text>
      <TextInput placeholder="Surname"/>
      <Button title = "Add User"/>
    </View>
  );
}

const styles = StyleSheet.create({
  welcomeText: {
    paddingTop: 40,
    color: '#eab676',
    fontWeight: 'bold',
    fontSize: 28,
    textAlign: 'center',
  }
});
