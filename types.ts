
import React from 'react';

export interface EbookPage {
  id: number;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  bgImage: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
