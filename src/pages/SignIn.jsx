import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Input, Button, Text, Box, Flex, Heading, Stack, Field } from "@chakra-ui/react";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../util";
import { useUser } from "../context/UserContext";

export default function SignIn() {
  const navigate = useNavigate();
  const { updateUser } = useUser();
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm();

  const doSubmit = async (values) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.status === 200) {
        toast.success("Sign In Successful");
        updateUser(data);
        navigate("/profile");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <Box p={"3"} maxW={"lg"} mx={"auto"}>
      {/* heading */}
      <Heading as={"h1"} textAlign={"center"} fontSize={"3xl"} fontWeight={"semibold"} my={"7"}>
        Enter Your Credentials
      </Heading>

      {/* form */}
      <form onSubmit={handleSubmit(doSubmit)}>
        <Stack gap={"4"}>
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

          {/* submit button */}
          <Button type="submit" loading={isSubmitting} colorPalette={"teal"} textTransform={"uppercase"}>
            Sign In
          </Button>
        </Stack>
      </form>

      <Flex gap={"2"} mt={"5"}>
        <Text>Don't have an account?</Text>
        <Link to={"/signup"}>
          <Text as={"span"} color={"blue.400"}>
            Sign up
          </Text>
        </Link>
      </Flex>
    </Box>
  );
}
