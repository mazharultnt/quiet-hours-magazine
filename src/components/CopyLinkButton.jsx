import { useEffect, useRef, useState } from "react";
import styles from "./CopyLinkButton.module.css";

/** "Copy link" বাটন: clipboard এ বর্তমান পাতার URL কপি করে, ২ সেকেন্ড "Link copied" দেখায় */
export default function CopyLinkButton() {
  const [state, setState] = useState("idle"); // idle | copied | failed
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const url = window.location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
    } catch {
      // clipboard API না পেলে (পুরোনো browser বা http) পুরোনো পদ্ধতি
      try {
        const input = document.createElement("textarea");
        input.value = url;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        setState(ok ? "copied" : "failed");
      } catch {
        setState("failed");
      }
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  };

  return (
    <>
      <button type="button" className={`${styles.btn} ${state === "copied" ? styles.done : ""}`} onClick={copy}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {state === "copied"
            ? <path d="M5 12.5l4.5 4.5L19 7.5" />
            : <><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1" /></>}
        </svg>
        {state === "copied" ? "Link copied" : "Copy link"}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {state === "copied" ? "Link copied to clipboard" : state === "failed" ? "Could not copy the link" : ""}
      </span>
    </>
  );
}
