import { useState } from "react";

// Form component receives two functions from its parent:
// onCreate saves the new article, and onCancel closes the form.
function CreateArticleForm({ onCreate, onCancel }) {
  // Store each field's value independently
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("John Doe");
  const [status, setStatus] = useState("Draft");

  // Handle form submission
  function handleSubmit(e) {
    // Prevent the browser from reloading the page
    e.preventDefault();

    // Create a new article object using the entered information
    const newArticle = {
      // Generate a unique ID for the new article
      id: Date.now(),

      // Remove unnecessary spaces from text fields
      title: title.trim(),
      category: category.trim(),
      content: content.trim(),
      author: author.trim(),

      // Store the selected publication status
      status,

      // Record the current date as the last updated date
      updatedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    // Send the completed article to the parent component
    onCreate(newArticle);
  }

  return (
    // Main container for the article creation form
    <div className="tickets-section create-article-section">
      {/* Form heading */}
      <div className="section-heading">
        <div>
          <h2>Create New Article</h2>
          <p>Add a helpful article to your company's knowledge base.</p>
        </div>
      </div>

      {/* Article creation form */}
      <form className="create-ticket-form" onSubmit={handleSubmit}>
        {/* Article title field */}
        <div className="form-group">
          <label>Article Title</label>
          <input
            type="text"
            placeholder="Enter article title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Article category field */}
        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            placeholder="Enter article category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>

        {/* Article content field */}
        <div className="form-group full-width">
          <label>Article Content</label>
          <textarea
            rows="7"
            placeholder="Write the complete article here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        {/* Author field */}
        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        {/* Publication status field */}
        <div className="form-group">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        {/* Form action buttons */}
        <div className="form-actions">
          {/* Close the form without creating an article */}
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>

          {/* Submit the article */}
          <button type="submit" className="primary-button">
            Create Article
          </button>
        </div>
      </form>
    </div>
  );
}

// Export the component so KnowledgeBase.jsx can use it
export default CreateArticleForm;
