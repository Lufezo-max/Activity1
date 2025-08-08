import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image } from 'react-native';
import { useState } from 'react';
export default function App() {
const [Name, setName] = useState("");
const [Surname, setSurname] = useState("");


console.log("App starting up now.")

  return (
    <View >
      <View style={styles.MainPicture}> 
        <Image style={styles.ImageSize}
      source={require('./img/welcom_to_react.png')}/>
      </View>
      <Text style= {styles.welcomeText}>Welcome to your React App! </Text>
      

      <Text style={styles.HeadingText}> Enter Name remove: </Text>
      <View style={styles.InputFlex}>
      <TextInput style={styles.InputBoxs} 
      placeholder="First Name"
      onChangeText={newText => setName(newText) }
      />
      </View>
      <Text style={ styles.HeadingText }>Enter Surname: </Text>
      <TextInput style={styles.InputBoxs}
      placeholder= "Surname"
      onChangeText={newText => setName(newText)}
      />
      <Button title = "Add User" onPress={() => {console.log("The user name is: " + Name )}}/>
    </View>
  );
}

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

  },
  InputBoxs:{

  },

  InputFlex:{
    flexDirection:'row',
    margin: 30,
    justifyContent:'space-evenly'
  }

});
