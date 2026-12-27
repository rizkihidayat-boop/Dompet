"use client";

import { useTutorial } from "./TutorialProvider";

export default function TombolBantuan() {
  const { mulaiTutorial } = useTutorial();

  return (
    <button
      type="button"
      onClick={() => mulaiTutorial("/")}
      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
    >
      <span aria-hidden="true">ⓘ</span>
      <span>Panduan aplikasi</span>
    </button>
  );
}