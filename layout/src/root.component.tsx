import MainLayout from "./layout/MainLayout/MainLayout";

import { ThemeProvider } from "@mui/material";
import { useState } from "react";
import { defaultTheme } from "./theme/theme";

interface RootProps {}

export default function Root(props: RootProps) {
  const [theme, setTheme] = useState(defaultTheme);
  return (
    <ThemeProvider theme={theme}>
      <MainLayout />
    </ThemeProvider>
  );
}
