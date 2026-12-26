import { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent';
import { subscribeSiteContent } from '../firebase/content';

const SiteContentContext = createContext({
  content: DEFAULT_SITE_CONTENT,
  loaded: false,
  docExists: {},
  error: null,
});

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT);
  const [loaded, setLoaded] = useState(false);
  const [docExists, setDocExists] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeSiteContent(
      (nextContent, meta) => {
        setContent(nextContent);
        setDocExists(meta?.docExists || {});
        setError(null);
        setLoaded(true);
      },
      (err) => {
        // Public site continues rendering defaults gracefully if Firestore rules aren't deployed yet
        setError(err);
        setLoaded(true);
      }
    );
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  return (
    <SiteContentContext.Provider value={{ content, loaded, docExists, error }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
