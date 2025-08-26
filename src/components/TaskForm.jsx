import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useForm, Controller } from "react-hook-form";
import { API_BASE_URL } from "../util";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Stack, Flex, Input, Button, Field, NativeSelect, InputGroup } from "@chakra-ui/react";

export default function TaskForm({ type, task }) {
  const {
    handleSubmit,
    register,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues:
      type === "update"
        ? {
            ...task,
            due: task.due ? new Date(task.due) : "",
          }
        : {},
  });
  const navigate = useNavigate();

  const doSubmit = async (values) => {
    if (type === "create") {
      const res = await fetch(`${API_BASE_URL}/tasks/create`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const response = await res.json();
      if (res.status === 200) {
        toast.success(`New Task Created: ${values.name}`);
        navigate(`/tasks/${response.insertedId}`);
      } else {
        toast.error(response.message);
      }
    }

    if (type === "update") {
      delete values._id;
      const res = await fetch(`${API_BASE_URL}/tasks/${task._id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const response = await res.json();
      if (res.status === 200) {
        toast.success(`Task Update: ${values.name}`);
        navigate(`/tasks/${task._id}`);
      } else {
        toast.error(response.message);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(doSubmit)}>
      <Stack direction={{ base: "column", md: "row" }} gap={"4"}>
        {/* first layout */}
        {/* task name and description */}
        <Flex direction={"column"} flex={"1"} gap={"4"}>
          {/* task name */}
          <Field.Root required invalid={errors.name}>
            <Input
              id="name"
              type="text"
              placeholder="Task Name"
              {...register("name", { required: "Task Name is required" })}
            />
            <Field.ErrorText>{errors.name && errors.name.message}</Field.ErrorText>
            {errors.name && <Field.ErrorIcon />}
          </Field.Root>

          {/* task description */}
          <Field.Root required invalid={errors.description}>
            <Input
              id="description"
              type="text"
              placeholder="Task Description"
              {...register("description", { required: "Task Description is required" })}
            />
            <Field.ErrorText>{errors.description && errors.description.message}</Field.ErrorText>
            {errors.description && <Field.ErrorIcon />}
          </Field.Root>
        </Flex>

        {/* second layout */}
        {/* task priority, status, due date, and submit button. */}
        <Flex direction={"column"} flex={"1"} gap={"4"}>
          <Stack direction={{ base: "column", md: "row" }} gap={"4"}>
            <Flex direction={"column"} flex={"1"} gap={"4"}>
              {/*  */}
            </Flex>

            {/* task priority and status */}
            <Flex direction={"column"} flex={"1"} gap={"4"}>
              {/* task priority */}
              <Field.Root invalid={errors.priority} required>
                <NativeSelect.Root>
                  <NativeSelect.Field
                    placeholder="Priority"
                    {...register("priority", { required: "Priority is required" })}
                  >
                    <option value="urgent">Urgent</option>
                    <option value="not urgent">Not Urgent</option>
                  </NativeSelect.Field>
                </NativeSelect.Root>
                <Field.ErrorText>{errors.priority && errors.priority.message}</Field.ErrorText>
              </Field.Root>

              {/* task status */}
              <Field.Root invalid={errors.status} required>
                <NativeSelect.Root>
                  <NativeSelect.Field
                    placeholder="status"
                    {...register("status", { required: "Status is required" })}
                  >
                    <option value="open">Open</option>
                    <option value="done">Done</option>
                  </NativeSelect.Field>
                </NativeSelect.Root>
                <Field.ErrorText>{errors.status && errors.status.message}</Field.ErrorText>
              </Field.Root>

              {/* task due date */}
              <Field.Root
                style={{
                  ".react-datepicker-wrapper": {
                    width: "100%",
                  },
                }}
              >
                <Controller
                  control={control}
                  name="due"
                  render={({ field }) => (
                    <DatePicker
                      id="due"
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      placeholderText="Due Date (Optional)"
                      showTimeInput
                      showIcon
                      showMonthDropdown
                      showYearDropdown
                      dateFormat="MM/dd/yyyy h:mm aa"
                      timeInputLabel="Time:"
                    />
                  )}
                />
              </Field.Root>

              {/* submit button */}
              <Button type="submit" loading={isSubmitting} colorPalette={"teal"} textTransform={"uppercase"}>
                Submit
              </Button>
            </Flex>
          </Stack>
        </Flex>
      </Stack>
    </form>
  );
}
