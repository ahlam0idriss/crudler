import { LogBox } from 'react-native'; 

 

const ignoreWarnings = () => { 

LogBox.ignoreLogs(['Non-serializable values were found in the navigation state']); 

}; 

 

export default ignoreWarnings; 

 