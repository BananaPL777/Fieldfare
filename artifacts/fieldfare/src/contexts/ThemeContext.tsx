import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { PersonaResult } from '@workspace/api-client-react';
import { SITE_CONFIG } from '../config';

type Variant = 'base' | 'morphing';

interface ThemeContextType {
  variant: Variant;
  personaTheme: PersonaResult | null;
  setPersonaTheme: (theme: PersonaResult | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getVariantFromUrl(): Variant {
  const params = new URLSearchParams(window.location.search);
  const v = params.get('variant');
  if (v === 'morphing' || v === 'base') return v;
  return SITE_CONFIG.defaultVariant;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [variant, setVariant] = useState<Variant>(getVariantFromUrl);
  const [personaTheme, setPersonaTheme] = useState<PersonaResult | null>(null);

  useEffect(() => {
    const onPopState = () => setVariant(getVariantFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const value = useMemo(() => ({ variant, personaTheme, setPersonaTheme }), [variant, personaTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <div 
        className="min-h-screen transition-colors duration-700 ease-in-out"
        style={personaTheme ? {
          '--primary': personaTheme.primaryColor || 'var(--primary)',
          '--accent': personaTheme.accentColor || 'var(--accent)',
          '--background': personaTheme.backgroundHue || 'var(--background)'
        } as React.CSSProperties : undefined}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
