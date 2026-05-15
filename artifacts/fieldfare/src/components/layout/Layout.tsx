import React from 'react';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { EntryQuestionnaire } from '../questionnaires/EntryQuestionnaire';
import { ExitQuestionnaire } from '../questionnaires/ExitQuestionnaire';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <EntryQuestionnaire />
      <Nav />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <ExitQuestionnaire />
    </div>
  );
}
