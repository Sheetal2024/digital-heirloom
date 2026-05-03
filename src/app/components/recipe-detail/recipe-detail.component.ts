import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService, Recipe } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.css']
})
export class RecipeDetailComponent implements OnInit {
  recipe: Recipe | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.recipeService.getRecipe(id).subscribe({
        next: (recipe) => {
          this.recipe = recipe;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.router.navigate(['/']);
        }
      });
    } else {
      this.router.navigate(['/']);
    }
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  getMoodEmoji(mood: string): string {
    const emojis: any = {
      'Comforting': '🫂',
      'Celebratory': '🎉',
      'Nostalgic': '📖',
      'Adventurous': '🚀',
      'Healing': '💚'
    };
    return emojis[mood] || '🍽️';
  }

  deleteRecipe() {
    if (confirm('Delete this recipe?')) {
      this.recipeService.deleteRecipe(this.recipe!.id).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}