import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Login from './components/Login';
import Home from './components/Home';
import CameraScanner from './components/CameraScanner';
import Wallet from './components/Wallet';
import Leaderboard from './components/Leaderboard';
import Navigation from './components/Navigation';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div style={{ padding: '20px', textAlign: 'center' }}>Something went wrong.</div>;
    }
    return this.props.children;
  }
}

const PrivateRoute = ({ component: Component, ...rest }) => {
  const isAuthenticated = localStorage.getItem('user') !== null;
  
  return (
    <Route
      {...rest}
      render={props =>
        isAuthenticated ? (
          <>
            <Navigation />
            <div className="content-container">
              <Component {...props} />
            </div>
          </>
        ) : (
          <Redirect to="/" />
        )
      }
    />
  );
};

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Switch>
            <Route exact path="/" component={Login} />
            <PrivateRoute path="/home" component={Home} />
            <PrivateRoute path="/scanner" component={CameraScanner} />
            <PrivateRoute path="/wallet" component={Wallet} />
            <PrivateRoute path="/leaderboard" component={Leaderboard} />
          </Switch>
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;