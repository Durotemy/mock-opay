import React, { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Switch,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ActionSheetRef } from "react-native-actions-sheet";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import Screen from "../Screen";
import routes from "@/app/navigation/routes";
import CustomActionSheet from "@/app/shared/components/Shared/CustomActionSheet";
import {
  getBiometricsEnabled,
  setBiometricsEnabled,
} from "@/app/utility/cache";

const Details = ({ A, B }: any) => {
  return (
    <View className="flex justify-between" style={styles.details}>
      <Text className="text-[#8492a6] text-[14px]">{A}</Text>
      <Text className="text-[14px]">{B}</Text>
    </View>
  );
};

const Profile = () => {
  const windowWidth = Dimensions.get("window").width;
  const tenPercentOfScreenWidth = windowWidth * 0.9;

  const navigation = useNavigation();
  const sheetRef = useRef<ActionSheetRef>(null);
  const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);

  useEffect(() => {
    const restoreBiometricPreference = async () => {
      const enabled = await getBiometricsEnabled();
      setIsBiometricEnabled(enabled);
    };

    restoreBiometricPreference();
  }, []);

  const handleNavigator = () => {
    // @ts-ignore
    navigation.navigate(routes.ProfilePhoto);
  };

  const handleBiometricToggle = (value: boolean) => {
    if (value) {
      sheetRef.current?.show();
      return;
    }

    setBiometricsEnabled(false);
    setIsBiometricEnabled(false);
  };

  const handleAcceptBiometrics = async () => {
    await setBiometricsEnabled(true);
    setIsBiometricEnabled(true);
    sheetRef.current?.hide();
  };

  const handleRejectBiometrics = async () => {
    await setBiometricsEnabled(false);
    setIsBiometricEnabled(false);
    sheetRef.current?.hide();
  };

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          className="mx-auto   px-4"
          style={[styles.container, { width: tenPercentOfScreenWidth }]}
        >
          <TouchableOpacity
            className="p-2"
            style={styles.cameraContainer}
            onPress={handleNavigator}
          >
            <MaterialCommunityIcons
              name="camera-enhance-outline"
              size={40}
              color="white"
              style={styles.camera}
            />
          </TouchableOpacity>
          <Text className="text-center  mb-8 uppercase text-[16px]">
            Emmanuel
          </Text>
          <View className=" mt-4 mb-5">
            <Details A={"Full Name"} B={"EMMANUEL SEUN DUROTIMI"} />
          </View>
          <View className=" mt-4 mb-5">
            <Details A={"Mobile Number"} B={"+2349033776421"} />
          </View>
          <View className=" mt-4 mb-5">
            <Details A={"Nick Name"} B={"durotemy"} />
          </View>
          <View className=" mt-4 mb-5">
            <Details A={"Gender"} B={"Male"} />
          </View>
          <View className=" mt-4 mb-5">
            <Details A={"Email"} B={"durotemy@gmail.com"} />
          </View>
          <View className=" mt-4 mb-5">
            <Details A={"Address"} B={"Okhun road opp 7up company"} />
          </View>
        </View>

        <View
          className="mx-auto w-11/12 mt-4 p-2 mb-2"
          style={[styles.container, { width: tenPercentOfScreenWidth }]}
        >
          <View className="  mb-5">
            <Details A={"Opay Account Number"} B={"09033776421"} />
          </View>

          <View className=" mt-4 mb-5">
            <Details A={"Address"} B={"Okhun road opp 7up company"} />
          </View>
          <View className=" mt-4 mb-5">
            <Details A={"BVN"} B={"2222222222287"} />
          </View>
        </View>

        <View
          className="mx-auto w-11/12 mt-4 p-2 mb-2"
          style={[styles.container, { width: tenPercentOfScreenWidth }]}
        >
          <View style={styles.biometricRow}>
            <View style={styles.biometricTextContainer}>
              <Text className="text-[#8492a6] text-[14px]">
                Biometric Login
              </Text>
              <Text className="text-[12px] text-[#6b7280] mt-1">
                Use Face ID or fingerprint
              </Text>
            </View>

            <Switch
              value={isBiometricEnabled}
              onValueChange={handleBiometricToggle}
              trackColor={{ false: "#D1D5DB", true: "#00B876" }}
              thumbColor={"#FFFFFF"}
            />
          </View>
        </View>
      </ScrollView>

      <CustomActionSheet
        ref={sheetRef}
        title="Enable Biometrics?"
        message="Would you like to allow biometric login for your account?"
      >
        <View style={styles.sheetActions}>
          <TouchableOpacity
            style={[styles.sheetButton, styles.acceptButton]}
            onPress={handleAcceptBiometrics}
          >
            <Text style={styles.acceptButtonText}>Accept</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.sheetButton, styles.rejectButton]}
            onPress={handleRejectBiometrics}
          >
            <Text style={styles.rejectButtonText}>Reject</Text>
          </TouchableOpacity>
        </View>
      </CustomActionSheet>
    </Screen>
  );
};

export default Profile;

const styles = StyleSheet.create({
  details: {
    display: "flex",
    flexDirection: "row",
  },
  camera: {
    padding: 20,
  },
  cameraContainer: {
    elevation: 1,
    borderRadius: 50,
    padding: 19,
    // height: 60,
    // width: 60,
    backgroundColor: "#00B876",
    alignSelf: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    elevation: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
  },
  biometricRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  biometricTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  sheetActions: {
    display: "flex",
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  sheetButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  acceptButton: {
    backgroundColor: "#00B876",
  },
  rejectButton: {
    backgroundColor: "#F3F4F6",
  },
  acceptButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  rejectButtonText: {
    color: "#111827",
    fontWeight: "700",
  },
});
