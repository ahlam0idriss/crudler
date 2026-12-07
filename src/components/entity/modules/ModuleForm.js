import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import useLoad from "../../API/useLoad.js";
import Icons from "../../UI/Icons.js";
import Form from "../../UI/Form.js";

const defaultModule = {
  ModuleID: null,
  ModuleCode: null,
  ModuleName: null,
  ModuleLevel: null,
  ModuleYearID: null,
  ModuleLeaderID: null,
  ModuleImageURL: null,
};

const ModuleForm = ({ originalModule, onSubmit, onCancel }) => {
  // Initialisation
  defaultModule.ModuleID = Math.floor(100000 + Math.random() * 900000);
  defaultModule.ModuleImageURL =
    "https://assets.codepen.io/2510825/courseImageMobileApplicationDevelopment.jpg";

  const yearsEndpoint = "https://softwarehub.uk/unibase/api/years";
  const staffEndpoint = "https://softwarehub.uk/unibase/api/users/staff";

  const levels = [
    { value: 3, label: "3 (Foundation)" },
    { value: 4, label: "4 (First year)" },
    { value: 5, label: "5 (Second year)" },
    { value: 6, label: "6 (Final year)" },
    { value: 7, label: "7 (Masters)" },
  ];

  // State
  const [module, setModule] = useState(originalModule || defaultModule);
  const [years, , isYearsLoading] = useLoad(yearsEndpoint);
  const [leaders, , isLeadersLoading] = useLoad(staffEndpoint);

  // Handlers
  const handleChange = (feild, value) =>
    setModule({ ...module, [feild]: value });
  const handleSubmit = () => onSubmit(module);

  // View
  const submitLabel = originalModule ? "Modify" : "Add";
  const submitIcon = originalModule ? <Icons.Edit /> : <Icons.Add />;

  const cohorts = years.map((year) => ({
    value: year.YearID,
    label: year.YearName,
  }));
  const staff = leaders.map((leader) => ({
    value: leader.UserID,
    label: `${leader.UserFirstname} ${leader.UserLastname}`,
  }));

  return (
    <Form
      onSubmit={handleSubmit}
      onCancel={onCancel}
      submitLabel={submitLabel}
      submitIcon={submitIcon}
    >
      <Form.InputText
        label="Module code"
        value={module.ModuleCode}
        onChange={(value) => handleChange("ModuleCode", value)}
      />

      <Form.InputText
        label="Module name "
        value={module.ModuleName}
        onChange={(value) => handleChange("ModuleName", value)}
      />

      <Form.InputSelect
        label="Module level "
        prompt="Select module level ..."
        options={levels}
        value={module.ModuleLevel}
        onChange={(value) => handleChange("ModuleLevel", value)}
      />

      <Form.InputSelect
        label="Module cohort "
        prompt="Select module cohort ..."
        options={cohorts}
        value={module.ModuleYearID}
        onChange={(value) => handleChange("ModuleYearID", value)}
        isYearsLoading={isYearsLoading}
      />

      <Form.InputSelect
        label="Module leader "
        prompt="Select module leader ..."
        options={staff}
        value={module.ModuleLeaderID}
        onChange={(value) => handleChange("ModuleLeaderID", value)}
        isYearsLoading={isLeadersLoading}
      />

      <Form.InputText
        label="Module image URL "
        value={module.ModuleImageURL}
        onChange={(value) => handleChange("ModuleImageURL", value)}
      />
    </Form>
  );
};

const styles = StyleSheet.create({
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
});

export default ModuleForm;
