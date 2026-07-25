import { serve } from "inngest/next";
import { inngest } from "@/inngest-client/client";
import { helloWorld, indexRepository, generateReview } from "@/inngest-client/functions";

export const { GET, POST, PUT } = serve({
    client: inngest,
    functions: [
        helloWorld,
        indexRepository,
        generateReview,
    ],
});