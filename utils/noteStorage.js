// Utility functions để test AsyncStorage
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "camera_notes";

// Hàm để xem dữ liệu đã lưu
export const getAllNotes = async () => {
  try {
    const notesJson = await AsyncStorage.getItem(STORAGE_KEY);
    return notesJson ? JSON.parse(notesJson) : [];
  } catch (error) {
    console.error("Error getting notes:", error);
    return [];
  }
};

// Hàm để xóa tất cả dữ liệu (dùng cho debug)
export const clearAllNotes = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    console.log("All notes cleared");
  } catch (error) {
    console.error("Error clearing notes:", error);
  }
};

// Hàm để thêm note mẫu (dùng cho test)
export const addSampleNote = async () => {
  try {
    const sampleNote = {
      id: Date.now().toString(),
      path: "sample_image_uri",
      caption: "Đây là ghi chú mẫu để test",
      createdAt: new Date().toISOString(),
    };

    const existingNotes = await getAllNotes();
    const updatedNotes = [sampleNote, ...existingNotes];

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    console.log("Sample note added:", sampleNote);
  } catch (error) {
    console.error("Error adding sample note:", error);
  }
};

// Hàm để xóa một note theo ID
export const deleteNote = async (noteId) => {
  try {
    const existingNotes = await getAllNotes();
    const updatedNotes = existingNotes.filter((note) => note.id !== noteId);

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    console.log("Note deleted:", noteId);
    return true;
  } catch (error) {
    console.error("Error deleting note:", error);
    return false;
  }
};

// Hàm để cập nhật caption của một note
export const updateNoteCaption = async (noteId, newCaption) => {
  try {
    const existingNotes = await getAllNotes();
    const updatedNotes = existingNotes.map((note) => {
      if (note.id === noteId) {
        return { ...note, caption: newCaption };
      }
      return note;
    });

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
    console.log("Note caption updated:", noteId, newCaption);
    return true;
  } catch (error) {
    console.error("Error updating note caption:", error);
    return false;
  }
};
