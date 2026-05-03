export interface Recipe {
  id: number;
  name: string;
  creator: string;
  creatorPhoto: string;
  mood: string;
  storyRating: number;
  story: string;
  ingredients: string[];
  steps: string[];
  prepTime: string;
  cookTime: string;
  audioUrl: string | null;
  imageUrl: string;
  dateAdded: string;
}