import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const ViewRemainder = () => {
  const router = useRouter();

  const items = [
    {
      id: "1",
      pill: "Normal",
      daysLeft: "120",
      journeyDate: "25 Dec 2024",
      bookingDate: "25 Aug 2024",
      openAt: "08:00 AM",
      leftColor: "#3F3D89",
      rightColor: "#6C4BFA",
    },
    {
      id: "2",
      pill: "Tatkal",
      daysLeft: "01",
      journeyDate: "25 Dec 2024",
      bookingDate: "24 Dec 2024",
      openAt: "10:00 AM",
      leftColor: "#3F3D89",
      rightColor: "#6C4BFA",
    },
    {
      id: "3",
      pill: "Tirupati",
      daysLeft: "90",
      journeyDate: "25 Dec 2024",
      bookingDate: "25 Sep 2024",
      openAt: "10:00 AM",
      leftColor: "#7D3112",
      rightColor: "#E65100",
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#F5F6FB]">
      <View className="px-6 pt-4 pb-2">
        <TouchableOpacity onPress={() => router.back()} className="mb-4">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <View className="mb-6">
          <View className="flex-row items-center">
            <Text className="text-3xl font-bold text-black">Reminder</Text>
          </View>
          <View className="h-1 w-16 bg-blue-500 mt-1 rounded-full" />
          <Text className="text-gray-500 text-lg mt-2">
            Upcoming Trips Remind
          </Text>
        </View>
      </View>

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {items.map((it) => (
          <View key={it.id} className="relative mb-4 mt-4">
            {/* Combined Pill */}
            <View className="absolute -top-4 left-4 z-20 flex-row overflow-hidden rounded-full shadow-sm">
              <View
                style={{ backgroundColor: it.leftColor }}
                className="px-4 py-1.5"
              >
                <Text className="text-white font-bold text-xs">{it.pill}</Text>
              </View>
              <View
                style={{ backgroundColor: it.rightColor }}
                className="px-4 py-1.5"
              >
                <Text className="text-white font-bold text-xs">
                  Days Left : {it.daysLeft}
                </Text>
              </View>
            </View>

            {/* Card */}
            <View
              className="bg-white border border-gray-100 rounded-3xl p-6 pt-8 shadow-sm"
              style={{ elevation: 2 }}
            >
              <View className="flex-row justify-between items-start">
                <View className="flex-1">
                  <Text className="text-gray-400 text-xs font-medium mb-1">
                    Journey
                  </Text>
                  <Text className="text-black text-xl font-bold mb-4">
                    {it.journeyDate}
                  </Text>
                </View>
                <View className="flex flex-row justify-between">
                  <View>
                    <Text className="text-gray-400 text-xs font-medium mb-1">
                      Booking Opens
                    </Text>
                    <Text className="text-black text-xl font-bold">
                      {it.bookingDate}
                    </Text>
                    <Text className="text-green-600 font-bold mt-1">
                      Open at {it.openAt}
                    </Text>
                  </View>
                  <TouchableOpacity className="p-2">
                    <Ionicons name="trash-outline" size={24} color="#FF3B30" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ViewRemainder;
