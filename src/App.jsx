import './App.css'
import MainContent from './components/mainContent';
import Navbar from './components/navbar';
import SideMenu from './sidemenu/sidemenu';
import chatIcon from './assets/react.svg';
import IconButton from './components/chatbot/iconButton';
import useStore from './store/globalStore';
import ChatWindow from './components/chatbot/chatWindow';

function App() {
  const { openChatbot, chatbotVisible } = useStore();

  const handleChatClick = () => {
    openChatbot();
  }

  return (
    <>
      <Navbar />
      <div className="app-container">
        <SideMenu />
        <MainContent />
        {chatbotVisible && <ChatWindow />}
        <IconButton icon={chatIcon} onClick={handleChatClick} />
      </div>
    </>
  )
}

export default App
