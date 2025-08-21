import { styled } from "@mui/material";

interface SPAContainerProps {
  open: boolean;
}

const SPAContainer = styled("div")(({ open }: SPAContainerProps) => ({
  width: "100%",
  height: "100%",
  display: open ? "block" : "none",
  //   backgroundColor: theme.palette.background.default,
}));

export default SPAContainer;
