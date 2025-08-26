import { useState, useEffect } from "react";
import { useUser } from "../context/UserContext";
import { API_BASE_URL } from "../util";
import { Link, useSearchParams } from "react-router-dom";
import { Badge, Box, Button, Flex, Heading, NativeSelect, Table } from "@chakra-ui/react";
import toast from "react-hot-toast";
import { BsArrowUp } from "react-icons/bs";

import Pagination from "../components/pagination";
import TasksSkeleton from "../_skeletons/TasksSkeleton";

export default function Tasks() {
  const { user } = useUser();
  const [tasks, setTasks] = useState();

  const [searchParams, setSearchParams] = useSearchParams();
  const [itemCount, setItemCount] = useState(0);
  const page = parseInt(searchParams.get("page")) || 1;

  useEffect(() => {
    const fetchTasks = async () => {
      const query = searchParams.size ? "?" + searchParams.toString() : "";

      const res = await fetch(`${API_BASE_URL}/tasks/user/${user._id}${query}`, {
        credentials: "include",
      });

      if (res.status === 401) {
        toast.error(`Sorry, ${res.statusText}`);
      }

      const { tasks, taskCount } = await res.json();
      setTasks(tasks);
      setItemCount(taskCount);
    };

    fetchTasks();
  }, [searchParams]);

  const handleStatusFilter = (e) => {
    const value = e.target.value;
    if (value) {
      searchParams.set("status", value);
    } else {
      searchParams.delete("status");
    }
    setSearchParams(searchParams);
  };

  const handlePriorityFilter = (e) => {
    const value = e.target.value;
    if (value) {
      searchParams.set("priority", value);
    } else {
      searchParams.delete("priority");
    }
    setSearchParams(searchParams);
  };

  const handleOrderBy = (value) => {
    searchParams.set("orderBy", value);
    setSearchParams(searchParams);
  };

  if (!tasks) {
    return <TasksSkeleton />;
  }
  return (
    <Box p={"5"} maxW={"3lg"} mx={"auto"}>
      {/* heading */}
      <Heading as={"h1"} fontSize={"3xl"} fontWeight={"semibold"} textAlign={"center"} my={"7"}>
        Tasks to do
      </Heading>

      {/* dropdown for filtering tasks */}
      <Flex justify={"space-between"} mb={"3"}>
        {/* filter select */}
        <Flex gap={"4"}>
          <Box w={"100px"}>
            <NativeSelect.Root>
              <NativeSelect.Field placeholder="All" onChange={handleStatusFilter}>
                <option value={"open"}>Open</option>
                <option value={"done"}>Done</option>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Box>

          <Box w={"100px"}>
            <NativeSelect.Root>
              <NativeSelect.Field placeholder="All" onChange={handlePriorityFilter}>
                <option value={"urgent"}>Urgent</option>
                <option value={"not urgent"}>Not Urgent</option>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Box>
        </Flex>

        <Button colorPalette={"green"} textTransform={"uppercase"} fontWeight={"semibold"}>
          <Link to={"/create-task"}>Create New Task</Link>
        </Button>
      </Flex>

      {/* table */}
      <Table.Root px={"3"} border={"2px solid"} borderColor={"gray.100"}>
        {/* table header */}
        <Table.Header backgroundColor={"gray.100"}>
          <Table.Row>
            <Table.ColumnHeader>
              <Flex alignItems={"center"} onClick={() => handleOrderBy("name")} cursor={"pointer"}>
                Task {searchParams.get("orderBy") === "name" && <BsArrowUp />}
              </Flex>
            </Table.ColumnHeader>
            <Table.ColumnHeader>
              <Flex alignItems={"center"} onClick={() => handleOrderBy("priority")} cursor={"pointer"}>
                Priority {searchParams.get("orderBy") === "priority" && <BsArrowUp />}
              </Flex>
            </Table.ColumnHeader>
            <Table.ColumnHeader>
              <Flex alignItems={"center"} onClick={() => handleOrderBy("status")} cursor={"pointer"}>
                Status {searchParams.get("orderBy") === "status" && <BsArrowUp />}
              </Flex>
            </Table.ColumnHeader>
            <Table.ColumnHeader>
              <Flex alignItems={"center"} onClick={() => handleOrderBy("due")} cursor={"pointer"}>
                Due Date {searchParams.get("orderBy") === "due" && <BsArrowUp />}
              </Flex>
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        {/* table body */}
        <Table.Body>
          {tasks.map((task) => (
            <Table.Row key={task._id}>
              {/* task name */}
              <Table.Cell>
                <Link to={`/tasks/${task._id}`}>{task.name}</Link>
              </Table.Cell>

              {/* task priority */}
              <Table.Cell>
                <Badge colorPalette={task.priority === "urgent" ? "red" : "green"}>{task.priority}</Badge>
              </Table.Cell>

              {/* task status */}
              <Table.Cell>
                <Badge colorPalette={task.status === "open" ? "orange" : "green"}>{task.status}</Badge>
              </Table.Cell>

              {/* task due date */}
              <Table.Cell>{task.due ? new Date(task.due).toDateString() : ""}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      {/* pagination */}
      <Pagination itemCount={itemCount} pageSize={4} currentPage={page} />
    </Box>
  );
}
