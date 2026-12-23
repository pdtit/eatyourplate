/**
 * Adapted from Trainer Demo Deploy's Docusaurus gallery.
 * Copyright (c) Microsoft Corporation. Licensed under the MIT License.
 */
import React, { useState } from 'react';
import Layout from '@theme/Layout';
import { FluentProvider, teamsDarkTheme, teamsLightTheme } from '@fluentui/react-components';
import { SearchBox } from '@fluentui/react/lib/SearchBox';
import { initializeIcons } from '@fluentui/react/lib/Icons';
import { useColorMode } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ShowcaseLeftFilters from '../components/gallery/ShowcaseLeftFilters';
import ShowcaseCard from '../components/gallery/ShowcaseCard';
import { filterRecipes, recipes } from '../data/recipes';
import styles from './styles.module.css';

initializeIcons();

function Gallery(): JSX.Element {
  const { colorMode } = useColorMode();
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [maxTime, setMaxTime] = useState('');
  const heroImage = useBaseUrl('/img/home-kitchen.webp');
  const filtered = filterRecipes(recipes, search, selectedTags, maxTime ? Number(maxTime) : null);
  const clear = () => { setSearch(''); setSelectedTags([]); setMaxTime(''); };

  return (
    <FluentProvider theme={colorMode === 'dark' ? teamsDarkTheme : teamsLightTheme}>
      <section className="recipe-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(28, 29, 21, .77) 0%, rgba(35, 33, 24, .45) 49%, rgba(35, 33, 24, .06) 100%), url("${heroImage}")` }}>
        <div className="hero-inner">
          <p className="hero-kicker">A LITTLE JOY FROM THE KITCHEN</p>
          <h1>Good food,<br /><em>made at home.</em></h1>
          <p className="hero-description">For flour-dusted counters, second helpings, and the people you love sharing them with.</p>
          <a className="hero-link" href="#recipes">Find your next favorite <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="recipe-collection" id="recipes" aria-labelledby="collection-title">
        <div className="collection-intro">
          <div>
            <p className="section-kicker">THE RECIPE COLLECTION</p>
            <h2 id="collection-title">A little something delicious<span>.</span></h2>
            <p>Comforting recipes, helpful kitchen tips, and a peek inside the pantry.</p>
          </div>
          <span className="collection-flourish" aria-hidden="true">✳</span>
        </div>
        <div className={styles.filterAndCard}>
          <div className={styles.filter}><ShowcaseLeftFilters selected={selectedTags} onChange={setSelectedTags} maxTime={maxTime} onTimeChange={setMaxTime} onClear={clear} /></div>
          <div className={styles.card}>
            <div className="results-toolbar">
              <p aria-live="polite">{filtered.length} {filtered.length === 1 ? 'idea' : 'ideas'} to explore</p>
              <SearchBox ariaLabel="Search recipes" placeholder="Search recipes..." value={search} onChange={(_, value) => setSearch(value || '')} onClear={() => setSearch('')} />
            </div>
            {filtered.length ? <div className={styles.showcaseList}>{filtered.map((recipe) => <ShowcaseCard key={recipe.id} recipe={recipe} />)}</div>
              : <div className="empty-recipes"><h3>Nothing cooking just yet.</h3><p>Try another search or clear the filters.</p><button type="button" className="clear-filters" onClick={clear}>Clear filters</button></div>}
          </div>
        </div>
      </section>
    </FluentProvider>
  );
}

export default function Showcase(): JSX.Element {
  return <Layout title="Recipe catalog" description="Browse recipes by category"><Gallery /></Layout>;
}
