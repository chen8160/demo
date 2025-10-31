import './sidemenu.css';
import Data from '../data/documents';
import useStore from '../store/globalStore';

function SideMenu() {
    const selectedDocument = useStore((state) => state.selectedDocument);
    const setSelectedDocument = useStore((state) => state.setSelectedDocument);

    return (
        <aside className="sidemenu">
            <ul>
                {Object.keys(Data).map((key) => (
                    <li key={key} onClick={() => setSelectedDocument(key)} className={selectedDocument === key ? 'selected' : ''}>
                        {key}
                    </li>
                ))}
            </ul>
        </aside>
    );
}

export default SideMenu;
