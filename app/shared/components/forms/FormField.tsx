import React from "react";
import { useFormikContext } from "formik";
import { Text, View } from "react-native";

import ErrorMessage from "./ErrorMessage";
import AppTextInput from "../TextInput";

interface FormFieldProps {
  name: string;
  width?: string;
  placeholder: string;
  icon: string;
  otherProps?: any;
  editable?: boolean;
}

const FormField = ({ name, width = "100%", ...otherProps }: FormFieldProps) => {
  const { setFieldTouched, setFieldValue, errors, touched, values } =
    useFormikContext();
  const typedValues = values as { [key: string]: string };

  return (
    <View className="flex flex-col mt-4 mb-4">
      <Text className="capitalize text-primaryColor">{name}</Text>
      <AppTextInput
        onBlur={() => setFieldTouched(name)}
        onChangeText={(text: string) => setFieldValue(name, text)}
        value={typedValues[name]}
        width={width}
        editable
        {...otherProps}
      />
      <ErrorMessage error={errors[name]} visible={touched[name]} />
    </View>
  );
};

export default FormField;
