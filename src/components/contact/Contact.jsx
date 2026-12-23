import { Box, Button, Typography } from "@mui/material";
import BoxCard from "../UI/BoxCard";
import { contact } from "../../index";

const Contact = () => {
  return (
    <BoxCard id="contact">
      <Typography
        variant="h3"
        sx={{ textAlign: "center", fontWeight: "bold", marginBottom: "40px" }}
      >
        {contact.title}
      </Typography>
      <Typography variant="body1" align="center" sx={{ mb: 2 }}>
        {contact.message}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          width: "100%",
          maxWidth: "600px",
          mx: "auto",
          mt: 4,
        }}
      >
        <Button
          variant="contained"
          color="primary"
          component="a"
          href="mailto:tanurdellal@gmail.com"
          sx={{ flex: 1 }}
        >
          Email Tanur
        </Button>
        <Button
          variant="outlined"
          color="primary"
          component="a"
          href="https://github.com/TanurDellal"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ flex: 1 }}
        >
          View GitHub Profile
        </Button>
      </Box>
    </BoxCard>
  );
};

export default Contact;
