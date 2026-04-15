import ApiForm from "./components/ApiForm";
import ApiResult from "./components/ApiResult";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="wrapper">
        <h1>API Explorer</h1>
        <ApiForm />
        <ApiResult />
      </div>
    </div>
  );
}

export default App;