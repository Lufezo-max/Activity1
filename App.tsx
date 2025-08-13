import { setStatusBarBackgroundColor, StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image } from 'react-native';
import { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack =createNativeStackNavigator();


export default function App() {
  return(
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Home" component={MainScreen}/>
      </Stack.Navigator>
      </NavigationContainer>
    );
};



function MainScreen() {
const [Name, setName] = useState('');
const [Surname, setSurname] = useState('');

console.log("App starting up")

return (
    <View >
      <View style={styles.MainPicture}> 
        <Image style={styles.ImageSize}
      source={require('./img/welcom_to_react.png')}/>
      </View>
      <Text style= {styles.welcomeText}>Welcome to your React App! </Text>
      

      <Text style={styles.HeadingText}> Enter your First Name :</Text>
      <View style={styles.InputFlex}>
      <TextInput style={styles.InputBoxs} 
      placeholder="First Name"
      onChangeText={newText => setName(newText)}
      />
      </View>
      <Text style={ styles.HeadingText }>Enter Surname:</Text>
      <TextInput style={styles.InputBoxs}
      placeholder= "Surname"
      onChangeText={newText => setSurname(newText)}
      />
      <Button title = "Add User"
       onPress={() => {
        console.log("Name: " + Name + "Surname" + Surname )
        }}/>
    </View>
  );
}

function ViewDietails(){
  return(
    <View style= {{flex:1, alignItems: 'center',justifyContent:'center'}}>
      <Text>Name: ### Surname: ###</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  welcomeText: {
    paddingTop: 40,
    color: '#eab676',
    fontWeight: 'bold',
    fontSize: 28,
    textAlign: 'center'
  },

  ImageSize: {

    width:350,
    height:350

  },
  MainPicture: {

    paddingTop: 40,
    justifyContent:'center',
    alignItems: 'center',
    

  },
  HeadingText:{
    fontSize:32

  },
  InputBoxs:{
    fontSize:32,
    backgroundColor:'blue',
    paddingHorizontal:20,
    width:150,

  },

  InputFlex:{
    flexDirection:'row',
    margin: 30,
    justifyContent:'space-evenly'
  },
  

});


