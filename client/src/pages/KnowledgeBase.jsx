import { useState } from "react";
// Import the custom hook to access shared article data
import { useArticles } from "../context/ArticleContext";
// Import Link to navigate between pages without reloading
import { Link, useNavigate } from "react-router-dom";
// Import the article creation form
import CreateArticleForm from "../components/CreateArticleForm";
function KnowledgeBase() {
  // Used to navigate to individual article pages
  const navigate = useNavigate();

  // Controls whether the create article form is visible
  const [showCreateForm, setShowCreateForm] = useState(false);
  // Get the shared article list from ArticleContext
  const { articles, setArticles } = useArticles();
  // Store the search input entered by the user
  const [search, setSearch] = useState("");

  // Store the currently selected category
  const [category, setCategory] = useState("all");
  // Handle the creation of a new article
  function handleCreateArticle(newArticle) {
    // Add the new article to the beginning of the shared article list
    setArticles((previousArticles) => [newArticle, ...previousArticles]);

    // Close the creation form
    setShowCreateForm(false);

    // Navigate to the newly created article
    navigate(`/knowledge-base/${newArticle.id}`);
  }
  // Extract unique categories from the article data
  // Set removes duplicate category names
  const categories = [...new Set(articles.map((article) => article.category))];

  // Filter articles according to the search text and selected category
  const filteredArticles = articles.filter((article) => {
    // Check whether the title or category contains the search text
    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.category.toLowerCase().includes(search.toLowerCase());

    // Check whether the article belongs to the selected category
    const matchesCategory = category === "all" || article.category === category;

    // Display an article only when both conditions are satisfied
    return matchesSearch && matchesCategory;
  });

  return (
    // Main container for the Knowledge Base page
    <div className="dashboard-content">
      {/* Page heading and description */}
      <div className="page-heading">
        <div>
          <h1>Knowledge Base</h1>
          <p>Create and manage helpful articles for your customers.</p>
        </div>

        {/* Open the article creation form */}
        <button
          className="primary-button"
          onClick={() => setShowCreateForm(true)}
        >
          + Create Article
        </button>
      </div>

      {/* Show either the creation form or the article directory */}
      {showCreateForm ? (
        <CreateArticleForm
          onCreate={handleCreateArticle}
          onCancel={() => setShowCreateForm(false)}
        />
      ) : (
        <>
          {/* Search and category filter section */}
          <div className="ticket-filters">
            <input
              type="search"
              className="search-input"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="filter-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Categories</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Display the article count */}
          <div className="ticket-count">
            Showing {filteredArticles.length} of {articles.length} articles
          </div>

          {/* Article table */}
          <div className="tickets-section">
            <div className="section-heading">
              <div>
                <h2>All Articles</h2>
                <p>Manage your customer support knowledge and documentation.</p>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Article Title</th>
                    <th>Category</th>
                    <th>Author</th>
                    <th>Status</th>
                    <th>Last Updated</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredArticles.length > 0 ? (
                    filteredArticles.map((article) => (
                      <tr key={article.id}>
                        <td>
                          <Link to={`/knowledge-base/${article.id}`}>
                            {article.title}
                          </Link>
                        </td>
                        <td>{article.category}</td>
                        <td>{article.author}</td>
                        <td>
                          <span
                            className={`status-badge ${article.status.toLowerCase()}`}
                          >
                            {article.status}
                          </span>
                        </td>
                        <td>{article.updatedAt}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5">No articles found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Export the component so App.jsx can render it
export default KnowledgeBase;
