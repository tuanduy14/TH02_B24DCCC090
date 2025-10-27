import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Weather from '../components/Weather/Weather';
import StudentList from '../components/Students/StudentList';
import StudentDetail from '../components/Students/StudentDetail';
import NewsList from '../components/News/NewsList';

const Routes: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/weather" component={Weather} />
                <Route exact path="/students" component={StudentList} />
                <Route path="/students/:id" component={StudentDetail} />
                <Route path="/news" component={NewsList} />
                <Route path="/" exact>
                    <h1>Welcome to the App</h1>
                </Route>
            </Switch>
        </Router>
    );
};

export default Routes;