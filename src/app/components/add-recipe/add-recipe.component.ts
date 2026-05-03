import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-add-recipe',
  templateUrl: './add-recipe.component.html',
  styleUrls: ['./add-recipe.component.css']
})
export class AddRecipeComponent {
  recipe = {
    name: '',
    creator: '',
    mood: 'Comforting',
    storyRating: 3,
    story: '',
    ingredients: [''],
    steps: [''],
    prepTime: '',
    cookTime: '',
    dateAdded: new Date().toISOString().split('T')[0]
  };

  moods = ['Comforting', 'Celebratory', 'Nostalgic', 'Adventurous', 'Healing'];

  constructor(
    private recipeService: RecipeService,
    private router: Router
  ) {}

  updateRating(value: number) {
    this.recipe.storyRating = value;
  }

  addIngredient() {
    this.recipe.ingredients = [...this.recipe.ingredients, ''];
  }

  removeIngredient(index: number) {
    this.recipe.ingredients = this.recipe.ingredients.filter((_, i) => i !== index);
    if (this.recipe.ingredients.length === 0) {
      this.recipe.ingredients = [''];
    }
  }

  addStep() {
    this.recipe.steps = [...this.recipe.steps, ''];
  }

  removeStep(index: number) {
    this.recipe.steps = this.recipe.steps.filter((_, i) => i !== index);
    if (this.recipe.steps.length === 0) {
      this.recipe.steps = [''];
    }
  }

  trackByIndex(index: number, item: any) {
    return index;
  }

  onSubmit() {
    const recipeToSave = {
      ...this.recipe,
      ingredients: this.recipe.ingredients.filter(i => i && i.trim()),
      steps: this.recipe.steps.filter(s => s && s.trim())
    };

    this.recipeService.addRecipe(recipeToSave).subscribe({
      next: () => {
        alert('Recipe saved successfully!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error saving recipe');
      }
    });
  }
}