import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="home-conduit">
        <h1>Conduit</h1>
        <p>A place to share your Angular knowledge.</p>
      </div>
      <div className="home-loading">
        <div className="home-feed">
          <div className="home-your">
            <p className="home-your__your">Your Feed</p>
            <p className="home-your__global">Global Feed</p>
          </div>
          <div className="home-articles">
            <p>Loading articles....</p>
          </div>
        </div>
        <div className="home-tags">
          <p> Popular Tags</p>
          <p>Loading tags...</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
