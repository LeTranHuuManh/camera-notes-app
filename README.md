# 📸 Camera Notes App

Ứng dụng chụp ảnh và ghi chú được xây dựng với React Native và Expo. Ứng dụng cho phép người dùng chụp ảnh, thêm ghi chú và quản lý bộ sưu tập ảnh cá nhân.

## ✨ Tính năng chính

### 📱 Chụp ảnh

- Sử dụng camera thiết bị để chụp ảnh
- Hỗ trợ cả camera trước và sau
- Tự động xin quyền truy cập camera
- Hiển thị preview trước khi lưu

### � Quản lý ghi chú

- Thêm caption/ghi chú cho mỗi ảnh
- Chỉnh sửa ghi chú sau khi lưu
- Hiển thị thời gian tạo cho mỗi ảnh
- Lưu trữ cục bộ với AsyncStorage

### 🖼️ Thư viện ảnh

- Hiển thị tất cả ảnh đã chụp
- Xem ảnh ở chế độ toàn màn hình (fullscreen)
- Cuộn mượt mà với hiệu suất tối ưu
- Sắp xếp theo thời gian (mới nhất trước)

### 🛠️ Chức năng nâng cao

- **Xóa ảnh**: Xóa ảnh và ghi chú
- **Chỉnh sửa**: Cập nhật caption
- **Lưu vào thư viện**: Lưu ảnh vào thư viện thiết bị
- **Chia sẻ**: Chia sẻ ảnh qua các ứng dụng khác
- **Xem toàn màn hình**: Modal fullscreen với zoom

### 🌐 Đa nền tảng

- **iOS**: Hoạt động mượt trên iPhone/iPad
- **Android**: Tương thích với Android devices
- **Web**: Chạy trên trình duyệt web
- **Responsive**: Tự điều chỉnh theo kích thước màn hình

## 🚀 Bắt đầu

### Yêu cầu hệ thống

- Node.js 16+
- npm hoặc yarn
- Expo CLI
- iOS Simulator (cho macOS) hoặc Android Emulator
- Thiết bị iOS/Android thật (tùy chọn)

### Cài đặt

1. **Clone repository**

```bash
git clone <repository-url>
cd camera-notes-app
```

2. **Cài đặt dependencies**

```bash
npm install
```

3. **Khởi động development server**

```bash
npx expo start
```

## 📱 Chạy ứng dụng

### Trên thiết bị thật

#### iOS (iPhone/iPad)

1. Tải ứng dụng **Expo Go** từ App Store
2. Đảm bảo thiết bị và máy tính cùng WiFi
3. Quét QR code từ terminal bằng Camera app
4. Chọn "Open in Expo Go"

#### Android

1. Tải ứng dụng **Expo Go** từ Google Play Store
2. Mở Expo Go và quét QR code từ terminal
3. Ứng dụng sẽ tự động tải và chạy

### Trên máy tính

#### Web Browser

```bash
npx expo start
# Nhấn 'w' để mở web browser
```

#### iOS Simulator (macOS)

```bash
npx expo start
# Nhấn 'i' để mở iOS Simulator
```

#### Android Emulator

```bash
npx expo start
# Nhấn 'a' để mở Android Emulator
```

## 🏗️ Cấu trúc dự án

```
camera-notes-app/
├── App.js                    # Entry point, Navigation setup
├── app.json                  # Expo configuration
├── package.json              # Dependencies
├── screens/                  # Các màn hình chính
│   ├── GalleryScreen.js      # Màn hình thư viện ảnh
│   ├── CameraScreen.js       # Màn hình chụp ảnh
│   └── AddNoteScreen.js      # Màn hình thêm ghi chú
├── utils/                    # Utilities
│   └── noteStorage.js        # Functions lưu trữ dữ liệu
└── assets/                   # Hình ảnh, icons
    └── images/
```

## 🔧 Công nghệ sử dụng

### Core Framework

- **React Native**: Framework phát triển mobile đa nền tảng
- **Expo**: Platform và toolchain cho React Native
- **React Navigation**: Navigation và routing

### Camera & Media

- **expo-camera**: API camera với đầy đủ tính năng
- **expo-media-library**: Lưu ảnh vào thư viện thiết bị
- **expo-sharing**: Chia sẻ file và ảnh

### Storage & State

- **AsyncStorage**: Lưu trữ dữ liệu cục bộ
- **React Hooks**: State management với useState, useCallback

### UI/UX

- **MaterialIcons**: Bộ icon Material Design
- **Modal**: Hiển thị ảnh fullscreen
- **TouchableOpacity**: Tương tác người dùng

## 📋 Scripts

```bash
# Khởi động development server
npm start
# hoặc
npx expo start

# Khởi động với cache clear
npx expo start --clear

# Khởi động tunnel (cho thiết bị không cùng mạng)
npx expo start --tunnel

# Build production
npx expo build:ios     # iOS
npx expo build:android # Android
```

## 🎨 Tính năng UI/UX

### Giao diện

- **Material Design**: Tuân theo nguyên tắc thiết kế Google
- **Gradient Headers**: Header với màu xanh gradient
- **Floating Action Button**: FAB để truy cập nhanh camera
- **Card Layout**: Hiển thị ảnh dạng card với shadow

### Animations

- **Fade Transitions**: Chuyển cảnh mượt mà
- **Modal Animations**: Hiệu ứng mở/đóng modal
- **Button Feedback**: Haptic feedback khi nhấn nút

### Responsive Design

- **Cross-platform**: Tự động điều chỉnh theo platform
- **Screen Adaptation**: Responsive theo kích thước màn hình
- **Safe Area**: Tương thích với notch và status bar

## 🔒 Quyền truy cập

Ứng dụng yêu cầu các quyền sau:

- **Camera**: Chụp ảnh
- **Media Library**: Lưu ảnh vào thư viện (iOS/Android)
- **Storage**: Lưu trữ ảnh và ghi chú cục bộ

Tất cả quyền đều được xin tự động khi cần thiết.

## 🐛 Troubleshooting

### Lỗi thường gặp

**Camera không hoạt động:**

- Kiểm tra quyền camera đã được cấp
- Thử restart ứng dụng
- Kiểm tra camera vật lý không bị lỗi

**Ảnh không lưu được:**

- Kiểm tra quyền truy cập storage
- Đảm bảo đủ dung lượng lưu trữ

**QR Code không quét được:**

- Đảm bảo cùng mạng WiFi
- Thử nhập URL thủ công: `exp://[IP]:8081`
- Restart Expo server

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Tác giả

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Material Icons](https://material.io/icons/)
- [React Navigation](https://reactnavigation.org/)

---

⭐ **Hãy star repo nếu dự án hữu ích!** ⭐
