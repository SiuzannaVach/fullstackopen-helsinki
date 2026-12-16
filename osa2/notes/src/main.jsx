import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import axios from "axios";

axios.get("http://localhost:3001/notes").then((response) => {
  const notes = response.data;
  console.log(notes);

  ReactDOM.createRoot(document.getElementById("root")).render(
    <App notes={notes} />,
  );
});
