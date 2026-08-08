import { Router, type IRouter } from "express";
import { ContactFormRequest, ContactFormResponse } from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router: IRouter = Router();

router.post("/contact", (req, res) => {
  const result = ContactFormRequest.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      ok: false,
      message: result.error.issues.map((i) => i.message).join(", "),
    });
    return;
  }

  const { name, email, message } = result.data;

  // Log the submission server-side (replace with email/CRM integration later)
  logger.info({ name, email, messageLength: message.length }, "Contact form submission received");

  const response = ContactFormResponse.parse({
    ok: true,
    message: "Thanks for reaching out! I'll get back to you within 24 hours.",
  });

  res.status(200).json(response);
});

export default router;
