import Container from "@mui/material/Container";
import Todo from "./Todo";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import CardContent from "@mui/material/CardContent";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";
import Button from "@mui/material/Button";
import { v4 as uuidv4 } from "uuid";
import { useState, useContext, useEffect } from "react";
import Todoscontext from "./Todoscontext";

function ToDoList() {
  const { todos, setTodos } = useContext(Todoscontext);
  const [input, setInput] = useState("");
  const [displayTodosType, setDisplayTodosType] = useState("all");

  const completedtTodos = todos.filter((e) => {
    return e.isComleted;
  });
  const notcompleted = todos.filter((e) => {
    return !e.isComleted;
  });
  function changeDisplayType(e) {
    setDisplayTodosType(e.target.value);
  }
  let todosToBeRenderd = todos;
  if (displayTodosType == "completed") {
    todosToBeRenderd = completedtTodos;
  } else if (displayTodosType == "non-completed") {
    todosToBeRenderd = notcompleted;
  }

  useEffect(() => {
    console.log("i love you tarek");
    const storageTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storageTodos);
  }, [setTodos]);

  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: input,
      details: "",
      isComleted: false,
    };
    const updatedotos = [...todos, newTodo];
    setTodos(updatedotos);
    localStorage.setItem("todos", JSON.stringify(updatedotos));
    setInput("");
  }
  const Todosjsx = todosToBeRenderd.map((item) => {
    return <Todo key={item.id} todo={item} />;
  });
  return (
    <Container maxWidth="sm">
      <Card
        sx={{
          minWidth: 270,
          textAlign: "center",
          maxHeight: "80vh",
          overflow: "scroll", // الأفضل من scroll
        }}
      >
        <CardContent>
          <Typography variant="h2" gutterBottom>
            مهامي
          </Typography>
          <Divider />
          <ToggleButtonGroup
            style={{ direction: "ltr", marginTop: "10px" }}
            value={displayTodosType}
            exclusive
            onChange={changeDisplayType}
            aria-label="text alignment"
            color="primary"
          >
            <ToggleButton value="non-completed">غير المنجز</ToggleButton>
            <ToggleButton value="completed">المنجز</ToggleButton>
            <ToggleButton value="all">الكل</ToggleButton>
          </ToggleButtonGroup>
          {Todosjsx}

          {/* {input + AddButton} */}
          <Grid container sx={{ marginTop: "20px" }} spacing={2}>
            <Grid size={8}>
              <TextField
                id="outlined-basic"
                label="عنوان المهمة"
                variant="outlined"
                sx={{ width: "100%" }}
                value={input}
                onChange={(inbuts) => {
                  setInput(inbuts.target.value);
                }}
              />
            </Grid>
            <Grid size={4}>
              <Button
                onClick={handleAddClick}
                variant="contained"
                sx={{ width: "100%", height: "100%" }}
                disabled={input.trim().length === 0}
              >
                إضافة
              </Button>
            </Grid>
          </Grid>
          {/* {input + AddButton} */}
        </CardContent>
      </Card>
    </Container>
  );
}

export default ToDoList;
