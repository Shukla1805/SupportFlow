import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

// Import the edit article form
import EditArticleForm from "../components/EditArticleForm";

// Import the shared article context
import { useArticles } from "../context/ArticleContext";

function ArticleDetails() {
  // Get the article ID from the URL
  const { articleId } = useParams();

  // Used to navigate back to the Knowledge Base
  const navigate = useNavigate();

  // Get the latest shared article list and update function
  const { articles, setArticles } = useArticles();

  // Control whether the edit form is visible
  const [isEditing, setIsEditing] = useState(false);

  // Control whether the delete confirmation is visible
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

  // Find the article using its ID
  const article = articles.find((item) => item.id === Number(articleId));

  // Update the selected article in shared application state
  function handleUpdateArticle(updatedArticle) {
    // Replace only the article that was edited
    setArticles((previousArticles) =>
      previousArticles.map((item) =>
        item.id === updatedArticle.id ? updatedArticle : item,
      ),
    );

    // Close the edit form after saving
    setIsEditing(false);
  }

  // Delete the current article from shared application state
  function handleDeleteArticle() {
    // Remove the selected article from the article list
    setArticles((previousArticles) =>
      previousArticles.filter((item) => item.id !== article.id),
    );

    // Navigate back to the Knowledge Base directory
    navigate("/knowledge-base");
  }

  // Display an error if the article does not exist
  if (!article) {
    return (
      <div className="dashboard-content">
        <h2>Article not found</h2>

        <button
          className="secondary-button"
          onClick={() => navigate("/knowledge-base")}
        >
          Back to Knowledge Base
        </button>
      </div>
    );
  }

  return (
    // Main container for the article details page
    <div className="dashboard-content">
      {/* Page heading and navigation */}
      <div className="page-heading">
        <div>
          <button
            className="secondary-button"
            onClick={() => navigate("/knowledge-base")}
          >
            ← Back to Knowledge Base
          </button>

          <h1 style={{ marginTop: "18px" }}>{article.title}</h1>

          <p>Knowledge Base Article</p>
        </div>

        {/* Show article actions when not editing */}
        {!isEditing && (
          <div className="article-actions">
            {/* Open the edit form */}
            <button
              className="primary-button"
              onClick={() => setIsEditing(true)}
            >
              Edit Article
            </button>

            {/* Ask for confirmation before deleting */}
            <button
              className="delete-button"
              onClick={() => setShowDeleteConfirmation(true)}
            >
              Delete Article
            </button>
          </div>
        )}
      </div>

      {/* Display delete confirmation before removing an article */}
      {showDeleteConfirmation && (
        <div className="tickets-section">
          <h2>Delete Article?</h2>

          <p>
            Are you sure you want to delete "{article.title}"? This action
            cannot be undone.
          </p>

          <div className="form-actions">
            {/* Cancel deletion */}
            <button
              className="secondary-button"
              onClick={() => setShowDeleteConfirmation(false)}
            >
              Cancel
            </button>

            {/* Confirm deletion */}
            <button className="delete-button" onClick={handleDeleteArticle}>
              Yes, Delete
            </button>
          </div>
        </div>
      )}
      {/* Show the edit form or the article information */}
      {isEditing ? (
        // Display the edit form
        <EditArticleForm
          article={article}
          onUpdate={handleUpdateArticle}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <>
          {/* Display article information */}
          <div className="tickets-section">
            <div className="section-heading">
              <div>
                <h2>Article Information</h2>
                <p>Details about this knowledge base article.</p>
              </div>
            </div>

            <div className="ticket-details-grid">
              <div>
                <label>Article Title</label>
                <p>{article.title}</p>
              </div>

              <div>
                <label>Category</label>
                <p>{article.category}</p>
              </div>

              <div>
                <label>Author</label>
                <p>{article.author}</p>
              </div>

              <div>
                <label>Status</label>
                <p>{article.status}</p>
              </div>

              <div>
                <label>Last Updated</label>
                <p>{article.updatedAt}</p>
              </div>
            </div>
          </div>

          {/* Display the complete article content */}
          <div className="tickets-section" style={{ marginTop: "20px" }}>
            <div className="section-heading">
              <div>
                <h2>Article Content</h2>
                <p>Full content of this knowledge base article.</p>
              </div>
            </div>

            <div className="article-content">
              <p>{article.content}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Export the component
export default ArticleDetails;
