import { ActivityIndicator,StyleSheet,Text,View} from 'react-native'; 
import useLoad from '../API/useLoad';
import Screen from '../layout/screen.js'; 
import Icons from '../UI/Icons.js'; 
import {Button, ButtonTray } from '../UI/Button.js'; 
import ModuleList from '../entity/modules/ModuleList.js'; 

const ModuleListScreen = ({navigation}) => { 
//Initialisation  


const modulesEndpoint ='https://api.unibase.kuapps.uk/api/modules'; 
//State  
const [modules, setModules, isLoading, loadModules] = useLoad(modulesEndpoint);

//Handlers  
const handleDelete = (module) => 
setModules(modules.filter((item) => item.ModuleID !== module.ModuleID)); 
const handleAdd =(module)=> setModules( [...modules,module]); 
const handelModify = (updatedModule) => setModules( 
modules.map((module) =>(module.ModuleID === updatedModule.ModuleID)? updatedModule: module) 

); 



const onDelete = (module) => { 

handleDelete(module); 

navigation.goBack(); 

}; 

 

const onAdd = (module) => { 

handleAdd(module); 

navigation.goBack(); 

}; 

 

const onModify = (module) => { 

handelModify(module); 

//navigation.navigate("ModuleListScreen"); 

//navigation.popToTop(); 

navigation.replace('ModuleViewScreen',{module, onDelete ,onModify }); 

}; 


const gotoViewScreen = (module) => navigation.navigate('ModuleViewScreen',{module, onDelete, onModify }); 
const gotoAddScreen = () => navigation.navigate('ModuleAddScreen',{onAdd}); 

//View  

return ( 

<Screen> 
<ButtonTray > 
<Button label="Add" icon={<Icons.Add/>} onclick={gotoAddScreen}/> 
</ButtonTray> 
{isLoading && <Text>Looading records ...</Text>} 
<ModuleList modules={modules} onSelect= {gotoViewScreen}/> 
</Screen> 

); 

}; 

const styles = StyleSheet.create({}); 

export default ModuleListScreen; 