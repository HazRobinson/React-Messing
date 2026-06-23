import "h8k-components/dist/h8k-components.js";
import React, { useState } from "react";
import Articles from "../components/Articles";
import "../App.css";

function ArticlesPage({ articles }) {
  const sortByVotes = (articles) => [...articles].sort((x, y) => y.upvotes - x.upvotes);

  const [data, setData] = useState(sortByVotes(articles));

  const handleMostUpvoted = () => {
    // Logic for most upvoted articles
    setData(sortByVotes(data));
  };

  const handleMostRecent = () => {
    // Logic for most recent articles
    const newDates = [...articles].sort((x, y) => new Date(y.date) - new Date(x.date));
    setData(newDates);
    
  };

  return (
    <>
      <h8k-navbar header="Sorting Articles"></h8k-navbar>
      <div className="App">
        <div className="layout-row align-items-center justify-content-center my-20 navigation">
          <label className="form-hint mb-0 text-uppercase font-weight-light">
            Sort By
          </label>
          <button
            data-testid="most-upvoted-link"
            className="small"
            onClick={handleMostUpvoted}
          >
            Most Upvoted
          </button>
          <button
            data-testid="most-recent-link"
            className="small"
            onClick={handleMostRecent}
          >
            Most Recent
          </button>
        </div>
        <Articles articles={data} />
      </div>
    </>
  );
}

export default ArticlesPage;