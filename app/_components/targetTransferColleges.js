import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import LockOutlineIcon from "@mui/icons-material/LockOutline";
import { useState } from "react";
import { TextDecreaseOutlined } from "@mui/icons-material";
const ucColleges = [
  { name: "UC Berkeley" },
  { name: "UCLA" },
  { name: "UC Davis" },
  { name: "UC Irvine" },
  { name: "UC Merced" },
  { name: "UC Riverside" },
  { name: "UC San Diego" },
  { name: "UC Santa Barbara" },
  { name: "UC Santa Cruz" },
];
const csuColleges = [
  { name: "CSU Bakersfield" },
  { name: "CSU Channel Islands" },
  { name: "CSU Chico" },
  { name: "CSU Dominguez Hills" },
  { name: "CSU East Bay" },
  { name: "CSU Fresno" },
  { name: "CSU Fullerton" },
  { name: "Cal Poly Humboldt" },
  { name: "CSU Long Beach" },
];
const systemSelectionButtons = [{ text: "UC System" }, { text: "CSU System" }];
function TargetTransferColleges({ generateTransfer, setGenerateTransfer }) {
  const [active, setActive] = useState(0);
  const [selectedCollege, setSelectedCollege] = useState("");
  const [collegeDisplay, setCollegeDisplay] = useState(false);
  const [searchCollege, setSearchCollege] = useState("");
  const [activeSystem, setActiveSystem] = useState(0);
  console.log(generateTransfer);
  const handleDelete = () => {
    console.info("You clicked the delete icon.");
  };
  const filteredUcColleges = ucColleges.filter((college) =>
    college.name.toLowerCase().includes(searchCollege.toLowerCase())
  );
  const filteredCsuColleges = csuColleges.filter((college) =>
    college.name.toLowerCase().includes(searchCollege.toLowerCase())
  );
  // const filteredColleges = colleges.filter((college) =>
  //   [...searchCollege.toLowerCase()].every((char) =>
  //     college.name.toLowerCase().includes(char)
  //   )
  // );
  return (
    <Stack id="target-transfer-college" sx={{ py: "4rem" }}>
      {" "}
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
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
          Target Transfer Colleges
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: ".8rem",
          }}
        >
          <Typography
            sx={{
              fontSize: "1.2rem",
              fontWeight: "600",
              lineHeight: "1.6rem",
              color: "#cbd5e1",
              bgcolor: "#1e293b",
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
              border: ".1rem solid #475569",
            }}
          >
            Free Plan
          </Typography>
          <Button
            variant="contained"
            sx={{
              color: "#93c5fd",
              fontSize: "1.4rem",
              textTransform: "none",
              py: ".5rem",
              px: "1.6rem",
              borderRadius: "0.6rem",
              bgcolor: "#3b82f633",
              boxShadow: "none",
              transition: "0.3s",
              border: ".1rem solid  rgba(59, 130, 246, .3)",
            }}
          >
            Upgrade
          </Button>
        </Box>
      </Stack>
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
            mb: ".8rem",
          }}
        >
          {selectedCollege}
          <IconButton
            onClick={() => {
              setCollegeDisplay(false);
              setGenerateTransfer((prev) => ({
                ...prev,
                transferCollege: false,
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
      <Typography
        variant="body2"
        sx={{
          fontSize: "1.4rem",
          color: "#fcd34d",
          fontWeight: "400",
          lineHeight: "2rem",
          display: "flex",
          alignItems: "center",
          gap: ".4rem",
        }}
      >
        <LockOutlineIcon sx={{ fontSize: "1.4rem" }} /> Free plan limited to one
        target college. Upgrade for multiple colleges.
      </Typography>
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
        sx={{ bgcolor: "#141D30", p: "1rem", borderRadius: ".96rem" }}
      >
        {systemSelectionButtons.map((btn, i) => {
          const isActiveSystem = activeSystem === i;
          return (
            <>
              <Button
                variant="contained"
                sx={{
                  background: isActiveSystem
                    ? "linear-gradient(to right, #60a5fa, #8b5cf6)"
                    : "transparent",
                  color: isActiveSystem ? "#f8fafc" : "#64748b",
                  fontSize: "1.4rem",
                  textTransform: "none",
                  fontWeight: "500",
                  py: ".6rem",
                  px: "3.4rem",
                  borderRadius: "0.6rem",
                  //   boxShadow: "0 4px 14px rgba(0, 0, 0, 0.1)",
                  boxShadow: "none",
                  transition: "0.3s",
                  "&:hover": {
                    background: isActiveSystem
                      ? "linear-gradient(to right, #4f9efc, #7c3aed)"
                      : "transparent",
                    boxShadow: "none",
                  },
                  width: "100%",
                }}
                onClick={() => setActiveSystem(i)}
              >
                {btn.text}
              </Button>
            </>
          );
        })}
      </Stack>
      <Stack
        direction="row"
        sx={{
          flexWrap: "wrap",
          p: ".4rem",
          gap: ".4rem",
          border: ".1rem solid #334155",
          borderRadius: ".96rem",
          //   justifyContent: "center",
          alignItems: "center",
        }}
      >
        {(activeSystem === 0 ? filteredUcColleges : filteredCsuColleges).map(
          (college, i) => {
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
                  }}
                  onClick={() => {
                    setActive(i);
                    setSelectedCollege(college.name);
                    setCollegeDisplay(true);
                    setGenerateTransfer((prev) => ({
                      ...prev,
                      transferCollege: true,
                    }));
                  }}
                >
                  {college.name}
                </Typography>
              </>
            );
          }
        )}
        {(activeSystem === 0
          ? filteredUcColleges.length === 0
          : filteredCsuColleges.length === 0) && (
          <Typography
            variant="body2"
            sx={{
              fontSize: "1.4rem",
              fontWeight: 400,
              lineHeight: "2remrem",
              py: "1rem",
              color: "#94a3b8",
              justifySelf: "center",
              mx: "auto",
            }}
          >
            No College find
          </Typography>
        )}
      </Stack>
    </Stack>
  );
}

export default TargetTransferColleges;
