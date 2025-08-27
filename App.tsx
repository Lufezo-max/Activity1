import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Button, Image, } from 'react-native';
import {useState} from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
export default function App() {
return(
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Mainscreen} />
      <Stack.Screen name="ViewDetails" component={ViewDietails} />
    </Stack.Navigator>
  </NavigationContainer>
);

};




export function Mainscreen({navigation}) {
  const [Name, setName] = useState('');
  const [Surname, setSurname] = useState('');

  console.log("App starting up")
  return (
    
    <View>

      <View style={styles.mainPicture}>
      <Image style={styles.ImageSize} source={require('./img/Welcome_to_React_Native.png')} />

      </View>
      
      <Text style={styles.welcomeText}>Welcome to your React App! </Text>

      <View style={styles.InputFlex}>
      <Text style={styles.HeadingText}>Enter Name: </Text>

      <TextInput style={styles.InputBoxs} 
                  placeholder="First Name"
                  onChangeText={newText => setName(newText)}
        />

      <Text style={styles.HeadingText}>Enter Surname: </Text>

      <TextInput style={styles.InputBoxs} 
                placeholder="Surname"
                onChangeText={newText => setSurname(newText)}
        />

      </View>

      <Button title="Add User"
      onPress={() => {
        navigation.navigate('ViewDetails', {
          NameSend : Name,
          SurnameSend : Surname});
        console.log("The user's name is: " + Name + " The user's surname is: " + Surname)
      }}/>
      

      
    </View>
    
  );
}

function ViewDietails({navigation, route}){
  const NameGet = route.params.NameSend;
  const SurnameGet = route.params.SurnameSend;

  return (
    <View style= {{ 
    flex: 1,
    alignItems:'center',
    justifyContent:'center', 
    backgroundColor:'blue'

      }}>
      <Text style={{ fontSize: 34, color:'white'}}> 
        Name: {NameGet} Surname: {SurnameGet}</Text>
    </View>
  )
}


const styles = StyleSheet.create({
  welcomeText: {
    paddingTop: 40,
    color: 'purple',
    fontWeight: 'bold',
    fontSize: 28,
    textAlign: 'center'
  },

    ImageSize: {
      width: 350,
      height: 350
    },

    mainPicture: {
      paddingTop:40,
      justifyContent: 'center',
      alignItems: 'center'
    },

      HeadingText: {
        fontSize: 20,
        fontWeight: 'black',
        paddingTop:40,
        justifyContent: 'center',
        alignItems: 'center'
    },

    InputBoxs: {
      fontSize: 20,
      paddingTop:40,
      justifyContent: 'center',
      alignItems: 'center'
    },

    InputFlex:{
      flexDirection:'row',
      marginTop: 30,
      justifyContent: 'space-evenly',
      paddingBottom: 30
    }


});