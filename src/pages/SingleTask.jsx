import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "../util";
import { Badge, Box, Flex, Heading, Stack, Text, Link, Card, useDisclosure } from "@chakra-ui/react";
import { BsChevronLeft } from "react-icons/bs";
import toast from "react-hot-toast";

import DeleteConfirmation from "../components/DeleteConfirmation";
import SingleTaskSkeleton from "../_skeletons/SingleTaskSkeleton";

export default function SingleTask() {
  const [task, setTask] = useState();
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { open, setOpen, onClose } = useDisclosure();

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        credentials: "include",
      });
      const data = await res.json();
      setTask(data);
    };

    fetchTask();
  }, []);

  const handleDeleteTask = async () => {
    const res = await fetch(`${API_BASE_URL}/tasks/${task._id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await res.json();
    if (res.status === 200) {
      toast.success(data.message);
      navigate("/tasks");
    } else {
      toast.error(data.message);
    }
  };

  if (!task) {
    return <SingleTaskSkeleton />;
  }

  return (
    <Box p={"3"} maxW={"lg"} mx={"auto"}>
      {/* back button */}
      <Link
        as={RouterLink}
        to={"/tasks"}
        color={"teal"}
        _hover={{ textDecor: "none" }}
        display={"flex"}
        alignItems={"center"}
      >
        <BsChevronLeft /> All Tasks
      </Link>

      {/* heading */}
      <Heading fontSize={"3xl"} fontWeight={"semibold"} textAlign={"center"} my={"7"}>
        {task.name}
      </Heading>

      {/* task status and due date */}
      <Stack direction={"row"}>
        <Badge fontSize={"md"} colorPalette={task.status === "open" ? "orange" : "green"}>
          {task.status}
        </Badge>
        {task.due && <Text>{new Date(task.due).toLocaleDateString()}</Text>}
      </Stack>

      {/* task description */}
      <Card.Root mt={"4"} border={"1px solid"} borderColor={"gray.200"}>
        <Card.Body>
          <Card.Description>
            <Text>{task.description}</Text>
          </Card.Description>
        </Card.Body>
      </Card.Root>

      {/* delete and edit task buttons */}
      <Flex justify={"space-between"} mt={"5"}>
        <Text as={"span"} color={"red.600"} cursor={"pointer"} onClick={setOpen}>
          Delete Task
        </Text>
        <Link as={RouterLink} to={`/update-task/${task._id}`} color={"teal"} _hover={{ textDecor: "none" }}>
          Edit Task
        </Link>
      </Flex>

      <DeleteConfirmation
        alertTitle={"Delete Task"}
        handleClick={handleDeleteTask}
        open={open}
        onOpen={setOpen}
        onClose={onClose}
      />
    </Box>
  );
}
