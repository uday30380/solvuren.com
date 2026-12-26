import { Header } from '../navigation/Header';
import { Footer } from './Footer';

export function Layout({ children, mainClassName = '' }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface-white text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-primary-navy focus:px-4 focus:py-2 focus:text-on-primary-navy"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className={`flex-1 ${mainClassName}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
