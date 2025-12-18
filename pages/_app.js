import '../styles/globals.css';

/**
 * Custom App component to inject global styles. Next.js will use
 * this component to initialise all pages. We simply forward all
 * props to the page component. The import of `globals.css` here
 * ensures that Tailwind CSS styles are applied across the site.
 */

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}