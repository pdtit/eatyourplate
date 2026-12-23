/**
 * Adapted from Trainer Demo Deploy's Markdown guide component.
 * Copyright (c) Microsoft Corporation. Licensed under the MIT License.
 */
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';

type State = { status: 'loading' } | { status: 'ready'; content: string } | { status: 'error'; message: string };

type PrintDetails = {
  title: string;
  section: string;
  metadata: string;
  websitePath: string;
};

export default function ShowcaseDemoGuide({ url, folderUrl, printDetails }: { url: string; folderUrl: string; printDetails?: PrintDetails }): JSX.Element {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading' });
    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load ${url} (HTTP ${response.status}).`);
        return response.text();
      })
      .then((content) => setState({ status: 'ready', content }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setState({ status: 'error', message: error instanceof Error ? error.message : 'Could not load recipe details.' });
        }
      });
    return () => controller.abort();
  }, [url]);

  if (state.status === 'loading') return <p role="status">Loading recipe details…</p>;
  if (state.status === 'error') return <p role="alert">{state.message}</p>;
  const markdown = (
      <ReactMarkdown components={{ a: ({ href, children }) => (
        <a href={href} target={href?.startsWith('https://') ? '_blank' : undefined} rel={href?.startsWith('https://') ? 'noopener noreferrer' : undefined}>{children}</a>
      ) }} urlTransform={(value) => {
        const safe = defaultUrlTransform(value);
        if (!safe) return '';
        return new URL(safe, new URL(folderUrl, window.location.origin)).href;
      }}>{state.content}</ReactMarkdown>
  );
  const websiteUrl = printDetails ? new URL(printDetails.websitePath, window.location.origin).href : '';
  return (
    <>
    {printDetails && <button type="button" className="recipe-print-button" onClick={() => window.print()}>Print {printDetails.section.toLowerCase()}</button>}
    <div className="recipe-markdown">
      {markdown}
    </div>
    {printDetails && createPortal(
      <article className="recipe-print-sheet" aria-hidden="true">
        <header>
          <p className="print-brand">Eat Your Plate</p>
          <h1>{printDetails.title}</h1>
          <p>{printDetails.metadata}</p>
        </header>
        <div className="print-content">{markdown}</div>
        <footer className="recipe-print-footer">
          <a href={websiteUrl}>{websiteUrl}</a>
          <span>© {new Date().getFullYear()} Eat Your Plate. All rights reserved.</span>
        </footer>
      </article>,
      document.body,
    )}
    </>
  );
}
