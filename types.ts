
export interface CitizenLog {
  id: string;
  citizenName: string;
  date: string;
  phone: string;
  officerName: string;
  content: string;
  resolution: string;
  result: string;
  avatar?: string; // base64 data URL for the image
}
