import { API_BASE_URL } from "../util";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Box, Heading, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { BsChevronLeft } from "react-icons/bs";
import toast from "react-hot-toast";

import TaskForm from "../components/TaskForm";
import UpdateTaskSkeleton from "../_skeletons/UpdateTaskSkeleton";

export default function UpdateTask() {
  const [task, setTask] = useState();
  const { taskId } = useParams();

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        credentials: "include",
      });

      if (res.status !== 200) {
        toast.error(res.statusText);
      }

      const data = await res.json();
      setTask(data);
    };

    fetchTask();
  }, []);

  if (!task) {
    return <UpdateTaskSkeleton />;
  }

  return (
    <Box p="3" maxW={"4xl"} mx={"auto"}>
      {/* back button */}
      <Link
        as={RouterLink}
        to={`/tasks/${task._id}`}
        color={"teal"}
        _hover={{ textDecor: "none" }}
        display={"flex"}
        alignItems={"center"}
      >
        <BsChevronLeft /> {task.name}
      </Link>

      {/* heading */}
      <Heading as={"h1"} fontSize={"3xl"} fontWeight={"semibold"} textAlign={"center"} my={"7"}>
        Update Task
      </Heading>

      <TaskForm type={"update"} task={task} />
    </Box>
  );
}
