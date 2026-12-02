import {useState} from 'react'; 

import {StyleSheet, Text,TextInput, View } from 'react-native'; 

import Icons from '../../UI/Icons.js'; 

import Form from '../../UI/Form.js'; 

 

const defaultModule ={ 

"ModuleID": null, 

"ModuleCode": null, 

"ModuleName": null, 

"ModuleLevel": null, 

"ModuleLeaderID": null, 

"ModuleLeaderName": null, 

"ModuleImageURL": null, 

}; 

 

const ModuleForm = ({originalModule, onSubmit, onCancel}) => { 

// Initialisation 

defaultModule.ModuleID = Math.floor(100000 + Math.random() * 900000); 

defaultModule.ModuleImageURL = 'https://assets.codepen.io/2510825/courseImageMobileApplicationDevelopment.jpg'; 

 

const levels = [ 

{ value: 3, label: '3 (Foundation)' }, 

{ value: 4, label: '4 (First year)' },  

{ value: 5, label: '5 (Second year)' }, 

{ value: 6, label: '6 (Final year)' }, 

{ value: 7, label: '7 (Masters)' }, 

]; 

// State 

const [module,setModule] = useState(originalModule || defaultModule); 

 

// Handlers 

const handleChange =(feild,value) => setModule({...module, [feild]: value }); 

const handelSubmit = () => onSubmit(module); 

 

 

// View 

const submitLabel = originalModule ? 'Modify' :'Add'; 

const submitIcon = originalModule ? <Icons.Edit /> :<Icons.Add />; 

return ( 

<Form 

onSubmit={handelSubmit} 

onCancel={onCancel} 

submitLabel={submitLabel} 

submitIcon={submitIcon} 

> 

 

<Form.InputText  

label= "Module code" 

value={module.ModuleCode} 

onChange={(value ) => handleChange('ModuleCode', value )} 

/> 

 

<Form.InputText  

label= "Module name " 

value={module.ModuleName} 

onChange={(value ) => handleChange('ModuleName', value )} 

/> 

<Form.InputSelect  

label= "Module level " 

prompt="Select module level ..." 

options={levels} 

value={module.ModuleLevel} 

onChange={(value ) => handleChange('ModuleLevel', value )} 

/> 

 

<Form.InputText  

label= "Module leader " 

value={module.ModuleLeaderName} 

onChange={(value ) => handleChange('ModuleLeaderName', value )} 

/> 

 

<Form.InputText  

label= "Module image URL " 

value={module.ModuleImageURL} 

onChange={(value ) => handleChange('ModuleImageURL', value )} 

/> 

</Form> 

 

); 

} 

const styles = StyleSheet.create({ 

itemLabel: { 

color: 'grey', 

fontSize: 16, 

marginBottom: 5, 

}, 

itemTextInput: { 

height: 50, 

paddingLeft: 10, 

fontSize: 16, 

backgroundColor: 'white', 

borderRadius: 7, 

borderWidth: 1, 

borderColor: 'lightgray', 

} 

}); 

 

export default ModuleForm; 