import { Edit, Trash } from "lucide-react"
import { Button } from "./components/ui/button";
import { useState } from "react";


import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from "./components/ui/input";


type Todo = {
  id: number;
  task: string;
  time: string;
  status: string;
}


function App() {
  const [TodoList] = useState<Todo[]>([
    { id: 1, task: "Go to the GYM", time: "11:00", status: "to do" },
    { id: 2, task: "Buy groceries", time: "13:30", status: "in progress" },
    { id: 3, task: "Call mom", time: "15:00", status: "done" },
    { id: 4, task: "Finish project report", time: "17:00", status: "to do" },
    { id: 5, task: "Read a book", time: "19:30", status: "to do" },
    { id: 6, task: "Walk the dog", time: "08:00", status: "done" },
    { id: 7, task: "Prepare dinner", time: "20:00", status: "in progress" },
    { id: 8, task: "Check emails", time: "09:00", status: "to do" },
    { id: 9, task: "Team meeting", time: "10:30", status: "done" },
    { id: 10, task: "Plan weekend trip", time: "21:00", status: "to do" }
  ])

  return (
  <>
    <main>
      <h1 className="text-center mt-10">Todo Tabel</h1>
      <p className="text-center mt-2">This is a to-do list</p>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button className="bg-green-500 text-white py-3 px-8 rounded flex mx-auto mt-2 mb-1">Add Todo</Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-amber-50">
          <AlertDialogHeader>Add New Todo</AlertDialogHeader>
          <AlertDialogDescription>
            <form>
              <Input placeholder="Title" className="mb-3"/>
              <Input placeholder="Deadline" className="mb-3"/>
              <Input placeholder="Status" className="mb-3"/>
            </form>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Add</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogDescription>
        </AlertDialogContent>
      </AlertDialog>

      <Table className="w-[80%] my-0 mx-auto">
        <TableHeader>
          <TableRow>
            <TableHead>No</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Deadline</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {TodoList.map(todo => (
            <TodoItem todo={todo} key={todo.id}/>
          ))}
        </TableBody>

      </Table>

    </main>
  </>
  )
}


function TodoItem( {todo}: {todo: Todo} ) {
  return (
     <TableRow>
        <TableCell>{todo.id}</TableCell>
        <TableCell>{todo.task}</TableCell>
        <TableCell>{todo.time}</TableCell>
        <TableCell>{todo.status}</TableCell>
        <TableCell className="flex items-center gap-5">
          <Button className="bg-red-500 text-amber-50">
            <Trash/>
          </Button>
          <Button className="bg-black text-amber-50">
            <Edit/>
          </Button>
         </TableCell>
     </TableRow>
  )
}



export default App
