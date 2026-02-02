import { Link } from 'react-router-dom';
import './App.css';

function App() {
    return (
        <div>
            <h1>React-Router-DOM</h1>
            <nav>
                <Link to='/about'>About</Link>
                <Link to='/users'>Users</Link>
            </nav>
        </div>
    );
}

export default App;
