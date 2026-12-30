import { useState } from "react";

// Receive the existing article and functions to update or cancel editing
function EditArticleForm({ article, onUpdate, onCancel }) {
  // Initialize form fields with the existing article information
  const [title, setTitle] = useState(article.title);
  const [category, setCategory] = useState(article.category);
  const [content, setContent] = useState(article.content);
  const [author, setAuthor] = useState(article.author);
  const [status, setStatus] = useState(article.status);

  // Handle form submission
  function handleSubmit(e) {
    // Prevent the browser from reloading the page
    e.preventDefault();

    // Create an updated article object
    const updatedArticle = {
      ...article, // Preserve the existing article ID and other properties

      // Replace the old values with the edited values
      title: title.trim(),
      category: category.trim(),
      content: content.trim(),
      author: author.trim(),
      status,

      // Update the last modified date
      updatedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    // Send the updated article to the parent component
    onUpdate(updatedArticle);
  }

  return (
    // Main container for the edit form
    <div className="tickets-section create-article-section">
      {/* Form heading */}
      <div className="section-heading">
        <div>
          <h2>Edit Article</h2>
          <p>Update the information in this knowledge base article.</p>
        </div>
      </div>

      {/* Article editing form */}
      <form className="create-ticket-form" onSubmit={handleSubmit}>
        {/* Article title */}
        <div className="form-group">
          <label>Article Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter article title"
            required
          />
        </div>

        {/* Article category */}
        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter article category"
            required
          />
        </div>

        {/* Article content */}
        <div className="form-group full-width">
          <label>Article Content</label>
          <textarea
            rows="7"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write the article content"
            required
          />
        </div>

        {/* Article author */}
        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        {/* Article publication status */}
        <div className="form-group">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        {/* Form action buttons */}
        <div className="form-actions">
          {/* Cancel editing without saving changes */}
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>

          {/* Submit the updated article */}
          <button type="submit" className="primary-button">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

// Export the component
export default EditArticleForm;
