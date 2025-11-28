import "./App.css";
import WindowBar from "../components/windowBar";

function App() {
  return (
    <div className="app">
      {/* Conteúdo principal */}
      <div className="main-content">
        <div className="home-content">
          <h1>Windows Portfolio</h1>
          <p>Desenvolvedor Full Stack</p>
          <button>Explorar Projetos</button>
        </div>
      </div>

      {/* WindowBar fixa na parte inferior */}
      <div className="taskbar">
        <WindowBar />
      </div>
    </div>
  );
}

export default App;
