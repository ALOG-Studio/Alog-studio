
export enum SystemStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  MAINTENANCE = 'MAINTENANCE',
  WARNING = 'WARNING'
}

export interface SystemLink {
  id: string;
  name: string;
  jpName: string;
  url: string;
  description: string;
  icon: string;
  status: SystemStatus;
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface PhotoAsset {
  id: string;
  fileName: string;
  fileSize: number;
  previewUrl: string;
  title: string;
  keywords: string[];
  comment: string;
  score: number;
  status: 'PENDING' | 'READY' | 'UPLOADED';
  timestamp: number;
}

export interface PortalLink {
  name: string;
  url: string;
  icon: string;
  color: string;
}

export interface OperationLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR';
  message: string;
  system: string;
}
