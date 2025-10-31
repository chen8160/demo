import useStore from '../store/globalStore';
import docs from '../data/documents';
import './mainContent.css';

function MainContent() {
    const selectedDocument = useStore((state) => state.selectedDocument);
    const searchQuery = useStore((state) => state.searchQuery);
    const paragraphs = docs[selectedDocument]?.filter(para =>
        para.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const highlightText = (text, query) => {
        if (!query.trim()) return text;

        const parts = text.split(new RegExp(`(${query})`, 'gi'));
        return parts.map((part, index) =>
            part.toLowerCase() === query.toLowerCase()
                ? <span className='highlight' key={index}>{part}</span>
                : part
        );
    };

    return (
        <main className="main-content">
            {paragraphs ? (
                paragraphs.map((para, index) => (
                    <p key={index}>{highlightText(para, searchQuery)}</p>
                ))
            ) : (
                <p>Please select a document to view its content.</p>
            )}
        </main>
    );
}

export default MainContent;