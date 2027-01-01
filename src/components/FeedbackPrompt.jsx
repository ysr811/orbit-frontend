"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const FEEDBACK_FORM_URL = "https://forms.gle/RFEFK1wFtHsDHyJf9";
const DELAY_MS = 3 * 60 * 1000;
const STORAGE_KEY = "feedback_prompt";

function readFeedbackState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeFeedbackState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage access errors.
  }
}

export default function FeedbackPrompt() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const state = readFeedbackState();
    if (state?.dismissed) return;

    const firstSeen =
      Number.isFinite(state?.firstSeen) && state.firstSeen > 0
        ? state.firstSeen
        : Date.now();

    if (firstSeen !== state?.firstSeen) {
      writeFeedbackState({ firstSeen, dismissed: false });
    }

    const remaining = Math.max(0, DELAY_MS - (Date.now() - firstSeen));
    const timer = setTimeout(() => setVisible(true), remaining);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    const state = readFeedbackState();
    const firstSeen =
      Number.isFinite(state?.firstSeen) && state.firstSeen > 0
        ? state.firstSeen
        : Date.now();
    writeFeedbackState({ firstSeen, dismissed: true });
  };

  if (!visible) return null;

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-label="تقييم المنصة"
      className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:end-6 sm:bottom-6 z-40 sm:w-80 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <Card padding="none" className="gap-0 shadow-2xl shadow-foreground/10">
        <div className="relative w-full aspect-900/353 overflow-hidden bg-muted border-b border-border/50">
          <Image
            src="/onboarding.png"
            alt="تقييم المنصة"
            fill
            sizes="(max-width: 640px) calc(100vw - 2rem), 320px"
            className="object-cover"
          />
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-foreground">
              كيف تجربتك في المنصة؟
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              رأيك يساعدنا على تحسين المنصة وتطويرها.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="default"
              onClick={handleDismiss}
              render={
                <a
                  href={FEEDBACK_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              قيّم المنصة
            </Button>
            
            <Button
              type="button"
              variant="ghost"
              onClick={handleDismiss}
            >
              لاحقاً
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
