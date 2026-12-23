/**
 * Adapted from Trainer Demo Deploy's category filter sidebar.
 * Copyright (c) Microsoft Corporation. Licensed under the MIT License.
 */
import React from 'react';
import { Checkbox } from '@fluentui/react-components';
import { tags } from '../../../data/recipes';
import { toggleListItem } from '../../../utils/jsUtils';

type Props = {
  selected: string[];
  onChange: (selected: string[]) => void;
  maxTime: string;
  onTimeChange: (value: string) => void;
  onClear: () => void;
};

export default function ShowcaseLeftFilters({ selected, onChange, maxTime, onTimeChange, onClear }: Props): JSX.Element {
  return (
    <aside aria-label="Recipe filters">
      <div className="filter-title"><h2>Filters</h2><button type="button" className="clear-filters" onClick={onClear}>Clear all</button></div>
      <fieldset className="filter-group">
        <legend>Category</legend>
        {tags.map((tag) => <Checkbox key={tag} label={tag} checked={selected.includes(tag)} onChange={() => onChange(toggleListItem(selected, tag))} />)}
      </fieldset>
      <label className="time-label" htmlFor="max-time">Time to make</label>
      <select id="max-time" className="time-select" value={maxTime} onChange={(event) => onTimeChange(event.target.value)}>
        <option value="">Any time</option><option value="30">30 minutes or less</option><option value="60">1 hour or less</option>
      </select>
    </aside>
  );
}
