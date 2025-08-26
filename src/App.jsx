import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ChakraProvider, defaultSystem, Box } from "@chakra-ui/react";
import { Toaster } from "react-hot-toast";

import { UserProvider } from "./context/UserContext";
import PrivateRoute from "./components/PrivateRoute";

// components...
import NavBar from "./components/NavBar";

// pages...
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";

// Tasks...
import CreateTask from "./pages/CreateTask";
import UpdateTask from "./pages/UpdateTask";
import Tasks from "./pages/Tasks";
import SingleTask from "./pages/SingleTask";

function App() {
  return (
    <UserProvider>
      <ChakraProvider value={defaultSystem}>
        <BrowserRouter>
          {/* navbar and toast */}
          <NavBar />
          <Toaster position="bottom-right" />

          {/* all routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />

            {/* protected routes - only accessed by signed in user. */}
            <Route element={<PrivateRoute />}>
              <Route path="/profile" element={<Profile />} />
              <Route path="/create-task" element={<CreateTask />} />
              <Route path="/update-task/:taskId" element={<UpdateTask />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/tasks/:taskId" element={<SingleTask />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ChakraProvider>
    </UserProvider>
  );
}

export default App;
