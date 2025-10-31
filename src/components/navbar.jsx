import './navbar.css';
import reactLogo from '../assets/react.svg';
import useStore from '../store/globalStore';

function Navbar() {
    const searchQuery = useStore((state) => state.searchQuery);
    const setSearchQuery = useStore((state) => state.setSearchQuery);
    const reset = useStore((state) => state.reset);

    return (
        <nav className="navbar">
            <img src={reactLogo} className="logo" alt="logo" onClick={reset} />
            <div className="search">
                <input type="text" placeholder='Search...' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
        </nav>
    );
}

export default Navbar;