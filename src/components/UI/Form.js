import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import Icons from "./Icons.js";
import { Button, ButtonTray } from "./Button.js";
import react from "react";

const Form = ({ children, onSubmit, onCancel, submitLabel, submitIcon }) => {
  // Inititalisation
  // State
  //Handlers
  //View
  return (
    <KeyboardAvoidingView style={styles.formContainer}>
      <ScrollView contentContainerStyle={styles.formItems}>
        {children}
      </ScrollView>

      <ButtonTray>
        <Button label={submitLabel} icon={submitIcon} onClick={onSubmit} />
        <Button label="Cancel" icon={<Icons.Close />} onClick={onCancel} />
      </ButtonTray>
    </KeyboardAvoidingView>
  );
};
const InputText = ({ label, value, onChange }) => {
  // Inititalisation
  // State
  //Handlers
  //View

  return (
    <View style={styles.item}>
      <Text style={styles.itemLabel}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        style={styles.itemTextInput}
      />
    </View>
  );
};
const InputSelect = ({ label, prompt, options, value, onChange }) => {
  // Inititalisation
  // State
  //Handlers
  //View
  return (
    <View style={styles.item}>
      <Text style={styles.itemLabel}>{label}</Text>
      <Picker
        mode="dropdown"
        selectedValue={value}
        onValueChange={onChange}
        style={styles.itemPickerStyle}
      >
        <Picker.Item
          value={null}
          label={prompt}
          style={styles.itemPickerPromptStyle}
        />
        {options.map((option, index) => (
          <Picker.Item key={index} value={option.value} label={option.label} />
        ))}
      </Picker>
    </View>
  );
};

//Compose Componets

Form.InputText = InputText;

Form.InputSelect = InputSelect;

//Styles

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
    gap: 10,
  },

  formItems: {
    color: "grey",

    fontSize: 16,

    marginBottom: 5,
  },

  itemLabel: {
    color: "grey",

    fontSize: 16,

    marginBottom: 5,
  },

  itemTextInput: {
    height: 50,

    paddingLeft: 10,

    fontSize: 16,

    backgroundColor: "white",

    borderRadius: 7,

    borderWidth: 1,

    borderColor: "lightgray",
  },

  itemPickerStyle: {
    height: 150,

    backgroundColor: "whitesmoke",

    marginBottom: 20,
  },

  itemPickerPromptStyle: {
    color: "gray",
  },
});

export default Form;
