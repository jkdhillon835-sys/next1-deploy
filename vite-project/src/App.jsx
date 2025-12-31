import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import MovieList from "./components/movieList/movieList";
import Movie from "./pages/Movie/Movie";
import Home from "./pages/Home/Home";
import Watchlist from "./pages/Watchlist/Watchlist";
import Search from "./pages/Search/Search";
import Actor from "./pages/Actor/Actor";
import Review from "./pages/Review/Review";
import Footer from "./components/Footer/Footer";
import { ThemeProvider } from "./theme/ThemeContext";
import './App.css';


const App = () => {
  return (
    <Router>
      <ThemeProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="/movies/:type" element={<MovieList />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/search" element={<Search />} />
          <Route path="/actor" element={<Actor />} />
          <Route path="/actor/:id" element={<Actor />} />
          <Route path="/reviews/:id" element={<Review />} />
        </Routes>
        <Footer />
      </ThemeProvider>
    </Router>
  );
};

export default App;






