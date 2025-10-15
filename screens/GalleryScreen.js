import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  Platform,
  Modal,
  Dimensions,
  RefreshControl,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import {
  getAllNotes,
  deleteNote,
  updateNoteCaption,
} from "../utils/noteStorage";

const GalleryScreen = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fullscreenImage, setFullscreenImage] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  // Ref cho FlatList để điều khiển scroll
  const flatListRef = React.useRef(null);

  // Hàm mở modal fullscreen
  const openFullscreenImage = (imageItem) => {
    setFullscreenImage(imageItem);
    setIsModalVisible(true);
  };

  // Hàm đóng modal fullscreen
  const closeFullscreenImage = () => {
    setIsModalVisible(false);
    setFullscreenImage(null);
  };

  // Hàm xử lý pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  }, []);

  // Hàm xử lý scroll để hiển thị/ẩn nút scroll to top
  const handleScroll = (event) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setShowScrollToTop(offsetY > 200); // Hiển thị nút khi scroll xuống hơn 200px
  };

  // Hàm scroll về đầu trang
  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  // Sử dụng useFocusEffect để tải dữ liệu mỗi khi quay lại màn hình
  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, [])
  );

  const loadNotes = async () => {
    try {
      setIsLoading(true);
      const savedNotes = await getAllNotes();
      // Sắp xếp theo thời gian tạo, mới nhất lên đầu
      const sortedNotes = savedNotes.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setNotes(sortedNotes);
    } catch (error) {
      console.error("Error loading notes:", error);
      Alert.alert("Lỗi", "Không thể tải danh sách ảnh");
    } finally {
      setIsLoading(false);
    }
  };

  // Hàm xóa note - đơn giản hóa cho web
  const handleDeleteNote = async (noteId, caption) => {
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        `Bạn có chắc muốn xóa ghi chú "${caption}"?`
      );
      if (confirmed) {
        const success = await deleteNote(noteId);
        if (success) {
          setNotes((prevNotes) =>
            prevNotes.filter((note) => note.id !== noteId)
          );
          alert("Đã xóa ghi chú thành công!");
        } else {
          alert("Không thể xóa ghi chú");
        }
      }
    } else {
      Alert.alert(
        "Xác nhận xóa",
        `Bạn có chắc muốn xóa ghi chú "${caption}"?`,
        [
          { text: "Hủy", style: "cancel" },
          {
            text: "Xóa",
            style: "destructive",
            onPress: async () => {
              const success = await deleteNote(noteId);
              if (success) {
                setNotes((prevNotes) =>
                  prevNotes.filter((note) => note.id !== noteId)
                );
                Alert.alert("Thành công", "Đã xóa ghi chú");
              } else {
                Alert.alert("Lỗi", "Không thể xóa ghi chú");
              }
            },
          },
        ]
      );
    }
  };

  // Hàm sửa caption - đơn giản hóa cho web
  const handleEditCaption = async (noteId, currentCaption) => {
    if (Platform.OS === "web") {
      const newCaption = window.prompt(
        "Nhập nội dung ghi chú mới:",
        currentCaption
      );
      if (newCaption && newCaption.trim()) {
        const success = await updateNoteCaption(noteId, newCaption.trim());
        if (success) {
          setNotes((prevNotes) =>
            prevNotes.map((note) =>
              note.id === noteId
                ? { ...note, caption: newCaption.trim() }
                : note
            )
          );
          alert("Đã cập nhật ghi chú thành công!");
        } else {
          alert("Không thể cập nhật ghi chú");
        }
      }
    } else {
      Alert.prompt(
        "Sửa ghi chú",
        "Nhập nội dung ghi chú mới:",
        [
          { text: "Hủy", style: "cancel" },
          {
            text: "Lưu",
            onPress: async (newCaption) => {
              if (newCaption && newCaption.trim()) {
                const success = await updateNoteCaption(
                  noteId,
                  newCaption.trim()
                );
                if (success) {
                  setNotes((prevNotes) =>
                    prevNotes.map((note) =>
                      note.id === noteId
                        ? { ...note, caption: newCaption.trim() }
                        : note
                    )
                  );
                  Alert.alert("Thành công", "Đã cập nhật ghi chú");
                } else {
                  Alert.alert("Lỗi", "Không thể cập nhật ghi chú");
                }
              }
            },
          },
        ],
        "plain-text",
        currentCaption
      );
    }
  };

  // Hàm lưu vào thư viện - đơn giản hóa cho web
  const handleSaveToLibrary = async (imageUri, caption) => {
    if (Platform.OS === "web") {
      // Trên web, tạo link download
      const link = document.createElement("a");
      link.href = imageUri;
      link.download = `photo_${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert(`Đã tải xuống ảnh "${caption}"`);
    } else {
      try {
        const { MediaLibrary } = require("expo-media-library");
        const { status } = await MediaLibrary.requestPermissionsAsync();

        if (status !== "granted") {
          Alert.alert(
            "Cần quyền truy cập",
            "Ứng dụng cần quyền truy cập thư viện ảnh để lưu ảnh"
          );
          return;
        }

        const asset = await MediaLibrary.saveToLibraryAsync(imageUri);
        if (asset) {
          Alert.alert("Thành công", `Đã lưu ảnh "${caption}" vào thư viện`);
        }
      } catch (error) {
        console.error("Error saving to library:", error);
        Alert.alert("Lỗi", "Không thể lưu ảnh vào thư viện");
      }
    }
  };

  // Hàm chia sẻ - đơn giản hóa cho web
  const handleShareImage = async (imageUri, caption) => {
    if (Platform.OS === "web") {
      if (navigator.share) {
        try {
          await navigator.share({
            title: `Chia sẻ: ${caption}`,
            url: imageUri,
          });
        } catch (error) {
          console.log("Error sharing:", error);
          // Fallback: copy link to clipboard
          navigator.clipboard.writeText(imageUri);
          alert("Đã copy link ảnh vào clipboard");
        }
      } else {
        // Fallback: copy link to clipboard
        navigator.clipboard.writeText(imageUri);
        alert("Đã copy link ảnh vào clipboard");
      }
    } else {
      try {
        const { Sharing } = require("expo-sharing");
        const isAvailable = await Sharing.isAvailableAsync();

        if (!isAvailable) {
          Alert.alert(
            "Lỗi",
            "Chức năng chia sẻ không có sẵn trên thiết bị này"
          );
          return;
        }

        await Sharing.shareAsync(imageUri, {
          dialogTitle: `Chia sẻ: ${caption}`,
          mimeType: "image/jpeg",
        });
      } catch (error) {
        console.error("Error sharing image:", error);
        Alert.alert("Lỗi", "Không thể chia sẻ ảnh");
      }
    }
  };

  // Render các nút chức năng
  const renderActionButtons = (item) => (
    <View style={styles.actionButtonsContainer}>
      {/* Nút Xem toàn ảnh */}
      <TouchableOpacity
        style={[styles.actionButton, styles.fullscreenButton]}
        onPress={() => openFullscreenImage(item)}
        activeOpacity={0.7}
      >
        <MaterialIcons name="fullscreen" size={20} color="white" />
      </TouchableOpacity>

      {/* Nút Xóa */}
      <TouchableOpacity
        style={[styles.actionButton, styles.deleteButton]}
        onPress={() => handleDeleteNote(item.id, item.caption)}
        activeOpacity={0.7}
      >
        <MaterialIcons name="delete" size={20} color="white" />
      </TouchableOpacity>

      {/* Nút Sửa */}
      <TouchableOpacity
        style={[styles.actionButton, styles.editButton]}
        onPress={() => handleEditCaption(item.id, item.caption)}
        activeOpacity={0.7}
      >
        <MaterialIcons name="edit" size={20} color="white" />
      </TouchableOpacity>

      {/* Nút Lưu vào thư viện */}
      <TouchableOpacity
        style={[styles.actionButton, styles.saveButton]}
        onPress={() => handleSaveToLibrary(item.path, item.caption)}
        activeOpacity={0.7}
      >
        <MaterialIcons name="save-alt" size={20} color="white" />
      </TouchableOpacity>

      {/* Nút Chia sẻ */}
      <TouchableOpacity
        style={[styles.actionButton, styles.shareButton]}
        onPress={() => handleShareImage(item.path, item.caption)}
        activeOpacity={0.7}
      >
        <MaterialIcons name="share" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );

  // Render mỗi item
  const renderNoteItem = (item) => (
    <View key={item.id} style={styles.noteItem}>
      <Image source={{ uri: item.path }} style={styles.noteImage} />
      <Text style={styles.noteCaption}>{item.caption}</Text>
      <Text style={styles.noteDate}>
        {new Date(item.createdAt).toLocaleString("vi-VN")}
      </Text>

      {/* Render các nút chức năng */}
      {renderActionButtons(item)}
    </View>
  );

  // Render khi không có dữ liệu
  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <MaterialIcons name="photo" size={64} color="#ccc" />
      <Text style={styles.emptyText}>Chưa có ảnh nào.</Text>
      <Text style={styles.emptySubText}>Nhấn nút + để chụp ảnh đầu tiên</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Thư viện ảnh</Text>
          <Text style={styles.headerSubtitle}>
            {notes.length > 0 ? `${notes.length} ảnh` : "Trống"}
          </Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={() => navigation.navigate("Camera")}
            activeOpacity={0.7}
          >
            <MaterialIcons name="camera-alt" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={loadNotes}
            activeOpacity={0.7}
          >
            <MaterialIcons name="refresh" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
      {/* Danh sách ảnh - sử dụng FlatList với smooth scrolling và pull-to-refresh */}
      <FlatList
        ref={flatListRef}
        data={notes}
        renderItem={({ item }) => renderNoteItem(item)}
        keyExtractor={(item) => item.id}
        style={styles.flatList}
        contentContainerStyle={
          notes.length === 0 ? styles.emptyListContainer : styles.listContainer
        }
        showsVerticalScrollIndicator={true}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="normal"
        bounces={true}
        alwaysBounceVertical={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#2196F3"]} // Android
            tintColor="#2196F3" // iOS
            title="Kéo để làm mới..."
          />
        }
        ListEmptyComponent={
          isLoading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Đang tải...</Text>
            </View>
          ) : (
            renderEmptyState()
          )
        }
        removeClippedSubviews={true} // Tối ưu hiệu suất
        maxToRenderPerBatch={5} // Render tối đa 5 item mỗi lần
        windowSize={10} // Giữ 10 screen của items trong memory
        getItemLayout={(data, index) => ({
          length: 350, // Chiều cao ước tính mỗi item (noteImage 200 + padding, text, buttons)
          offset: 350 * index,
          index,
        })}
      />

      {/* Scroll to Top Button */}
      {showScrollToTop && (
        <TouchableOpacity
          style={styles.scrollToTopButton}
          onPress={scrollToTop}
          activeOpacity={0.8}
        >
          <MaterialIcons name="keyboard-arrow-up" size={24} color="white" />
        </TouchableOpacity>
      )}
      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("Camera")}
        activeOpacity={0.8}
      >
        <MaterialIcons name="add-a-photo" size={28} color="white" />
      </TouchableOpacity>
      {/* Modal xem toàn ảnh */}
      {fullscreenImage && (
        <Modal
          visible={isModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={closeFullscreenImage}
        >
          <View style={styles.modalContainer}>
            {/* Nút đóng */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={closeFullscreenImage}
              activeOpacity={0.7}
            >
              <MaterialIcons name="close" size={30} color="white" />
            </TouchableOpacity>

            {/* Ảnh fullscreen */}
            <TouchableOpacity
              style={styles.fullscreenImageContainer}
              onPress={closeFullscreenImage}
              activeOpacity={1}
            >
              <Image
                source={{ uri: fullscreenImage.path }}
                style={styles.fullscreenImage}
                resizeMode="contain"
              />
            </TouchableOpacity>

            {/* Thông tin ảnh */}
            <View style={styles.imageInfoContainer}>
              <Text style={styles.fullscreenCaption}>
                {fullscreenImage.caption}
              </Text>
              <Text style={styles.fullscreenDate}>
                {new Date(fullscreenImage.createdAt).toLocaleString("vi-VN")}
              </Text>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#2196F3",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
  },
  cameraButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginRight: 10,
  },
  refreshButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  flatList: {
    flex: 1,
  },
  listContainer: {
    padding: 15,
    paddingBottom: 120, // Tăng padding bottom để tránh FAB che nội dung
    minHeight: "100%", // Đảm bảo có thể scroll ngay cả khi ít item
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 120,
    minHeight: 400,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 50,
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
  noteItem: {
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 15,
    padding: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  noteImage: {
    width: "100%",
    height: 200, // Giảm từ 250 xuống 200 để nhỏ gọn hơn
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#f0f0f0",
    resizeMode: "cover", // Đảm bảo ảnh hiển thị đẹp
  },
  noteCaption: {
    fontSize: 16,
    color: "#333",
    lineHeight: 22,
    marginBottom: 8,
  },
  noteDate: {
    fontSize: 12,
    color: "#666",
    fontStyle: "italic",
    marginBottom: 15,
  },
  actionButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  deleteButton: {
    backgroundColor: "#f44336",
  },
  fullscreenButton: {
    backgroundColor: "#9c27b0", // Màu tím cho nút xem toàn ảnh
  },
  editButton: {
    backgroundColor: "#ff9800",
  },
  saveButton: {
    backgroundColor: "#4caf50",
  },
  shareButton: {
    backgroundColor: "#2196f3",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    color: "#666",
    marginTop: 16,
    marginBottom: 8,
    fontWeight: "500",
  },
  emptySubText: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    lineHeight: 20,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    zIndex: 999, // Thêm zIndex để đảm bảo hiển thị trên web
    borderWidth: 2,
    borderColor: "white", // Thêm border để nổi bật hơn
  },
  // Styles cho Modal fullscreen
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 1000,
    padding: 10,
    borderRadius: 25,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  fullscreenImageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    padding: 20,
  },
  fullscreenImage: {
    width: "100%",
    height: "100%",
    maxWidth: Dimensions.get("window").width,
    maxHeight: Dimensions.get("window").height * 0.8,
  },
  imageInfoContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    padding: 20,
    paddingBottom: 40,
  },
  fullscreenCaption: {
    fontSize: 18,
    color: "white",
    marginBottom: 8,
    fontWeight: "500",
    textAlign: "center",
  },
  fullscreenDate: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    fontStyle: "italic",
  },
  // Style cho scroll to top button
  scrollToTopButton: {
    position: "absolute",
    bottom: 100,
    right: 30,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 998, // Dưới FAB nhưng trên nội dung
    borderWidth: 2,
    borderColor: "white",
  },
});

export default GalleryScreen;
