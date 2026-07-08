import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from "react-native";
import Screen from "../../../screens/Screen";
import Headers from "../../../shared/components/Headers";
import { AntDesign } from "@expo/vector-icons";
import { Octicons } from "@expo/vector-icons";
import Details from "../../../screens/Details";
import MoreDetails from "../../../screens/MoreDetails";
import { useUser } from "../../../context/userContext";
import FundAccount from "../../Fund/FundAccount";
import colors from "../../../constants/colors";
// import { formatMoney } from "../../../shared";
import { Props } from "../types";
import useRefreshing from "../hooks/useRefreshing";
import CustomActionSheet from "@/app/shared/components/Shared/CustomActionSheet";
import { ActionSheetRef } from "react-native-actions-sheet";
import { formatMoney } from "../utils";
// import { usehandleRefresh } from "../helper/DashBoardHelper";

const Dashboard: React.FC<Props> = () => {
  const { onRefresh, refreshing } = useRefreshing();
  const { user } = useUser();
  const sheetRef = useRef<ActionSheetRef>(null);

  const [showBalance, setShowBalance] = useState(true);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [sheetContent, setSheetContent] = useState({
    title: "",
    message: "",
  });

  const handledetails = () => {
    setShowBalance((prev) => !prev);
  };

  const handleFund = () => {
    setShowModal(true);
  };

  const refreshingData = async () => {
    if (!user) return;

    try {
      await onRefresh(user.phone);
    } catch (error) {
      setSheetContent({
        title: "Error",
        message: "Cannot display currunt balance now",
      });
    }
  };

  useEffect(() => {
    if (sheetContent.title || sheetContent.message) {
      sheetRef.current?.show();
    }
  }, [sheetContent]);

  return (
    <Screen>
      {showModal && (
        <FundAccount
          showModal={showModal}
          setShowModal={setShowModal}
          showSheet={(content) => {
            setSheetContent(content);
          }}
        />
      )}
      <Headers />
      <View className="bg-primaryColor h-38 mt-4 rounded-md flex flex-row justify-between shadow-2xl p-4">
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refreshingData}
              colors={["green"]}
              progressBackgroundColor="#ffffff"
            />
          }
          contentContainerStyle={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 8,
          }}
        >
          <View className="flex flex-col  text-white">
            <View className="flex flex-row py-2">
              <Octicons name="shield-check" size={20} color="white" />
              <Text className="text-white text-[13px] pl-2 pr-1">
                Available balance
              </Text>

              <TouchableOpacity onPress={handledetails} className="pl-1">
                {showBalance ? (
                  <Octicons name="eye" size={18} color="white" />
                ) : (
                  <Octicons name="eye-closed" size={18} color="white" />
                )}
              </TouchableOpacity>
            </View>

            <Text className="text-2xl text-white font-bold">
              {!showBalance ? "****" : `₦${formatMoney(user?.balance ?? 0)}`}
            </Text>
          </View>
          <View className="flex flex-col justify-around">
            <Text className="text-white text-[13px] py-2">
              Transaction History {">"}
            </Text>
            <TouchableOpacity
              className="p-2 rounded-2xl align-center text-center  bg-white text-primaryColor flex flex-row"
              onPress={handleFund}
            >
              <AntDesign name="plus" size={20} color={colors.primaryColor} />
              <Text className="pl-1 font-bold text-secondaryColor">
                Fund account
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
      <Details />
      <MoreDetails />
      <CustomActionSheet
        ref={sheetRef}
        title={sheetContent.title}
        message={sheetContent.message}
      />
    </Screen>
  );
};

export default Dashboard;
