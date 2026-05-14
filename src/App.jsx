import "./App.css";
import ToDoList from "./ToDoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { v4 as uuidv4 } from "uuid";
import Todoscontext from "./Todoscontext";
import { useState } from "react";
const initailTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "قراءة كتاب python + C++",
    isComleted: false,
  },
  {
    id: uuidv4(),
    title: "تلخيص المحاضرة",
    details: "تلخيص المحاضرة وقت قياسي ",
    isComleted: false,
  },
  {
    id: uuidv4(),
    title: "الصلاة",
    details: "صلاة الخمس فروض",
    isComleted: false,
  },
];
function App() {
  const [todos, setTodos] = useState(initailTodos);
  const theme = createTheme({
    typography: {
      fontFamily: ["tarek"],
    },
    palette: {
      primary: {
        main: "#dd2c00",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#191b1f",
          height: "100vh",
          direction: "rtl",
        }}
      >
        <Todoscontext.Provider value={{ todos, setTodos }}>
          <ToDoList />
        </Todoscontext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
