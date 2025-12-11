"use client";

import { useEffect } from "react";

export default function useGoogleTranslate() {
  useEffect(() => {
    if (document.getElementById("google-translate-script")) return;

    // Global callback
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: "tr",
          includedLanguages: "tr,en,es,ar,ru",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    // Script ekle
    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(script);
  }, []);
}
