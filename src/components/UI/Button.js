import { Pressable, StyleSheet,Text , View } from "react-native"; 

 

export const Button = ({label,icon, onclick, styleLabel, styleButton}) => { 

//Initialisation 

//State 

//Handelers 

//View 

return( 

<Pressable onPress={onclick} style={[styles.Button,styleButton]}> 

{icon ? icon :null} 

<Text style={[styles.label,styleLabel]}>{label} </Text> 

</Pressable> 

 

); 

}; 

export const ButtonTray= ({children}) => { 

//Initialisation 

//State 

//Handelers 

//View 

return( 

<View style={styles.buttonTray}> 

{children}  

</View> 

); 

}; 

 

const styles = StyleSheet.create({ 

buttonTray: { 

flexDirection: 'row', 

gap: 15, 

}, 

Button: { 

minHeight: 50, 

borderWidth: 1, 

borderRadius: 7, 

borderColor: 'grey', 

backgroundColor: 'white', 

alignItems: 'center', 

justifyContent: 'center', 

padding: 3, 

flex: 1, 

flexDirection: 'row', 

gap: 5, 

}, 

label: { 

fontSize: 16, 

}, 

}); 