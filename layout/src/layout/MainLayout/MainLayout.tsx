import { Box, ThemeProvider, Typography } from "@mui/material";
import Header from "./components/header/Header";
import { useEffect, useState } from "react";
import SPAContainer from "../SPAContainer";

const MainContainer = () => {
  const [currentSPA, setCurrentSPA] = useState<string>(
    window.location.pathname
  );

  useEffect(() => {
    window.addEventListener("popstate", handleUrlChange);
    window.addEventListener("load", handleUrlChange);
    window.dispatchEvent(new Event("popstate"));
  }, []);

  const handleUrlChange = () => {
    setCurrentSPA(window.location.pathname);
  };

  return (
    <Box sx={{ width: "100dvw", height: "100dvh" }}>
      {/* Header */}
      <Box>
        <Header />
      </Box>
      {/* Content */}
      <Box>
        <SPAContainer
          id="single-spa-application:@vutiendat3601/ssho-dashboard"
          open={currentSPA === "/"}
        ></SPAContainer>
        <Typography component="h2">Main Content</Typography>
      </Box>
    </Box>
  );
};

export default MainContainer;
