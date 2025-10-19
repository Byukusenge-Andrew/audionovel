# 📚🎧 AudioNovel Platform

A comprehensive mobile application for sharing, reading, and listening to novels and audiobooks built with React Native and Expo.

## 🎯 Features

### 📖 Library Tab
- View all your saved novels and audionovels
- Track reading/listening progress
- Filter by status: All, Reading, Listening, Completed
- Beautiful card layout with cover images
- Visual indicators for novel type (book icon for text, headset for audio)
- Progress bars showing completion percentage

### 🔍 Browse Tab
- Discover new novels and audionovels
- Search functionality for finding specific titles or authors
- Filter by genres: Fantasy, Sci-Fi, Romance, Mystery, Historical
- Grid view with cover images and ratings
- Star ratings and genre labels
- Type badges to distinguish between text and audio content

### ☁️ Upload Tab
- Upload new text novels or audionovels
- Toggle between content types
- Form fields for:
  - Title
  - Author
  - Description
  - Genre
- Simple and intuitive interface

### 👤 Profile Tab
- User profile with avatar
- Display statistics:
  - Novels Read
  - Uploaded Content
  - Followers
- Menu options:
  - My Library
  - My Uploads
  - Favorites
  - Reading History
  - Settings
  - About
  - Logout

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Language**: TypeScript
- **UI Components**: React Native built-in components
- **Icons**: @expo/vector-icons (Ionicons)
- **Styling**: StyleSheet API

## 📁 Project Structure

```
audionovel/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Tab navigation configuration
│   │   ├── index.tsx          # Library screen
│   │   ├── explore.tsx        # Browse/Discover screen
│   │   ├── upload.tsx         # Upload screen
│   │   └── profile.tsx        # Profile screen
│   ├── _layout.tsx            # Root layout
│   └── +not-found.tsx         # 404 screen
├── types/
│   └── index.ts               # TypeScript type definitions
├── components/
│   ├── ThemedText.tsx
│   ├── ThemedView.tsx
│   └── navigation/
│       └── TabBarIcon.tsx
├── constants/
│   └── Colors.ts
└── hooks/
    ├── useColorScheme.ts
    └── useThemeColor.ts
```

## 📦 Data Models

### Novel
- ID, title, author, description
- Cover image URL
- Genres and tags
- Language
- Rating and views
- Total chapters
- Completion status

### AudioNovel (extends Novel)
- Narrator name
- Total duration
- Audio quality (standard, high, premium)

### Chapter
- Chapter number and title
- Text content
- Optional audio URL and duration

### User Library
- Saved novels and audionovels
- Reading progress tracking
- Current chapter and position
- Favorite status

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Run on Platform**
   - Press `w` for web
   - Press `a` for Android (requires Android emulator)
   - Press `i` for iOS (requires iOS simulator on Mac)
   - Scan QR code with Expo Go app on your phone

## 🎨 Features to Implement

### Priority 1 (Core Reading/Listening)
- [ ] Novel Reader screen with chapter navigation
- [ ] Audio player with playback controls
- [ ] Bookmark functionality
- [ ] Reading settings (font size, theme, brightness)
- [ ] Audio playback speed control
- [ ] Sleep timer for audio

### Priority 2 (Backend Integration)
- [ ] User authentication (sign up, login)
- [ ] API integration for data fetching
- [ ] Real file upload functionality
- [ ] Cloud storage for covers and audio files
- [ ] Database integration

### Priority 3 (Social Features)
- [ ] Comments and reviews
- [ ] User ratings
- [ ] Follow authors
- [ ] Share novels
- [ ] Reading lists/collections

### Priority 4 (Enhanced Features)
- [ ] Offline reading/listening
- [ ] Download management
- [ ] Push notifications
- [ ] Reading statistics and insights
- [ ] Personalized recommendations
- [ ] Dark mode optimization

## 📱 Screenshots

*(Add screenshots here when running the app)*

## 🤝 Contributing

This is a template for an audionovel platform. Feel free to customize and expand it for your needs!

## 📄 License

MIT License

## 🌟 Future Enhancements

- AI-powered text-to-speech for novels without audio
- Social reading groups and book clubs
- Author dashboard for analytics
- Monetization features (premium content, subscriptions)
- Multi-language support
- Accessibility features (screen reader optimization, dyslexia-friendly fonts)
