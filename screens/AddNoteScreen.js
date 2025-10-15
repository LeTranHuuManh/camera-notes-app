import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Dimensions,
  Alert,
  Button,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width } = Dimensions.get("window");
const STORAGE_KEY = "camera_notes";

const AddNoteScreen = ({ navigation, route }) => {
  const [caption, setCaption] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Lấy imageUri từ route params
  const { imageUri } = route.params || {};

  const handleSaveNote = async () => {
    // Kiểm tra xem người dùng đã nhập caption chưa
    if (!caption.trim()) {
      Alert.alert("Cảnh báo", "Vui lòng nhập ghi chú trước khi lưu!");
      return;
    }

    if (!imageUri) {
      Alert.alert("Lỗi", "Không tìm thấy ảnh để lưu!");
      return;
    }

    setIsLoading(true);

    try {
      // Tạo object ghi chú mới
      const newNote = {
        id: Date.now().toString(),
        path: imageUri,
        caption: caption.trim(),
        createdAt: new Date().toISOString(),
      };

      // Đọc danh sách ghi chú hiện có từ AsyncStorage
      const existingNotesJson = await AsyncStorage.getItem(STORAGE_KEY);
      const existingNotes = existingNotesJson
        ? JSON.parse(existingNotesJson)
        : [];

      // Thêm ghi chú mới vào đầu danh sách
      const updatedNotes = [newNote, ...existingNotes];

      // Lưu lại toàn bộ danh sách đã cập nhật vào AsyncStorage
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));

      // Tối ưu cho web và mobile
      if (Platform.OS === 'web') {
        alert("Đã lưu thành công!");
        navigation.navigate("Gallery");
      } else {
        // Hiển thị thông báo thành công trên mobile
        Alert.alert("Thành công", "Đã lưu thành công!", [
          {
            text: "OK",
            onPress: () => {
              // Tự động quay về màn hình GalleryScreen
              navigation.navigate("Gallery");
            },
          },
        ]);
      }
    } catch (error) {
      console.error("Lỗi khi lưu ghi chú:", error);
      Alert.alert("Lỗi", "Không thể lưu ghi chú. Vui lòng thử lại!");
    } finally {
      setIsLoading(false);
    }
  };

  // Kiểm tra nếu không có ảnh
  if (!imageUri) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Không tìm thấy ảnh!</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Hiển thị hình ảnh ở phía trên màn hình */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUri }} style={styles.capturedImage} />
        </View>

        {/* Ô TextInput để nhập ghi chú */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Ghi chú cho ảnh:</Text>
          <TextInput
            style={styles.captionInput}
            placeholder="Nhập mô tả cho bức ảnh này..."
            value={caption}
            onChangeText={setCaption}
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Button Lưu ghi chú */}
        <View style={styles.buttonContainer}>
          <Button
            title={isLoading ? "Đang lưu..." : "Lưu ghi chú"}
            onPress={handleSaveNote}
            disabled={isLoading}
            color="#4CAF50"
          />
        </View>

        {/* Buttons Điều hướng */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate("Gallery")}
            disabled={isLoading}
          >
            <Text style={styles.backButtonText}>← Quay về Gallery</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}
            disabled={isLoading}
          >
            <Text style={styles.cancelButtonText}>Hủy</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: "#ff4444",
    textAlign: "center",
    marginBottom: 20,
  },
  imageContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  capturedImage: {
    width: width - 40,
    height: (width - 40) * 0.75, // Tỷ lệ 4:3
    borderRadius: 12,
    backgroundColor: "#ddd",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  captionInput: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: "top",
  },
  buttonContainer: {
    marginBottom: 15,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  backButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: "#f44336",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default AddNoteScreen;
