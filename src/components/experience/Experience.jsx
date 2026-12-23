import BoxCard from "../UI/BoxCard";
import { experiences } from "../..";
import { Box, Typography } from "@mui/material";
import PaperCard from "../UI/PaperCard";
const Experience = () => {
  return (
    <BoxCard id="experience">
      <Typography
        variant="h3"
        sx={{ textAlign: "center", fontWeight: "bold", marginBottom: "40px" }}
      >
        {experiences.title}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          width: "100%",
        }}
      >
        {experiences.list.map((exp, index) => (
          <PaperCard key={index}>
            <Typography
              variant="h5"
              sx={{ fontWeight: "bold", marginBottom: "10px" }}
            >
              {exp.title}
            </Typography>

            <Typography variant="body2" sx={{ marginBottom: "10px" }}>
              {exp.info}
            </Typography>
            <ul className="list">
              {exp.details.map((det, index) => (
                <li key={index}>
                  <Typography variant="body2">{det}</Typography>
                </li>
              ))}
            </ul>
          </PaperCard>
        ))}
      </Box>
    </BoxCard>
  );
};

export default Experience;
