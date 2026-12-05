import { Pressable,Vibration} from "react-native";

const Selector = ({children,onPress,style,pressedStyle}) => {

//Initialisation
//State
//Handelers
const handlePress =() => {
  Vibration.vibrate(5);
  onPress();
};

//View
return (
 <Pressable onLongPress={handlePress} style={({pressed}) => [ style,pressed && pressedStyle]}>
     {children }
    </Pressable>
   );
};

export default Selector;
