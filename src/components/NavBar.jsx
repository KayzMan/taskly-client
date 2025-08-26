import { Link as RouterLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUser } from "../context/UserContext";
import { API_BASE_URL } from "../util";
import { Flex, Box, Spacer, Link, Image, Menu, Portal } from "@chakra-ui/react";

export default function NavBar() {
  const { user, updateUser } = useUser();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/signout`, {
        credentials: "include",
      });
      const { message } = await res.json();
      toast.success(message);
      updateUser(null);
      navigate("/");
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <Box as={"nav"} bg={"red.50"}>
      <Flex minWidth={"max-content"} alignItems={"center"} p={"12px"} maxWidth={"7xl"} m={"0 auto"}>
        {/* left side */}
        <Box p={"2"}>
          <Link as={RouterLink} fontSize={"lg"} fontWeight={"bold"} to={"/"}>
            Taskly
          </Link>
        </Box>

        <Spacer />

        {/* right side */}
        <Box>
          {user ? (
            <Menu.Root>
              <Menu.Trigger asChild>
                <Image boxSize={"40px"} borderRadius={"full"} src={user.avatar} alt={user.username} />
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content>
                    {/* profile menu item */}
                    <Menu.Item asChild value="profile">
                      <a href="/profile">Profile</a>
                    </Menu.Item>

                    {/* tasks menu item */}
                    <Menu.Item asChild value="tasks">
                      <a href="/tasks">Tasks</a>
                    </Menu.Item>

                    {/* sign out button */}
                    <Menu.Item onClick={handleSignOut}>Sign Out</Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
          ) : (
            <Link as={RouterLink} to="/signin">
              Sign In
            </Link>
          )}
        </Box>
      </Flex>
    </Box>
  );
}
