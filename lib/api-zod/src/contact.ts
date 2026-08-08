import * as zod from "zod";

export const ContactFormRequest = zod.object({
  name: zod.string().min(1, "Name is required").max(100),
  email: zod.string().email("A valid email is required"),
  message: zod.string().min(10, "Message must be at least 10 characters").max(5000),
});

export const ContactFormResponse = zod.object({
  ok: zod.boolean(),
  message: zod.string(),
});

export type ContactFormRequestType = zod.infer<typeof ContactFormRequest>;
export type ContactFormResponseType = zod.infer<typeof ContactFormResponse>;
