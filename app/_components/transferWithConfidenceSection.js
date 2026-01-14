"use client";
import { Box, Button, Stack, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
const stats = [
  { value: "100+", text: "community colleges" },
  { value: "30+", text: "Transfer Universities" },
  { value: "90+", text: "Majors Supported" },
  { value: "500+", text: "Successful Transfers" },
];
function TransferWithConfidenceSection() {
  return (
    <Stack
      direction="column"
      sx={{ bgcolor: "#1a2451", p: "9rem", alignItems: "center" }}
    >
      <Typography
        variant="body2"
        sx={{
          fontSize: "1.6rem",
          color: "#bfdbfe",
          py: ".8rem",
          px: "2.2rem",
          bgcolor: "#1c2d62",
          border: ".1rem solid #243e7f",
          borderRadius: "5rem",
          fontWeight: "500",
        }}
      >
        AI-Powered Transfer Planning
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontSize: "6rem",
          fontWeight: 700,
          lineHeight: "6rem",
          py: "2rem",
          background: "linear-gradient(to right, #60a5fa, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block", // required for background-clip to work
        }}
      >
        Transfer with Confidence
      </Typography>

      <Typography
        variant="body2"
        sx={{
          fontSize: "2.4rem",
          color: "#cbd5e1",
          fontWeight: "400",
          lineHeight: "3.2rem",
          textAlign: "center",
          maxWidth: "76.8rem",
          pb: "4rem",
        }}
      >
        Navigate your community college journey with precision. Our AI creates
        personalized transfer plans (UC, CSU) to help you reach your dream
        university.
      </Typography>
      <Stack direction="row" sx={{ gap: "2rem" }}>
        {" "}
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(to right, #60a5fa, #8b5cf6)",
            color: "#f8fafc",
            fontSize: "1.4rem",
            textTransform: "none",
            py: "1.1rem",
            px: "3.4rem",
            borderRadius: "0.6rem",
            //   boxShadow: "0 4px 14px rgba(0, 0, 0, 0.1)",
            boxShadow: "none",
            transition: "0.3s",
            "&:hover": {
              background: "linear-gradient(to right, #4f9efc, #7c3aed)",
            },
            gap: "1rem",
          }}
          endIcon={<ArrowForwardIcon sx={{ fontSize: "1rem" }} />}
        >
          Create Your Plan
        </Button>
        <Button
          variant="contained"
          sx={{
            color: "#93c5fd",
            fontSize: "1.4rem",
            textTransform: "none",
            py: "1rem",
            px: "3.4rem",
            borderRadius: "0.6rem",
            bgcolor: "#3b82f633",
            boxShadow: "none",
            transition: "0.3s",
            border: ".1rem solid  rgba(59, 130, 246, .3)",
          }}
        >
          Learn More
        </Button>
      </Stack>
      <Stack direction="row" sx={{ gap: "4rem", pt: "6rem" }}>
        {stats.map((stat, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {" "}
            <Typography
              variant="body2"
              sx={{
                fontSize: "3rem",
                fontWeight: 700,
                lineHeight: "3.6rem",
                color: "#60a5fa",
              }}
            >
              {stat.value}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: "1.6rem",
                fontWeight: 400,
                lineHeight: "2.4rem",
                color: "#94a3b8",
              }}
            >
              {stat.text}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}

export default TransferWithConfidenceSection;
