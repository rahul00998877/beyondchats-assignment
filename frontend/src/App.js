import { useEffect, useState } from "react";

function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>BeyondChats Articles</h1>

      {articles.map(article => (
        <div
          key={article._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "8px"
          }}
        >
          <h2>{article.title}</h2>

          <h4>Original Article</h4>
          <p>{article.content}</p>

          {article.isUpdated && (
            <>
              <h4>Updated Article</h4>
              <p>{article.updatedContent}</p>

              <h5>References</h5>
              <ul>
                {article.references.map((ref, i) => (
                  <li key={i}>
                    <a href={ref} target="_blank" rel="noreferrer">
                      {ref}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
