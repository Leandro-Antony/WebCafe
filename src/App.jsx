import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home.jsx";
import { LogSign } from "./pages/LogSign.jsx";
import { Menu } from "./pages/Menu.jsx";

import "./global/styles.css"
import "./global/coolors.css"

function App() {
  
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/logsign" element={<LogSign />}></Route>
      <Route path="/menu" element={<Menu />}></Route>
    </Routes>
    </>
    
);
}

export default App
