import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router';
import ArticlesPage from './pages/ArticlesPage';
import { ARTICLES_DATA } from "./components/constants";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Routes>
          <Route path="/articles" element={<ArticlesPage articles={ARTICLES_DATA}/>}></Route>
        </Routes>
      </header>
    </div>
  );
}

export default App;
