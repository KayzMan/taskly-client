import { Link as RouterLink } from "react-router-dom";
import productiveSvg from "/productive.svg";
import { Box, Heading, Text, Link, Flex, Stack, Image } from "@chakra-ui/react";

export default function Home() {
  return (
    <Flex direction={{ base: "column", md: "row" }} gap={"6"} p={14} maxW={"6-xl"} mx={"auto"}>
      {/* stack */}
      <Stack flex={"1"} alignSelf={"center"}>
        {/* heading */}
        <Heading as={"h1"} fontSize={{ base: "4xl", lg: "6xl" }} fontWeight={"bold"} color={"gray.700"}>
          Make your{" "}
          <Text as={"span"} color={"gray.500"}>
            perfect
          </Text>
          <br />
          <br />
          day
        </Heading>

        {/* some below heading text */}
        <Box color={"gray.500"} pt={"8"}>
          Taskly will help you manage your day and to-do list.
          <br />
          We have a wide range of features to help you get things done.
        </Box>

        {/* get started link */}
        <Link as={RouterLink} to={"/profile"} fontWeight={"bold"} color={"blue.400"}>
          Let's get started...
        </Link>
      </Stack>

      {/* productive image */}
      <Box flex={"1"}>
        <Image src={productiveSvg} maxWidth={"400px"} alt="Productive Illustration" />
      </Box>
    </Flex>
  );
}
