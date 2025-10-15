import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

// Import các screens
import GalleryScreen from "./screens/GalleryScreen";
import CameraScreen from "./screens/CameraScreen";
import AddNoteScreen from "./screens/AddNoteScreen";

// Tạo Stack Navigator
const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Gallery"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2196F3",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 18,
          },
        }}
      >
        {/* Gallery Screen - Màn hình khởi đầu */}
        <Stack.Screen
          name="Gallery"
          component={GalleryScreen}
          options={{
            title: "Bộ sưu tập",
          }}
        />

        {/* Camera Screen - Ẩn header */}
        <Stack.Screen
          name="Camera"
          component={CameraScreen}
          options={{
            headerShown: false,
          }}
        />

        {/* Add Note Screen */}
        <Stack.Screen
          name="AddNote"
          component={AddNoteScreen}
          options={{
            title: "Thêm ghi chú",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
