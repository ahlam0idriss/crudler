import { StyleSheet, Text } from "react-native";
import Screen from "../layout/screen.js";
import ModuleForm from "../entity/modules/ModuleForm.js";

const ModuleModifyScreen = ({ navigation, route }) => {
  //Initialisation

  const { module, onModify } = route.params;

  //State

  //Handlers

  const handeleCancel = () => navigation.goBack;

  //View

  return (
    <Screen>
      <ModuleForm
        originalModule={module}
        onSubmit={onModify}
        onCancel={handeleCancel}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default ModuleModifyScreen;
