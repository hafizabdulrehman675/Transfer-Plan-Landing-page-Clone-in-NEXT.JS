// "use client";
import { Stack, Typography } from "@mui/material";
import TransferWithConfidenceSection from "./_components/transferWithConfidenceSection";
import CreateYourTransferPlanSection from "./_components/createYourTransferPlanSection";
import HowOurAiSection from "./_components/howOurAiSection";
import Footer from "./_components/footer";

function Page() {
  return (
    <Stack>
      <TransferWithConfidenceSection />
      <CreateYourTransferPlanSection />
      <HowOurAiSection />
      <Footer />
    </Stack>
  );
}

export default Page;
