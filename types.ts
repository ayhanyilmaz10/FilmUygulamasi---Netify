
export interface Movie {
  id: string;
  title: string;
  description: string;
  image: string; 
}

export interface MovieData {
  title: string;
  description: string;
  image: string;
  newImageUri?: string | null;
}