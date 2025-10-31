import './iconButton.css';

function IconButton({ icon, onClick }) {
    return (
        <button className="icon-button" onClick={onClick}>
            <img src={icon} alt="icon" />
        </button>
    );
}
export default IconButton;