import { validate } from "deep-email-validator";

export type EmailValidationResult = {
  ok: boolean;
  message?: string;
  reason?: string;
};

/**
 * Checks that an email is likely real (format, domain MX, not disposable,
 * and when possible SMTP mailbox existence) — without sending a confirmation
 * email to the user.
 *
 * Server-side only.
 */
export async function validateRealEmail(
  email: string
): Promise<EmailValidationResult> {
  const normalized = email.trim().toLowerCase();

  if (!normalized) {
    return { ok: false, message: "Email wajib diisi." };
  }

  const result = await validate({
    email: normalized,
    sender: "noreply@isonorm.app",
    validateRegex: true,
    validateMx: true,
    validateTypo: true,
    validateDisposable: true,
    validateSMTP: true,
  });

  if (result.valid) {
    return { ok: true };
  }

  const reason = result.reason ?? "unknown";
  const validators = result.validators;

  const invalidEmailMessage = "Harus memakai email yang valid.";

  // Typo hint e.g. gmaill.com → gmail.com
  if (reason === "typo") {
    const suggestion = validators?.typo?.reason;
    return {
      ok: false,
      reason: "typo",
      message:
        typeof suggestion === "string" && suggestion.includes("@")
          ? `Harus memakai email yang valid. Maksudnya ${suggestion}?`
          : invalidEmailMessage,
    };
  }

  if (reason === "disposable") {
    return {
      ok: false,
      reason: "disposable",
      message: invalidEmailMessage,
    };
  }

  if (reason === "regex") {
    return {
      ok: false,
      reason: "regex",
      message: invalidEmailMessage,
    };
  }

  if (reason === "mx") {
    return {
      ok: false,
      reason: "mx",
      message: invalidEmailMessage,
    };
  }

  if (reason === "smtp") {
    const smtpReason = (
      validators?.smtp?.reason ?? ""
    ).toLowerCase();

    // Hard reject: mailbox does not exist
    if (
      smtpReason.includes("mailbox not found") ||
      smtpReason.includes("user unknown") ||
      smtpReason.includes("does not exist") ||
      smtpReason.includes("no such user") ||
      smtpReason.includes("invalid recipient") ||
      smtpReason.includes("recipient rejected")
    ) {
      return {
        ok: false,
        reason: "smtp",
        message: invalidEmailMessage,
      };
    }

    // Soft fail (timeout / provider blocks SMTP probe): trust MX if present
    if (validators?.mx?.valid) {
      return { ok: true };
    }

    return {
      ok: false,
      reason: "smtp",
      message: invalidEmailMessage,
    };
  }

  return {
    ok: false,
    reason,
    message: invalidEmailMessage,
  };
}
