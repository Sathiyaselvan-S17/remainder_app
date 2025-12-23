import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  SafeAreaView,
  Text,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1">
      <ImageBackground
        source={require("../../assets/images/home_bg.png")}
        resizeMode="cover"
        className="flex-1 items-center justify-center"
      >
        <View className="items-center justify-center">
          {/* Logo icon above text */}
          <View className="flex-row items-center">
            <Image
              source={require("../../assets/images/layer_home.png")}
              className="w-52 h-40 ml-1 -mt-5"
              style={{ tintColor: "#FFFFFF" }}
              resizeMode="contain"
            />
          </View>
          {/* Get Started button */}
          <Pressable
            onPress={() => router.push("/setremainder")}
            className="mt-6 bg-violet-600 px-6 py-3 rounded-full items-center"
            android_ripple={{ color: "rgba(255,255,255,0.08)" }}
          >
            <Text className="text-white text-lg font-semibold">
              Get Started
            </Text>
          </Pressable>
        </View>

        {/* Version text at bottom */}
        <View className="absolute bottom-10 left-0 right-0 items-center">
          <Text className="text-[#BFC8E8] text-xl">Version 001</Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
