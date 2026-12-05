import { StyleSheet, Text, View } from "react-native";
import Screen from "../layout/screen";
import ModuleView from "../entity/modules/ModuleView";

const ModuleViewScreen = ({ navigation, route }) => {
  //Initialisation

  const { module, onDelete, onModify } = route.params;

  //State

  //Handlers

  const gotoModifyScreen = () =>
    navigation.replace("ModuleModifyScreen", { module, onModify });

  //View

  return (
    <Screen>
      <ModuleView
        module={module}
        onDelete={() => onDelete(module)}
        onModify={gotoModifyScreen}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({});

export default ModuleViewScreen;
