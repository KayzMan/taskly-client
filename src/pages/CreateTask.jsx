import TaskForm from "../components/TaskForm";
import { Box, Heading, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { BsChevronLeft } from "react-icons/bs";

export default function CreateTask() {
  return (
    <Box p={"3"} maxW={"4xl"} mx={"auto"}>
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
      <Heading as={"h1"} fontSize={"3xl"} fontWeight={"semibold"} textAlign={"center"} my={"7"}>
        Create a New Task
      </Heading>

      {/* task form */}
      <TaskForm type={"create"} />
    </Box>
  );
}
