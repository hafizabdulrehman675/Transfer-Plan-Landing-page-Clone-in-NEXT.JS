"use client";
import { Button, Stack, Typography } from "@mui/material";
import YourCommunityCollege from "./yourCommunityCollege";
import TargetTransferColleges from "./targetTransferColleges";
import IntendedMajor from "./intendedMajor";
import { useState } from "react";

function CreateYourTransferPlanSection() {
  const [generateTransfer, setGenerateTransfer] = useState({
    communityCollege: false,
    transferCollege: false,
    intendedMajor: false,
  });
  const isAllSelected = Object.values(generateTransfer).every(Boolean);
  return (
    <Stack
      direction="column"
      sx={{ bgcolor: "#131c2e", p: "6rem", alignItems: "center" }}
    >
      <Typography
        variant="body2"
        sx={{
          fontSize: "3.6rem",
          fontWeight: 700,
          lineHeight: "4rem",
          py: "1rem",
          background: "linear-gradient(to right, #60a5fa, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block", // required for background-clip to work
        }}
      >
        Create Your Transfer Plan
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontSize: "2rem",
          color: "#cbd5e1",
          fontWeight: "400",
          lineHeight: "2.8rem",
          textAlign: "center",
          pb: "4rem",
        }}
      >
        Generate a personalized semester-by-semester roadmap to your dream
        university
      </Typography>
      <Stack
        sx={{
          bgcolor: "#1e293b80",
          border: ".1rem solid #334155",
          p: "3.2rem",
          borderRadius: "1.2rem",
          minWidth: "89.6rem",
          maxWidth: "89.6rem",
        }}
      >
        <YourCommunityCollege
          generateTransfer={generateTransfer}
          setGenerateTransfer={setGenerateTransfer}
        />
        <TargetTransferColleges
          generateTransfer={generateTransfer}
          setGenerateTransfer={setGenerateTransfer}
        />
        <IntendedMajor
          generateTransfer={generateTransfer}
          setGenerateTransfer={setGenerateTransfer}
        />
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(to right, #60a5fa, #8b5cf6)",
            color: "#f8fafc",
            fontSize: "1.4rem",
            textTransform: "none",
            py: ".8rem",
            px: "3.4rem",
            borderRadius: "0.6rem",
            //   boxShadow: "0 4px 14px rgba(0, 0, 0, 0.1)",
            boxShadow: "none",
            transition: "0.3s",
            "&:hover": {
              background: "linear-gradient(to right, #4f9efc, #7c3aed)",
            },
            gap: "1rem",
            mt: "3rem",
            opacity: !isAllSelected ? 0.7 : 1,
          }}
          disabled={!isAllSelected}
        >
          Generate Transfer Plan
        </Button>
      </Stack>
    </Stack>
  );
}

export default CreateYourTransferPlanSection;
