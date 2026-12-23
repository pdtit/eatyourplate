import { expect, test } from '@jest/globals';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { filterRecipes, isKitchenTip, isProduct, recipes } from '../src/data/recipes';

test('filters by description and category together', () => {
  expect(filterRecipes(recipes, 'lemon', ['Fish'], null).map((recipe) => recipe.id)).toEqual(['lemon-dill-salmon']);
});

test('multiple categories are alternatives and time is inclusive', () => {
  expect(filterRecipes(recipes, '', ['Fish', 'Desserts'], 60).map((recipe) => recipe.id)).toEqual(['lemon-dill-salmon', 'sunny-lemon-loaf']);
});

test('returns no matches when filters conflict', () => {
  expect(filterRecipes(recipes, '', ['Bread'], 30)).toEqual([]);
});

test('catalog entries point to recipe files and optional previews', () => {
  expect(new Set(recipes.map((recipe) => recipe.id)).size).toBe(recipes.length);
  recipes.forEach((recipe) => {
    if (recipe.preview && !recipe.preview.startsWith('https://')) expect(existsSync(join(process.cwd(), 'static', recipe.preview))).toBe(true);
    if (isProduct(recipe)) {
      expect(existsSync(join(process.cwd(), 'static', recipe.path, 'product.md'))).toBe(true);
      return;
    }
    if (isKitchenTip(recipe)) {
      expect(existsSync(join(process.cwd(), 'static', recipe.path, 'tips.md'))).toBe(true);
      return;
    }
    ['ingredients.md', 'instructions.md'].forEach((file) => {
      expect(existsSync(join(process.cwd(), 'static', recipe.path, file))).toBe(true);
    });

    const pictures = readFileSync(join(process.cwd(), 'static', recipe.path, 'instructions.md'), 'utf8');
    const imagePaths = Array.from(pictures.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g), (match) => match[1]);
    expect(imagePaths.length).toBeGreaterThan(0);
    imagePaths.forEach((path) => {
      expect(existsSync(join(process.cwd(), 'static', recipe.path, path))).toBe(true);
    });
  });

});

test('Kitchen Tips is a standalone category without cooking time', () => {
  expect(filterRecipes(recipes, '', ['Kitchen Tips'], null).map((recipe) => recipe.id)).toEqual(['a-calmer-kitchen']);
  expect(filterRecipes(recipes, '', ['Kitchen Tips'], 30)).toEqual([]);
});

test('Products can be found separately and have no cooking time', () => {
  expect(filterRecipes(recipes, "Bob's", ['Products'], null).map((recipe) => recipe.id)).toEqual(['bobs-red-mill-artisan-bread-flour']);
  expect(filterRecipes(recipes, '', ['Products'], 60)).toEqual([]);
});
