/**
 * Adapted from Trainer Demo Deploy's src/data/users.tsx.
 * Copyright (c) Microsoft Corporation. Licensed under the MIT License.
 */
import catalog from '../../static/recipes.json';
import { sortBy } from '../utils/jsUtils';

export type Recipe = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  time?: number;
  servings?: string;
  path: string;
  preview?: string;
};

export const recipes: Recipe[] = sortBy(catalog, (recipe) => recipe.title.toLowerCase());
export const tags = Array.from(new Set(recipes.flatMap((recipe) => recipe.tags))).sort();

export function isKitchenTip(recipe: Recipe): boolean {
  return recipe.tags.includes('Kitchen Tips');
}

export function isProduct(recipe: Recipe): boolean {
  return recipe.tags.includes('Products');
}

export function filterRecipes(items: Recipe[], search: string, selectedTags: string[], maxTime: number | null): Recipe[] {
  const query = search.trim().toLowerCase();
  return items.filter((recipe) =>
    (!query || `${recipe.title} ${recipe.description}`.toLowerCase().includes(query)) &&
    (!selectedTags.length || selectedTags.some((tag) => recipe.tags.includes(tag))) &&
    (maxTime === null || (recipe.time !== undefined && recipe.time <= maxTime)),
  );
}
