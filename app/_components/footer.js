import { Button, Stack, Typography } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
export default function Footer() {
  return (
    <Stack
      direction="column"
      sx={{ bgcolor: "#0F172A", py: "4rem", alignItems: "center", pb: "6rem" }}
    >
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
        Transfer Plan
      </Typography>
      <Typography
        variant="body2"
        sx={{
          fontSize: "1.6rem",
          color: "#cbd5e1",
          fontWeight: "400",
          lineHeight: "2.4rem",
          maxWidth: "48.4rem",
          textAlign: "center",
          pb: "3rem",
          pt: "1rem",
        }}
      >
        AI-powered transfer planning to help community college students navigate
        their path to top universities.
      </Typography>
      <Button
        variant="contained"
        sx={{
          bgcolor: "#182C53",
          color: "#93c5fd",
          fontSize: "1.4rem",
          textTransform: "none",
          py: ".8rem",
          px: "1.8rem",
          border: ".1rem solid #224683",
          borderRadius: "0.6rem",
          //   boxShadow: "0 4px 14px rgba(0, 0, 0, 0.1)",
          boxShadow: "none",
          transition: "0.3s",
          "&:hover": {
            bgcolor: "#1c3767",
          },
          gap: ".4rem",
        }}
        startIcon={<EmailIcon sx={{ fontSize: "1rem", color: "#93c5fd" }} />}
      >
        Contact Us
      </Button>
    </Stack>
  );
}
