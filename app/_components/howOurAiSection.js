import { Box, Stack, Typography } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
export default function HowOurAiSection() {
  return (
    <Stack
      direction="column"
      sx={{
        bgcolor: "#1E293B",
        justifyContent: "center",
        alignItems: "center",
        py: "9rem",
        px: "1rem",
      }}
    >
      {" "}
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
        How Our AI Helps You Transfer
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontSize: "2rem",
          color: "#cbd5e1",
          fontWeight: "400",
          lineHeight: "2.8rem",
          textAlign: "center",
          maxWidth: "78rem",
          pt: ".8rem",
        }}
      >
        Our platform combines advanced AI with transfer expertise to guide you
        through every step of your journey
      </Typography>
      <Stack
        direction="row"
        sx={{
          flexWrap: "wrap",
          gap: "3rem",
          justifyContent: "center",
          pt: "6.5rem",
        }}
      >
        {[1, 2, 3, 4, 5, 6].map((card) => (
          <>
            <Stack
              direction="column"
              sx={{
                bgcolor: "#172032",
                p: "2.4rem",
                borderRadius: "1.6rem",
                border: ".1rem solid #334155",
                minWidth: "42rem",
                maxWidth: "42rem",
                alignItems: "start",
                "&:hover": {
                  border: ".1rem solid #295194",
                },
              }}
            >
              <Box
                sx={{
                  bgcolor: "#1B2A46",
                  p: ".9rem",
                  borderRadius: ".8rem",
                }}
              >
                <CalendarMonthIcon
                  sx={{ fontSize: "3rem", color: "#60A5FA" }}
                />
              </Box>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "2rem",
                  color: "#ffffff",
                  fontWeight: "700",
                  lineHeight: "2.8rem",
                  pt: "2rem",
                  pb: ".8rem",
                }}
              >
                AI-Powered Planning
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "1.6rem",
                  color: "#cbd5e1",
                  fontWeight: "400",
                  lineHeight: "2.4rem",
                }}
              >
                Our advanced AI analyzes transfer requirements and creates
                optimized course plans tailored to your goals.
              </Typography>
            </Stack>
          </>
        ))}
      </Stack>
    </Stack>
  );
}
