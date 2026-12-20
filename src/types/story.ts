export interface SceneConfig {
  id: string;
  index: number;
  titleAr: string;
  subtitleAr?: string;
  dateAr?: string;
  locationAr?: string;
  quoteAr: string;
  startProgress: number;
  endProgress: number;
  isDarkTheme?: boolean;
  showKatbCountdown?: boolean;
  showWeddingCountdown?: boolean;
}

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}
