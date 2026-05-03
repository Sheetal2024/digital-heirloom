import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Recipe {
  id: number;
  name: string;
  creator: string;
  mood: string;
  storyRating: number;
  story: string;
  ingredients: string[];
  steps: string[];
  prepTime: string;
  cookTime: string;
  dateAdded: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private storageKey = 'family_recipes';

  constructor() {
    // Initialize with sample data if empty
    if (!localStorage.getItem(this.storageKey)) {
      const sampleRecipes: Recipe[] = [
        {
          id: 1,
          name: "Grandma's Sunday Sauce",
          creator: "Grandma Maria",
          mood: "Comforting",
          storyRating: 5,
          story: "Every Sunday, the entire family would gather at Nonna's house. The sauce would simmer for 6 hours, filling every corner with the smell of garlic and love.",
          ingredients: ["2 cans tomatoes", "6 cloves garlic", "1 onion", "Fresh basil"],
          steps: ["Brown the meat", "Add garlic and onion", "Add tomatoes and simmer", "Add fresh basil"],
          prepTime: "20 mins",
          cookTime: "6 hours",
          dateAdded: new Date().toISOString()
        }
      ];
      localStorage.setItem(this.storageKey, JSON.stringify(sampleRecipes));
    }
  }

  getRecipes(): Observable<Recipe[]> {
    const recipes = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    return of(recipes).pipe(delay(100));
  }

  getRecipe(id: number): Observable<Recipe> {
    const recipes = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    const recipe = recipes.find((r: Recipe) => r.id === id);
    return of(recipe).pipe(delay(100));
  }

  addRecipe(recipe: any): Observable<Recipe> {
    const recipes = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    const newId = recipes.length > 0 ? Math.max(...recipes.map((r: Recipe) => r.id)) + 1 : 1;
    const newRecipe = { ...recipe, id: newId };
    recipes.push(newRecipe);
    localStorage.setItem(this.storageKey, JSON.stringify(recipes));
    return of(newRecipe).pipe(delay(100));
  }

  deleteRecipe(id: number): Observable<void> {
    const recipes = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    const filtered = recipes.filter((r: Recipe) => r.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    return of(void 0).pipe(delay(100));
  }
}