import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SetRemainder() {
  const [tab, setTab] = useState<"train" | "place">("train");
  const [ticketType, setTicketType] = useState<"normal" | "tatkal">("normal");
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const router = useRouter();

  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  return (
    <SafeAreaView className="flex-1 bg-[#F5F6FB]">
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text className="text-center text-gray-600 text-base">
          RemindMyBooking
        </Text>

        <View className="mt-6">
          <Text className="text-3xl font-extrabold text-[#1F2B4D]">
            Hello Ram!
          </Text>
          <Text className="text-gray-400 mt-1">Have a nice day.</Text>
        </View>

        <View
          className="mt-6 bg-white rounded-2xl p-5 shadow-lg"
          style={{ overflow: "hidden" }}
        >
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center space-x-3 gap-2">
              <Pressable
                onPress={() => setTab("train")}
                className={`px-4 py-2 rounded-full ${tab === "train" ? "bg-violet-600" : "bg-violet-100"}`}
              >
                <Text
                  className={`${tab === "train" ? "text-white" : "text-violet-700"} font-semibold`}
                >
                  Train Ticket
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setTab("place")}
                className={`px-4 py-2 rounded-full  ${tab === "place" ? "bg-violet-600" : "bg-violet-100"}`}
              >
                <Text
                  className={`${tab === "place" ? "text-white" : "text-violet-700"} font-semibold`}
                >
                  Tirupati Temple Ticket
                </Text>
              </Pressable>
            </View>

            <Pressable className="w-10 h-10 rounded-full bg-violet-100 items-center justify-center">
              <Text className="text-violet-700">˅</Text>
            </Pressable>
          </View>

          <View className="mt-5 flex-row items-center justify-start space-x-8 gap-5">
            <Pressable
              onPress={() => setTicketType("normal")}
              className="flex-row items-center space-x-2"
            >
              <View
                className={`w-4 h-4 rounded-full border ${ticketType === "normal" ? "border-violet-600" : "border-gray-300"} items-center justify-center`}
              >
                {ticketType === "normal" ? (
                  <View className="w-2 h-2 rounded-full bg-violet-600" />
                ) : null}
              </View>
              <View className="ml-3">
                <Text className="text-sm text-gray-700">Normal Ticket</Text>
                <Text className="text-xs text-green-500">Open at 8:00am</Text>
              </View>
            </Pressable>

            <Pressable
              onPress={() => setTicketType("tatkal")}
              className="flex-row items-center space-x-2"
            >
              <View
                className={`w-4 h-4 rounded-full border ${ticketType === "tatkal" ? "border-violet-600" : "border-gray-300"} items-center justify-center`}
              >
                {ticketType === "tatkal" ? (
                  <View className="w-2 h-2 rounded-full bg-violet-600" />
                ) : null}
              </View>
              <View className="ml-3">
                <Text className="text-sm text-gray-700">Tatkal Ticket</Text>
                <Text className="text-xs text-green-500">
                  Open at AC - 10:00am
                </Text>
              </View>
            </Pressable>
          </View>

          <View className="mt-5">
            <Text className="text-base text-gray-800 font-semibold">
              Date of Journey
            </Text>
            <Text className="text-2xl text-violet-600 font-extrabold mt-2">
              Feb, 2026
            </Text>

            <View className="mt-4 flex-row justify-between items-center">
              {weekDays.map((d, i) => {
                const dayNum = 3 + i;
                const isSelected = i === selectedDay;
                return (
                  <Pressable
                    key={d}
                    onPress={() => setSelectedDay(i)}
                    className="items-center"
                  >
                    <View
                      className={`${isSelected ? "w-14 h-14 rounded-full bg-violet-600 items-center justify-center" : "w-10 h-10 rounded-full bg-transparent items-center justify-center"}`}
                    >
                      <Text
                        className={`${isSelected ? "text-white text-lg font-bold" : "text-gray-800"}`}
                      >
                        {isSelected ? 4 : dayNum}
                      </Text>
                    </View>
                    <Text className="text-xs text-gray-500 mt-2">{d}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        <View className="mt-6 flex-row space-x-3 gap-2">
          <View className="flex-1 bg-white p-4 rounded-lg shadow">
            <Text className="text-sm text-gray-500">
              Days Remaining to Book
            </Text>
            <Text className="text-lg text-violet-600 font-bold mt-2">
              116 Days Left
            </Text>
          </View>
          <View className="flex-1 bg-white p-4 rounded-lg shadow">
            <Text className="text-sm text-gray-500">Booking Opens On</Text>
            <Text className="text-lg text-green-600 font-bold mt-2">
              Dec 26, 2025
            </Text>
          </View>
        </View>

        <TouchableOpacity
          className="mt-6 bg-violet-600 py-4 rounded-full items-center"
          onPress={() => {}}
        >
          <Text className="text-white font-semibold">Set Reminder</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="mt-4 bg-[#E7EFFF] py-4 rounded-full items-center"
          onPress={() => router.push("/viewremainder")}
        >
          <Text className="text-violet-700 font-semibold">View Reminder</Text>
        </TouchableOpacity>

        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
