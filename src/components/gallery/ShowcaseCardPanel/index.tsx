/**
 * Adapted from Trainer Demo Deploy's tabbed ShowcaseCardPanel.
 * Copyright (c) Microsoft Corporation. Licensed under the MIT License.
 */
import React from 'react';
import { Pivot, PivotItem } from '@fluentui/react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type { Recipe } from '../../../data/recipes';
import { isKitchenTip, isProduct } from '../../../data/recipes';
import ShowcaseDemoGuide from '../ShowcaseDemoGuide';

export default function ShowcaseCardPanel({ recipe }: { recipe: Recipe }): JSX.Element {
  const baseUrl = useBaseUrl('/');
  const previewUrl = useBaseUrl(recipe.preview || '');
  const folderUrl = `${baseUrl}${recipe.path}/`;
  const { siteConfig } = useDocusaurusContext();
  const repository = siteConfig.customFields.recipeRepositoryUrl as string;
  const branch = siteConfig.customFields.recipeRepositoryBranch as string;
  const sourceUrl = repository
    ? `${repository}/tree/${encodeURIComponent(branch)}/static/${recipe.path.split('/').map(encodeURIComponent).join('/')}`
    : '';
  const printDetails = {
    title: recipe.title,
    metadata: `${recipe.time} minutes · ${recipe.servings}`,
    websitePath: baseUrl,
  };
  return (
    <div className={`recipe-panel${isProduct(recipe) ? ' product-panel' : ''}`}>
      {recipe.preview && <img className="panel-preview" src={previewUrl} alt="" />}
      <p className="panel-description">{recipe.description}</p>
      <p className="panel-meta">{!isKitchenTip(recipe) && !isProduct(recipe) && <>{recipe.time} minutes <span aria-hidden="true">·</span> {recipe.servings} <span aria-hidden="true">·</span> </>}{recipe.tags.join(', ')}</p>
      {sourceUrl && <p className="panel-source"><a href={sourceUrl} target="_blank" rel="noopener noreferrer">View recipe folder on GitHub ↗</a></p>}
      <Pivot aria-label="Recipe details">
        {isProduct(recipe) ? <PivotItem headerText="Product details">
          <ShowcaseDemoGuide url={`${folderUrl}product.md`} folderUrl={folderUrl} />
        </PivotItem> : isKitchenTip(recipe) ? <PivotItem headerText="Kitchen Tips">
          <ShowcaseDemoGuide url={`${folderUrl}tips.md`} folderUrl={folderUrl} />
        </PivotItem> : [
        <PivotItem key="ingredients" headerText="Ingredients">
          <ShowcaseDemoGuide url={`${folderUrl}ingredients.md`} folderUrl={folderUrl} printDetails={{ ...printDetails, section: 'Ingredients' }} />
        </PivotItem>,
        <PivotItem key="instructions" headerText="Instructions">
          <ShowcaseDemoGuide url={`${folderUrl}instructions.md`} folderUrl={folderUrl} printDetails={{ ...printDetails, section: 'Instructions' }} />
        </PivotItem>
        ]}
      </Pivot>
    </div>
  );
}
