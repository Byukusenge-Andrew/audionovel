// Data models for AudioNovel Platform

export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  createdAt: Date;
}

export interface Chapter {
  id: string;
  novelId: string;
  chapterNumber: number;
  title: string;
  content: string;
  audioUrl?: string;
  duration?: number; // in seconds, for audio chapters
  createdAt: Date;
  updatedAt: Date;
}

export interface Novel {
  id: string;
  title: string;
  author: string;
  authorId: string;
  description: string;
  coverImageUrl: string;
  genre: string[];
  tags: string[];
  language: string;
  totalChapters: number;
  isComplete: boolean;
  rating: number;
  ratingsCount: number;
  viewsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AudioNovel extends Novel {
  narratorName: string;
  totalDuration: number; // total audio duration in seconds
  audioQuality: 'standard' | 'high' | 'premium';
}

export interface UserLibrary {
  userId: string;
  novels: LibraryItem[];
  audioNovels: LibraryItem[];
}

export interface LibraryItem {
  id: string;
  novelId: string;
  addedAt: Date;
  lastReadAt?: Date;
  currentChapter: number;
  currentPosition: number; // reading position in text or seconds in audio
  isFavorite: boolean;
  readingProgress: number; // percentage
}

export interface ReadingSettings {
  fontSize: number;
  fontFamily: string;
  lineHeight: number;
  backgroundColor: string;
  textColor: string;
  theme: 'light' | 'dark' | 'sepia';
}

export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackSpeed: number;
  volume: number;
  currentChapter: number;
}

export type ContentType = 'novel' | 'audionovel' | 'both';

export interface SearchFilters {
  query: string;
  genres?: string[];
  language?: string;
  contentType?: ContentType;
  isComplete?: boolean;
  minRating?: number;
}
