import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Input, Button, Text, Box, Flex, Heading, Stack, Field } from "@chakra-ui/react";
import toast from "react-hot-toast";

import { useUser } from "../context/UserContext.jsx";

import { API_BASE_URL } from "../util.js";

export default function SignUp() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm();

  const { updateUser } = useUser();
  const navigate = useNavigate();

  const doSubmit = async (values) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.status === 200) {
        toast.success("Sign Up Successful. You are now logged in");
        updateUser(data);
        navigate("/profile");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("Something went wrong!", error);
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <Box p={"3"} maxW={"lg"} mx={"auto"}>
      {/* heading */}
      <Heading as={"h1"} textAlign={"center"} fontSize={"3xl"} fontWeight={"semibold"} my={"7"}>
        Create an Account
      </Heading>

      {/* form */}
      <form onSubmit={handleSubmit(doSubmit)}>
        <Stack gap={"4"}>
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
              type="email"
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
              placeholder="password"
              {...register("password", { required: "Password is required" })}
            />
            <Field.ErrorText>{errors.password && errors.password.message}</Field.ErrorText>
          </Field.Root>

          {/* Submit Button */}
          <Button type="submit" loading={isSubmitting} colorPalette={"teal"} textTransform={"uppercase"}>
            Sign Up
          </Button>
        </Stack>
      </form>

      {/* flex */}
      <Flex gap={2} mt={"5"}>
        <Text>Have an account?</Text>
        <Link to={"/signin"}>
          <Text as={"span"} color={"blue.400"}>
            Sign in
          </Text>
        </Link>
      </Flex>
    </Box>
  );
}
