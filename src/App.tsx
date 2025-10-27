import React from 'react';
import { BrowserRouter as Router, Route, Switch, NavLink } from 'react-router-dom';
import Weather from './components/Weather/Weather';
import StudentList from './components/Students/StudentList';
import StudentDetail from './components/Students/StudentDetail';
import NewsList from './components/News/NewsList';
import './App.css'; // <- import stylesheet

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1 className="app-title">Bài Thực Hành 2</h1>
          <nav className="app-nav">
            <NavLink exact to="/" activeClassName="active" className="nav-link">Home</NavLink>
            <NavLink to="/weather" activeClassName="active" className="nav-link">Weather</NavLink>
            <NavLink to="/students" activeClassName="active" className="nav-link">Students</NavLink>
            <NavLink to="/news" activeClassName="active" className="nav-link">News</NavLink>
          </nav>
        </header>

        <main className="app-main">
          <div className="container">
            <Switch>
              <Route path="/weather" component={Weather} />
              <Route path="/students" exact component={StudentList} />
              <Route path="/students/:id" component={StudentDetail} />
              <Route path="/news" component={NewsList} />
              <Route path="/" exact>
                <div className="welcome-card">
                  <h2> Welcome </h2>
                </div>
              </Route>
            </Switch>
          </div>
        </main>

        <footer className="app-footer">
          <p>© {new Date().getFullYear()} - TH02 Project</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
