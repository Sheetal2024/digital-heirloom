import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RecipeService, Recipe } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit {
  recipes: Recipe[] = [];
  filteredRecipes: Recipe[] = [];
  selectedMood: string = 'all';
  searchTerm: string = '';
  moods = ['All', 'Comforting', 'Celebratory', 'Nostalgic', 'Adventurous', 'Healing'];

  constructor(
    private recipeService: RecipeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadRecipes();
  }

  loadRecipes() {
    this.recipeService.getRecipes().subscribe(recipes => {
      this.recipes = recipes;
      this.applyFilters();
    });
  }

  applyFilters() {
    this.filteredRecipes = this.recipes.filter(recipe => {
      const matchesMood = this.selectedMood === 'all' || recipe.mood === this.selectedMood;
      const matchesSearch = this.searchTerm === '' || 
        recipe.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        recipe.creator.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (recipe.story && recipe.story.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      return matchesMood && matchesSearch;
    });
  }

  onMoodChange(mood: string) {
    this.selectedMood = mood === 'All' ? 'all' : mood;
    this.applyFilters();
  }

  onSearchChange() {
    this.applyFilters();
  }

  clearSearch() {
    this.searchTerm = '';
    this.applyFilters();
  }

  viewRecipe(id: number) {
    this.router.navigate(['/recipe', id]);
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

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}