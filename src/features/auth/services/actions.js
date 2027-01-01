"use server";

import { postAuthBackend } from "./client";

function mapAuthResponse(ok, data, fallbackError) {
  return {
    success: Boolean(ok && data?.success),
    ...(data?.email ? { email: data.email } : {}),
    ...(data?.cooldownSeconds ? { cooldownSeconds: data.cooldownSeconds } : {}),
    ...(!ok || !data?.success ? { error: data?.error || fallbackError } : {}),
  };
}

/**
 * Requests a 6-digit registration OTP code from the Express backend.
 */
export async function requestRegisterOtpAction({ name, email, password }) {
  try {
    const { ok, data } = await postAuthBackend("/register/send-otp", {
      name,
      email,
      password,
    });
    return mapAuthResponse(ok, data, "تعذر إرسال رمز التحقق حالياً.");
  } catch {
    return {
      success: false,
      error: "تعذر الاتصال بخادم المنصة، تأكد من تشغيل الخادم الخلفي.",
    };
  }
}

/**
 * Requests a fresh registration OTP code from the Express backend.
 */
export async function resendRegisterOtpAction({ email }) {
  try {
    const { ok, data } = await postAuthBackend("/register/resend-otp", {
      email,
    });
    return mapAuthResponse(ok, data, "تعذر إعادة إرسال رمز التحقق حالياً.");
  } catch {
    return {
      success: false,
      error: "تعذر الاتصال بخادم المنصة، تأكد من تشغيل الخادم الخلفي.",
    };
  }
}

/**
 * Verifies the submitted 6-digit registration OTP code via the Express backend.
 */
export async function verifyRegisterOtpAction({ email, otp }) {
  try {
    const { ok, data } = await postAuthBackend("/register/verify-otp", {
      email,
      otp,
    });
    return mapAuthResponse(ok, data, "تعذر التحقق من الرمز حالياً.");
  } catch {
    return {
      success: false,
      error: "تعذر الاتصال بخادم المنصة، تأكد من تشغيل الخادم الخلفي.",
    };
  }
}
