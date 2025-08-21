import { Box, Typography } from "@mui/material";

interface RootProps {}

export default function Root(props: RootProps) {
  return (
    <Box>
      <Typography component="h1">This is Dashboard page.</Typography>
    </Box>
  );
}
