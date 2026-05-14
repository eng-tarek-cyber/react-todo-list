import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import "./App.css";
import Todoscontext from "./Todoscontext";
import { useContext, useState } from "react";

function Todo({ todo }) {
  const [open, setOpen] = useState(false);
  const [showupdateDialog, setShowupdateDialog] = useState(false);
  const [updatetodo, setUpdatetodo] = useState({
    title: todo.title,
    details: todo.details,
  });
  const { todos, setTodos } = useContext(Todoscontext);
  function handleDeleteClick(id) {
    const updatedTodos = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos)); // حفظ التغيير

    handleDeleteDialogClose(); // نقفل الموديل بعد الحذف
  }
  function handleupdateClick() {
    const updatetodos = todos.map((e) => {
      if (e.id == todo.id) {
        return {
          ...e, // استخدم e لضمان عدم فقدان خصائص أخرى مثل isComleted
          title: updatetodo.title,
          details: updatetodo.details,
        };
      } else {
        return e;
      }
    });
    setTodos(updatetodos);
    localStorage.setItem("todos", JSON.stringify(updatetodos)); // حفظ التغيير

    setShowupdateDialog(false);
  }
  function handlechckClick() {
    const updatedEditTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isComleted = !t.isComleted;
      }
      return t;
    });
    setTodos(updatedEditTodos);
    localStorage.setItem("todos", JSON.stringify(updatedEditTodos)); // حفظ التغيير
  }
  function handleShowModel() {
    setOpen(true);
  }
  function handleShowupdateModel() {
    setShowupdateDialog(true);
  }
  function handleDeleteDialogClose() {
    setOpen(false);
  }
  function handleupdateclose() {
    setShowupdateDialog(false);
  }

  return (
    <>
      {/* // {Delete Model} // */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleDeleteDialogClose}
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متأكد من رغبتك في حذف المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleDeleteDialogClose}>
            اغلاق{" "}
          </Button>
          <Button onClick={() => handleDeleteClick(todo.id)}>
            نعم قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/* // {Delete Model} // */}
      {/* // {UPDATE DIALOG} // */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handleupdateclose}
        open={showupdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">تعديل مهمة</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة"
            type="text"
            fullWidth
            variant="standard"
            value={updatetodo.title}
            onChange={(e) => {
              setUpdatetodo({ ...updatetodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            type="text"
            fullWidth
            variant="standard"
            value={updatetodo.details}
            onChange={(e) => {
              setUpdatetodo({ ...updatetodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleupdateclose}>
            اغلاق{" "}
          </Button>
          <Button onClick={() => handleupdateClick(todo.id)}>تأكيد</Button>
        </DialogActions>
      </Dialog>
      {/* // {UPDATE DIALOG} // */}
      <Card
        className="toDocard"
        sx={{
          background: "#283593",
          minWidth: "275",
          color: "#fff",
          marginTop: "10px",
        }}
      >
        <CardContent>
          <Grid container spacing={2} sx={{ height: "70px" }}>
            <Grid size={8}>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isComleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ textAlign: "right", margin: "10px" }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                alignItems: "center",
                display: "flex",
                justifyContent: "space-around",
              }}
            >
              <IconButton
                aria-label="delete"
                size="md"
                className="iconButton"
                style={{
                  color: todo.isComleted ? "#fff" : "#8bc34a",
                  background: todo.isComleted ? "#8bc34a" : "#fff",
                  border: "solid #8bc34a 3px",
                }}
                onClick={() => {
                  handlechckClick(todo.id);
                }}
              >
                <CheckIcon fontSize="inherit" />
              </IconButton>
              <IconButton
                aria-label="delete"
                size="md"
                className="iconButton"
                style={{
                  color: "#1768aa",
                  background: "#fff",
                  border: "solid #1768aa 3px",
                }}
                onClick={handleShowupdateModel}
              >
                <ModeEditOutlineOutlinedIcon fontSize="inherit" />
              </IconButton>
              <IconButton
                aria-label="delete"
                size="md"
                className="iconButton"
                style={{
                  color: "#b23c17",
                  background: "#fff",
                  border: "solid #b23c17 3px",
                }}
                onClick={() => {
                  // handleDeleteClick(todo.id);
                  handleShowModel();
                }}
              >
                <DeleteOutlineOutlinedIcon fontSize="inherit" />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}

export default Todo;
