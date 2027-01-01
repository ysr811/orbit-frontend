"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { ArrowRight, Eye, EyeOff, Lock, LogOut, Mail, User } from "lucide-react";
import {
  requestRegisterOtpAction,
  resendRegisterOtpAction,
  verifyRegisterOtpAction,
} from "@/features/auth/services/actions";
import HeroOrb from "@/components/shared/HeroOrb";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Separator } from "@/components/ui/separator";

function getInitials(name, email) {
  const source = String(name || email || "").trim();
  const words = source.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "U";
  if (words.length === 1) return Array.from(words[0]).slice(0, 2).join("");
  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join(" ");
}

function LoginCard() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const isRegister = mode === "register";
  const isVerify = mode === "verify";

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setTimeout(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const switchMode = (nextMode) => {
    setError("");
    setInfo("");
    setMode(nextMode);
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setInfo("");
    setIsGoogleLoading(true);
    try {
      await signIn("google", { redirectTo: "/" });
    } catch {
      setError("تعذر بدء تسجيل الدخول عبر Google، حاول مرة أخرى.");
      setIsGoogleLoading(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const cleanEmail = email.trim();

    if (!isRegister) {
      if (!cleanEmail || !password) {
        setError("يرجى إدخال البريد الإلكتروني وكلمة المرور.");
        return;
      }

      setIsSubmitting(true);
      try {
        const res = await signIn("credentials", {
          email: cleanEmail,
          password,
          redirect: false,
        });

        if (res?.error) {
          setError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
        } else {
          router.push("/");
          router.refresh();
        }
      } catch {
        setError("تعذر تسجيل الدخول حالياً، حاول مرة أخرى.");
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await requestRegisterOtpAction({
        name,
        email: cleanEmail,
        password,
      });

      if (!res?.success) {
        setError(res?.error || "تعذر إرسال رمز التحقق.");
        if (res?.cooldownSeconds) {
          setResendCooldown(res.cooldownSeconds);
        }
        return;
      }

      setOtp("");
      setResendCooldown(res.cooldownSeconds || 45);
      setInfo(
        "تم إرسال الرمز بنجاح. إذا لم تجده تأكد من مجلد الرسائل غير المرغوب فيها (Spam)."
      );
      setMode("verify");
    } catch {
      setError("تعذر الاتصال بالخادم، حاول مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (otp.length < 6) {
      setError("يرجى إدخال رمز التحقق المكوّن من 6 أرقام.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await verifyRegisterOtpAction({
        email: email.trim(),
        otp,
      });

      if (!res?.success) {
        setError(res?.error || "رمز التحقق غير صحيح.");
        return;
      }

      if (!password) {
        setInfo("تم تأكيد حسابك بنجاح، يمكنك تسجيل الدخول الآن.");
        setOtp("");
        setMode("login");
        return;
      }

      const loginRes = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (loginRes?.error) {
        setInfo("تم تأكيد حسابك بنجاح، يمكنك تسجيل الدخول الآن.");
        setOtp("");
        setMode("login");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("تعذر التحقق من الرمز حالياً، حاول مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || isResending || isSubmitting) return;
    setError("");
    setInfo("");
    setIsResending(true);
    try {
      const res = await resendRegisterOtpAction({ email: email.trim() });
      if (!res?.success) {
        setError(res?.error || "تعذر إعادة إرسال الرمز.");
        if (res?.cooldownSeconds) {
          setResendCooldown(res.cooldownSeconds);
        }
        return;
      }
      setOtp("");
      setResendCooldown(res.cooldownSeconds || 45);
      setInfo(
        "تم إرسال رمز جديد بنجاح. إذا لم تجده تأكد من مجلد الرسائل غير المرغوب فيها (Spam)."
      );
    } catch {
      setError("تعذر إعادة إرسال الرمز حالياً.");
    } finally {
      setIsResending(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut({ redirect: false });
      router.refresh();
    } finally {
      setIsSigningOut(false);
    }
  };

  if (status === "authenticated" && session?.user) {
    return (
      <Card className="w-full max-w-md p-6 sm:p-8 md:p-9 rounded-3xl bg-white gap-6">
        <div className="flex flex-col items-center text-center gap-3">
          <Avatar className="size-16">
            <AvatarImage
              src={session.user.image || ""}
              alt={session.user.name || ""}
            />
            <AvatarFallback colorKey={session.user.email}>
              {getInitials(session.user.name, session.user.email)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              {session.user.name || "مرحباً بك"}
            </h1>
            <p dir="ltr" className="text-xs sm:text-sm text-muted-foreground">
              {session.user.email}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            size="lg"
            fullWidth
            className="font-bold"
            render={<Link href="/" />}
          >
            المتابعة إلى الرئيسية
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            fullWidth
            icon={LogOut}
            loading={isSigningOut}
            onClick={handleSignOut}
          >
            تسجيل الخروج
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md p-6 sm:p-8 md:p-9 rounded-3xl bg-white gap-6">
      {isVerify ? (
        <>
          <div className="flex flex-col items-center text-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              التحقق من البريد الإلكتروني
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              أدخل رمز التحقق المكوّن من 6 أرقام المرسل إلى{" "}
              <span dir="ltr" className="font-semibold text-foreground">
                {email || "name@example.com"}
              </span>
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 p-3 text-center text-xs sm:text-sm font-semibold text-destructive"
            >
              {error}
            </p>
          )}

          {info && (
            <p
              role="status"
              className="rounded-xl bg-primary/10 p-3 text-center text-xs sm:text-sm font-semibold text-primary"
            >
              {info}
            </p>
          )}

          <form
            onSubmit={handleVerifySubmit}
            className="flex flex-col items-center gap-5"
            noValidate
          >
            <InputOTP
              maxLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              value={otp}
              onChange={setOtp}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>

            <Button
              type="submit"
              variant="default"
              size="lg"
              fullWidth
              className="font-bold"
              loading={isSubmitting}
              disabled={otp.length < 6 || isResending}
            >
              تأكيد الحساب
            </Button>
          </form>

          <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground">
            <Button
              type="button"
              variant="link"
              size="sm"
              className="px-0 h-auto font-bold"
              loading={isResending}
              disabled={resendCooldown > 0 || isSubmitting}
              onClick={handleResendOtp}
            >
              {resendCooldown > 0
                ? `إعادة إرسال الرمز (${resendCooldown}ث)`
                : "إعادة إرسال الرمز"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={isSubmitting || isResending}
              onClick={() => {
                setOtp("");
                switchMode("register");
              }}
            >
              تعديل البريد
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col items-center text-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              {isRegister ? "إنشاء حساب جديد" : "تسجيل الدخول"}
            </h1>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 p-3 text-center text-xs sm:text-sm font-semibold text-destructive"
            >
              {error}
            </p>
          )}

          {info && (
            <p
              role="status"
              className="rounded-xl bg-primary/10 p-3 text-center text-xs sm:text-sm font-semibold text-primary"
            >
              {info}
            </p>
          )}

          <Button
            type="button"
            variant="secondary"
            size="lg"
            fullWidth
            className="border-2 border-gray-200"
            loading={isGoogleLoading}
            disabled={isSubmitting}
            icon={
              <Image
                src="/logo/google.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
                className="size-5 shrink-0"
              />
            }
            onClick={handleGoogleSignIn}
          >
            المتابعة باستخدام Google
          </Button>

          <div className="flex items-center gap-3">
            <Separator className="flex-1 bg-input/70" />
            <span className="text-xs font-semibold text-muted-foreground select-none">
              أو
            </span>
            <Separator className="flex-1 bg-input/70" />
          </div>

          <form
            onSubmit={handleAuthSubmit}
            className="flex flex-col gap-4"
            noValidate
          >
            {isRegister && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="auth-name"
                  className="text-xs sm:text-sm font-bold text-foreground"
                >
                  الاسم الكامل
                </label>
                <Input
                  variant="secondary"
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="الاسم الكامل"
                  size="lg"
                  startIcon={User}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting || isGoogleLoading}
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-email"
                className="text-xs sm:text-sm font-bold text-foreground"
              >
                البريد الإلكتروني
              </label>
              <Input
                variant="secondary"
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                size="lg"
                startIcon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting || isGoogleLoading}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-password"
                className="text-xs sm:text-sm font-bold text-foreground"
              >
                كلمة المرور
              </label>
              <Input
                variant="secondary"
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={
                  isRegister ? "new-password" : "current-password"
                }
                placeholder="••••••••"
                size="lg"
                startIcon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isSubmitting || isGoogleLoading}
                endIcon={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                    }
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                }
              />
            </div>

            <Button
              type="submit"
              variant="default"
              size="lg"
              fullWidth
              className="mt-1 font-bold"
              loading={isSubmitting}
              disabled={isGoogleLoading}
            >
              {isRegister ? "إنشاء حساب" : "تسجيل الدخول"}
            </Button>
          </form>

          <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
            <span>{isRegister ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"}</span>
            <Button
              type="button"
              variant="link"
              size="sm"
              className="px-0 h-auto font-bold"
              disabled={isSubmitting || isGoogleLoading}
              onClick={() => switchMode(isRegister ? "login" : "register")}
            >
              {isRegister ? "تسجيل الدخول" : "إنشاء حساب"}
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}

export default function LoginView() {
  return (
    <main
      dir="rtl"
      className="relative isolate -mx-4 sm:-mx-6 lg:-mx-8 min-h-dvh flex flex-col justify-between px-4 sm:px-6 lg:px-8 py-5 sm:py-7 overflow-hidden bg-[#0B0E2A] font-cairo"
    >
      <HeroOrb />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between">
        <Button
          variant="ghost"
          size="default"
          render={<Link href="/" />}
          className="text-white/90 hover:text-white hover:bg-white/15"
        >
          <ArrowRight aria-hidden="true" />
          الرئيسية
        </Button>
      </div>

      <div className="relative z-10 w-full flex items-center justify-center my-auto py-6">
        <SessionProvider>
          <LoginCard />
        </SessionProvider>
      </div>

      <div aria-hidden="true" className="h-9 hidden sm:block" />
    </main>
  );
}
