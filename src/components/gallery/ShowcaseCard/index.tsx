/**
 * Adapted from Trainer Demo Deploy's Fluent UI ShowcaseCard and Panel.
 * Copyright (c) Microsoft Corporation. Licensed under the MIT License.
 */
import React from 'react';
import { Card, Button } from '@fluentui/react-components';
import { Panel, PanelType, ThemeProvider } from '@fluentui/react';
import { useBoolean } from '@fluentui/react-hooks';
import { useColorMode } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type { Recipe } from '../../../data/recipes';
import { isKitchenTip, isProduct } from '../../../data/recipes';
import ShowcaseCardPanel from '../ShowcaseCardPanel';

export default function ShowcaseCard({ recipe }: { recipe: Recipe }): JSX.Element {
  const [isOpen, { setTrue: openPanel, setFalse: dismissPanel }] = useBoolean(false);
  const { colorMode } = useColorMode();
  const previewUrl = useBaseUrl(recipe.preview || '');
  const theme = colorMode === 'dark'
    ? { semanticColors: { bodyBackground: '#272923', bodyText: '#f5f0e7' } }
    : { semanticColors: { bodyBackground: '#fffdf8', bodyText: '#302e27' } };
  return (
    <>
    <Card className={`recipe-card${isProduct(recipe) ? ' product-card' : ''}`} onClick={openPanel}>
      <div className="recipe-image-wrap">
        {recipe.preview ? <img className="recipe-preview" src={previewUrl} alt="" loading="lazy" /> : <div className="recipe-placeholder" aria-hidden="true">✳</div>}
        <span className="recipe-category">{recipe.tags.join(' · ')}</span>
      </div>
      <div className="recipe-card-body">
        <p className="recipe-meta">{isProduct(recipe) ? 'FROM THE PANTRY' : isKitchenTip(recipe) ? 'KITCHEN KNOW-HOW' : <>{recipe.time} MIN <span aria-hidden="true">·</span> {recipe.servings}</>}</p>
        <h3>{recipe.title}</h3>
        <p className="recipe-description">{recipe.description}</p>
        <Button className="recipe-action" appearance="subtle" onClick={(event) => { event.stopPropagation(); openPanel(); }}>{isProduct(recipe) ? 'View product' : isKitchenTip(recipe) ? 'View tips' : 'View recipe'} <span aria-hidden="true">↗</span><span className="sr-only">: {recipe.title}</span></Button>
      </div>
    </Card>
      <ThemeProvider theme={theme}>
        <Panel className="recipe-details-panel" headerText={recipe.title} isLightDismiss isOpen={isOpen} onDismiss={dismissPanel} closeButtonAriaLabel="Close recipe" type={PanelType.medium}>
          <ShowcaseCardPanel recipe={recipe} />
        </Panel>
      </ThemeProvider>
    </>
  );
}
