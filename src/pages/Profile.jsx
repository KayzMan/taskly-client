import { useForm, Controller } from "react-hook-form";
import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { API_BASE_URL } from "../util";
import toast from "react-hot-toast";
import { Box, Heading, Input, Stack, Button, Link, Flex, Text, Field } from "@chakra-ui/react";
import { useDisclosure } from "@chakra-ui/react";

import DeleteConfirmation from "../components/DeleteConfirmation";
import { AvatarUploader } from "../components/AvatarUploader";

export default function Profile() {
  const navigate = useNavigate();
  const { open, onClose, setOpen } = useDisclosure();
  const { user, updateUser } = useUser();
  const [files, setFiles] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      avatar: user.avatar,
      username: user.username,
      email: user.email,
    },
  });

  const doSubmit = async (values) => {
    try {
      if (files.length > 0) {
        const newUrl = await handleFileUpload(files);
        if (newUrl) {
          values.avatar = newUrl;
        }
      }

      const res = await fetch(`${API_BASE_URL}/users/update/${user._id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await res.json();

      if (res.status === 200) {
        resetField("password");
        updateUser(data);
        toast.success("Profile Updated");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Profile Update Error: ", error);
    }
  };

  const handleDeleteUser = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/users/delete/${user._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await res.json();

      if (res.status === 200) {
        toast.success(data.message);
        updateUser(null);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Delete Error: ", error);
    }
  };

  const handleSignOut = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/signout`, {
        credentials: "include",
      });

      const data = await res.json();
      toast.success(data.message);
      updateUser(null);
      navigate("/");
    } catch (error) {
      toast.error(error);
    }
  };

  const handleFileUpload = async (files) => {
    const formData = new FormData();
    formData.append("image", files[0]);
    try {
      const res = await fetch(`${API_BASE_URL}/image/upload`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const response = await res.json();
      return response.imageUrl;
    } catch (error) {
      console.log(error);
      Throw(error);
    }
  };

  return (
    <Box p={"3"} maxW={"lg"} mx={"auto"}>
      {/* delete confirmation dialog */}
      <DeleteConfirmation
        alertTitle={"Delete Account"}
        handleClick={handleDeleteUser}
        open={open}
        onOpen={setOpen}
        onClose={onClose}
      />

      {/* heading */}
      <Heading as={"h1"} fontSize={"3xl"} fontWeight={"semibold"} textAlign={"center"} my={"7"}>
        Your Profile
      </Heading>

      {/* form */}
      <form onSubmit={handleSubmit(doSubmit)}>
        <Stack gap={"4"}>
          {/* avatar */}
          <Controller
            name="avatar"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <AvatarUploader onFieldChange={field.onChange} imageUrl={field.value} setFiles={setFiles} />
            )}
          />

          {/* username */}
          <Field.Root invalid={errors.username}>
            <Input
              id="username"
              type="text"
              placeholder="username"
              {...register("username", { required: "Username is required" })}
            />
            <Field.ErrorText>{errors.username && errors.username.message}</Field.ErrorText>
          </Field.Root>

          {/* email */}
          <Field.Root invalid={errors.email}>
            <Input
              id="email"
              type="text"
              placeholder="email"
              {...register("email", { required: "Email is required" })}
            />
            <Field.ErrorText>{errors.email && errors.email.message}</Field.ErrorText>
          </Field.Root>

          {/* password */}
          <Field.Root invalid={errors.password}>
            <Input
              id="password"
              type="password"
              placeholder="New password"
              {...register("password", { required: "Password is required" })}
            />
            <Field.ErrorText textColor={"orangered"}>{errors.password && errors.password.message}</Field.ErrorText>
          </Field.Root>

          {/* Submit Button */}
          <Button type="submit" loading={isSubmitting} colorPalette={"teal"} textTransform={"uppercase"}>
            Update Profile
          </Button>
        </Stack>
      </form>

      <Stack gap={"4"} mt={"5"}>
        {/* create new task button */}
        <Link
          as={RouterLink}
          to="/create-task"
          p={"2"}
          bg={"green.500"}
          rounded={"lg"}
          textTransform={"uppercase"}
          textAlign={"center"}
          color="white"
          fontWeight={"semibold"}
          _hover={{ bg: "green.600" }}
        >
          Create New Task
        </Link>

        {/* delete and sign out buttons */}
        <Flex justify={"space-between"}>
          <Text as={"span"} color={"red.600"} cursor={"pointer"} onClick={setOpen}>
            Delete Account
          </Text>
          <Text as={"span"} color={"red.600"} cursor={"pointer"} onClick={handleSignOut}>
            Sign Out
          </Text>
        </Flex>

        {/* show tasks button */}
        <Text textAlign={"center"}>
          <Link as={RouterLink} to="/tasks" color={"teal"} _hover={{ textDecor: "none" }}>
            Show Tasks
          </Link>
        </Text>
      </Stack>
    </Box>
  );
}
