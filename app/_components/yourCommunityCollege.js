import {
  Chip,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
const colleges = [
  { name: "Saddleback College" },
  { name: "De Anza College" },
  { name: "Foothill College" },
  { name: "Santa Rosa Junior College" },
  { name: "Diablo Valley College" },
  { name: "Laney College" },
  { name: "Pasadena City College" },
  { name: "Santa Monica College" },
  { name: "Los Angeles College" },
  { name: "Mt. San Antonio College" },
];
function YourCommunityCollege({ generateTransfer, setGenerateTransfer }) {
  const [active, setActive] = useState(0);
  const [selectedCollege, setSelectedCollege] = useState("");
  const [collegeDisplay, setCollegeDisplay] = useState(false);
  const [searchCollege, setSearchCollege] = useState("");
  const handleDelete = () => {
    console.info("You clicked the delete icon.");
  };
  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(searchCollege.toLowerCase())
  );
  // const filteredColleges = colleges.filter((college) =>
  //   [...searchCollege.toLowerCase()].every((char) =>
  //     college.name.toLowerCase().includes(char)
  //   )
  // );
  return (
    <Stack id="your-community-college">
      {" "}
      <Typography
        variant="body2"
        sx={{
          fontSize: "1.4rem",
          color: "#e2e8f0",
          fontWeight: "500",
          lineHeight: "1.4rem",

          pb: collegeDisplay ? "1.4rem" : "0rem",
        }}
      >
        Your Community College
      </Typography>
      {collegeDisplay && (
        <Typography
          sx={{
            fontSize: "1.2rem",
            fontWeight: "600",
            lineHeight: "1.6rem",
            color: "#93c5fd",
            bgcolor: "#1F365B",
            px: "1.2rem",
            py: ".4rem",
            borderRadius: "5rem",
            textAlign: "start",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "start",
            width: "max-content",
            gap: ".7rem",
            "&:hover": {
              bgcolor: "#223f6f", // background on hover
            },
          }}
        >
          {selectedCollege}
          <IconButton
            onClick={() => {
              setCollegeDisplay(false);
              setGenerateTransfer((prev) => ({
                ...prev,
                communityCollege: false,
              }));
            }}
            sx={{ p: "0rem" }}
          >
            {" "}
            <ClearIcon
              sx={{ width: "1.2rem", fontWeight: "600", fill: "#93c5fd" }}
            />
          </IconButton>
        </Typography>
      )}
      <TextField
        variant="outlined"
        placeholder="Search or type a command"
        fullWidth
        value={searchCollege}
        onChange={(e) => setSearchCollege(e.target.value)}
        sx={{
          my: "1rem",
          input: {
            bgcolor: "#131d2f",
            color: "#cbcddc",
            fontSize: "1.4rem",
            lineHeight: "2rem",
            fontWeight: 400,
            px: 0,
            py: "1rem",
            "&::placeholder": {
              color: "#cbcdd3",
              opacity: 1,
            },
          },
          "& .MuiOutlinedInput-root": {
            px: "8px",
            borderRadius: "8px",
            bgcolor: "#131d2f",
            transition: "all 0.2s ease-in-out",
            "& fieldset": {
              borderColor: "#334155",
              borderWidth: "1px",
            },
            "&:hover fieldset": {
              borderColor: "#334155", // no color change on hover
            },
            "&.Mui-focused": {
              boxShadow: `
  0 0 0 2px #ffffff,
  0 0 0 4px #3b82f6
`,
            },
            "&.Mui-focused fieldset": {
              borderColor: "#334155", // show solid white border inside
              borderWidth: ".1rem",
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment sx={{ pr: "6px" }} position="start">
              <SearchIcon
                sx={{ fontSize: "2rem", mt: ".2rem", color: "#cbcdd3" }}
              />
            </InputAdornment>
          ),
        }}
      />
      <Stack
        direction="row"
        sx={{
          flexWrap: "wrap",
          p: ".4rem",
          gap: ".4rem",
          border: ".1rem solid #334155",
          borderRadius: ".6rem",
          // justifyContent: "center",
          alignItems: "center",
        }}
      >
        {filteredColleges.map((college, i) => {
          const isActive = i === active;
          return (
            <>
              <Typography
                component="button"
                variant="body2"
                sx={{
                  fontSize: "1.4rem",
                  fontWeight: "500",
                  lineHeight: "2rem",
                  color: "#bfdbfe",
                  background: isActive
                    ? "linear-gradient(to right, #60a5fa, #8b5cf6)"
                    : "#0F172A",
                  // WebkitBackgroundClip: "text",
                  // WebkitTextFillColor: "transparent",
                  // display: "inline-block", // required for background-clip to work
                  p: "1rem",
                  py: ".9rem",
                  borderRadius: ".6rem",
                  border: isActive ? "transparent" : ".1rem solid #1C3767",
                  minWidth: "27rem",
                  textAlign: "start",
                  cursor: "pointer",
                  "&:hover": {
                    background: isActive
                      ? "linear-gradient(to right, #60a5fa, #8b5cf6)"
                      : "#18284d", // no color change on hover
                  },
                  justifySelf: "start",
                  alignSelf: "start",
                }}
                onClick={() => {
                  setActive(i);
                  setSelectedCollege(college.name);
                  setCollegeDisplay(true);
                  setGenerateTransfer((prev) => ({
                    ...prev,
                    communityCollege: true,
                  }));
                }}
              >
                {college.name}
              </Typography>
            </>
          );
        })}
        {filteredColleges.length === 0 && (
          <Typography
            variant="body2"
            sx={{
              fontSize: "1.4rem",
              fontWeight: 400,
              lineHeight: "2remrem",
              py: "1rem",
              textAlign: "center",
              color: "#94a3b8",
              mx: "auto",
            }}
          >
            No community Colleges find
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

export default YourCommunityCollege;
