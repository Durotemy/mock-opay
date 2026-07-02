import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import AppForm from "../../shared/components/forms/Forms";
import SubmitButton from "../../shared/components/forms/SubmitButton";
import FormField from "../../shared/components/forms/FormField";
import { useUser } from "../../context/userContext";
import AppKeyboardAvoidingView from "../../shared/components/KeyboardAvoidScrolling";
import { fundAccountProps, Props } from "./types";
import useFundUser from "./hooks";
import { validationSchema } from "./utils";
import ActivityIndicator from "@/app/shared/components/ActivityIndicator";

const FundAccount: React.FC<Props> = ({ setShowModal, showSheet }) => {
  const { user, authenticateWithBiometrics } = useUser();
  const { mutate, isPending } = useFundUser();

  const handleSubmit = async (values: fundAccountProps) => {
    const result = await authenticateWithBiometrics();

    if (!result.success) {
      Alert.alert("Authentication Failed", "Unable to verify your identity.");
      return;
    }

    mutate(values, {
      onSuccess: (data) => {
        setShowModal(false);
        showSheet({
          title: "Success",
          message: data?.message ?? "Account funded successfully",
        });
      },
      onError: (data) => {
        setShowModal(false);
        showSheet({
          title: "Failure",
          message: data?.message ?? "Account failed to fund",
        });
      },
    });
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <View>
      <Modal animationType="slide" transparent={true} visible={true}>
        <ActivityIndicator visible={isPending} />

        <View style={styles.bottomSheetContainer}>
          <View style={styles.bottomSheet} className="rounded-lg">
            <AppKeyboardAvoidingView>
              <Text className="text-center py-2 text-[18px] text-primaryColor font-bold">
                Fund your account
              </Text>
              <TouchableOpacity
                className="absolute right-0"
                onPress={closeModal}
              >
                <Text className=" px-2 py-2 text-[20px] font-bold text-primaryColor">
                  X
                </Text>
              </TouchableOpacity>
              <View className="w-10/12 flex mx-auto">
                <AppForm
                  initialValues={{
                    amount: "",
                    phone: user?.phone,
                    account: user?.phone,
                  }}
                  onSubmit={(values: any) => handleSubmit(values)}
                  validationSchema={validationSchema}
                >
                  <FormField
                    name={"phone"}
                    placeholder={""}
                    icon={"account"}
                    editable={false}
                  />
                  <FormField
                    name={"amount"}
                    placeholder={"Enter amount"}
                    icon={"cash"}
                  />
                  <SubmitButton text="Fund Account" />
                </AppForm>
              </View>
            </AppKeyboardAvoidingView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FundAccount;

const styles = StyleSheet.create({
  bottomSheetContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    width: "100%",
    // position: "relative"
  },
  bottomSheet: {
    height: "45%",
    elevation: 5,
    backgroundColor: "white",
    marginLeft: "auto",
    marginRight: "auto",
    width: "95%",
    // paddingVertical:10,
  },
});
