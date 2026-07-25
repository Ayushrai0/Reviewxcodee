import { inngest } from "@/inngest-client/client";

export { indexRepository } from "./index-repository";
export { generateReview } from "./generate-review";

export const helloWorld = inngest.createFunction(
  {
    id: "hello-world",
    triggers: [{ event: "test/hello.world" }],
  },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");

    return {
      message: `Hello ${event.data.email}!`,
    };
  }
);