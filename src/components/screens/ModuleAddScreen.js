import { StyleSheet} from 'react-native'; 

import Screen from '../layout/screen.js'; 

import ModuleForm from '../entity/modules/ModuleForm.js'; 

 

const ModuleAddScreen = ({navigation,route}) => { 

//Initialisation  

const {onAdd} = route.params; 

 

//State  

//Handlers  

 

const handleCancel = navigation.goBack; 

//View  

return ( 

<Screen> 

<ModuleForm onSubmit={onAdd} onCancle={handleCancel}/>  

</Screen> 

); 

}; 

 

const styles = StyleSheet.create({}); 

 

 

export default ModuleAddScreen; 