import { createContext, useContext, useState } from "react";

// Import the initial sample articles
import initialArticles from "../data/articles";

// Create a context to share article data across components
const ArticleContext = createContext();

// Provider makes the article data available to the application
export function ArticleProvider({ children }) {
  // Store articles in shared React state
  const [articles, setArticles] = useState(initialArticles);

  return (
    <ArticleContext.Provider value={{ articles, setArticles }}>
      {children}
    </ArticleContext.Provider>
  );
}

// Custom hook allows components to access article data easily
export function useArticles() {
  return useContext(ArticleContext);
}
