"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Video as VideoIcon,
  VideoOff,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Minimal typing for the Jitsi external API we rely on.
type JitsiApi = {
  executeCommand: (cmd: string, ...args: unknown[]) => void;
  addEventListener: (event: string, cb: (e: unknown) => void) => void;
  dispose: () => void;
};

declare global {
  interface Window {
    JitsiMeetExternalAPI?: new (
      domain: string,
      options: Record<string, unknown>,
    ) => JitsiApi;
  }
}

type ChatMessage = { id: number; author: string; text: string; me: boolean };

/**
 * In-app private video room.
 *
 * Demo implementation uses public Jitsi Meet via its external iframe API,
 * which needs no API key. The custom control bar drives Jitsi commands, so
 * swapping the provider (Daily.co / LiveKit) later only means replacing the
 * embed + command wiring below — the surrounding UI stays the same.
 */
export function VideoRoom({
  roomName,
  displayName,
  domain,
  redirectTo,
}: {
  roomName: string;
  displayName: string;
  domain: string;
  redirectTo: string;
}) {
  const router = useRouter();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const apiRef = React.useRef<JitsiApi | null>(null);

  const [loading, setLoading] = React.useState(true);
  const [failed, setFailed] = React.useState(false);
  const [muted, setMuted] = React.useState(false);
  const [cameraOff, setCameraOff] = React.useState(false);
  const [chatOpen, setChatOpen] = React.useState(true);

  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: 0,
      author: "სისტემა",
      text: "კავშირი დაცულია. ეს არის პირადი, კონფიდენციალური სესია.",
      me: false,
    },
  ]);
  const [draft, setDraft] = React.useState("");

  React.useEffect(() => {
    let cancelled = false;
    const scriptId = "jitsi-external-api";

    function init() {
      if (cancelled || !containerRef.current || !window.JitsiMeetExternalAPI)
        return;
      const api = new window.JitsiMeetExternalAPI(domain, {
        roomName,
        parentNode: containerRef.current,
        width: "100%",
        height: "100%",
        userInfo: { displayName },
        configOverwrite: {
          prejoinPageEnabled: false,
          disableDeepLinking: true,
          startWithAudioMuted: false,
        },
        interfaceConfigOverwrite: {
          TOOLBAR_BUTTONS: [],
          MOBILE_APP_PROMO: false,
        },
      });
      apiRef.current = api;

      api.addEventListener("videoConferenceJoined", () => setLoading(false));
      api.addEventListener("readyToClose", () => router.push(redirectTo));
      api.addEventListener("audioMuteStatusChanged", (e) =>
        setMuted(Boolean((e as { muted?: boolean }).muted)),
      );
      api.addEventListener("videoMuteStatusChanged", (e) =>
        setCameraOff(Boolean((e as { muted?: boolean }).muted)),
      );
    }

    if (window.JitsiMeetExternalAPI) {
      init();
    } else if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://${domain}/external_api.js`;
      script.async = true;
      script.onload = init;
      script.onerror = () => {
        if (!cancelled) {
          setFailed(true);
          setLoading(false);
        }
      };
      document.body.appendChild(script);
    } else {
      document.getElementById(scriptId)?.addEventListener("load", init);
    }

    // Safety: if join never fires, stop the spinner after a while.
    const t = setTimeout(() => setLoading(false), 8000);

    return () => {
      cancelled = true;
      clearTimeout(t);
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, [domain, roomName, displayName, redirectTo, router]);

  function toggleMute() {
    apiRef.current?.executeCommand("toggleAudio");
    setMuted((m) => !m);
  }
  function toggleCamera() {
    apiRef.current?.executeCommand("toggleVideo");
    setCameraOff((c) => !c);
  }
  function endCall() {
    apiRef.current?.executeCommand("hangup");
    router.push(redirectTo);
  }

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: prev.length, author: displayName, text, me: true },
    ]);
    setDraft("");
  }

  return (
    <div className="flex h-full flex-col gap-3 lg:flex-row">
      {/* Video area */}
      <div className="relative flex-1 overflow-hidden rounded-2xl bg-slate-900">
        <div ref={containerRef} className="absolute inset-0" />

        {loading && !failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/80">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="text-sm">ვუკავშირდებით დაცულ ოთახს...</p>
          </div>
        )}

        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white/80">
            <VideoOff className="h-8 w-8" />
            <p className="text-sm">
              ვიდეო კავშირის ჩატვირთვა ვერ მოხერხდა. გახსენით ოთახი ახალ
              ფანჯარაში:
            </p>
            <Button asChild variant="secondary">
              <a
                href={`https://${domain}/${roomName}`}
                target="_blank"
                rel="noreferrer"
              >
                ოთახის გახსნა
              </a>
            </Button>
          </div>
        )}

        {/* Control bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-3 bg-gradient-to-t from-black/60 to-transparent p-4">
          <ControlButton
            label={muted ? "ხმის ჩართვა" : "ხმის გათიშვა"}
            onClick={toggleMute}
            active={!muted}
          >
            {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </ControlButton>
          <ControlButton
            label={cameraOff ? "კამერის ჩართვა" : "კამერის გათიშვა"}
            onClick={toggleCamera}
            active={!cameraOff}
          >
            {cameraOff ? (
              <VideoOff className="h-5 w-5" />
            ) : (
              <VideoIcon className="h-5 w-5" />
            )}
          </ControlButton>
          <button
            type="button"
            onClick={endCall}
            aria-label="ზარის დასრულება"
            className="flex h-12 w-14 items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-lg transition-transform hover:scale-105"
          >
            <PhoneOff className="h-5 w-5" />
          </button>
          <ControlButton
            label="ჩატი"
            onClick={() => setChatOpen((v) => !v)}
            active={chatOpen}
          >
            <MessageSquare className="h-5 w-5" />
          </ControlButton>
        </div>
      </div>

      {/* Chat sidebar */}
      {chatOpen && (
        <aside className="flex h-72 flex-col rounded-2xl border bg-card lg:h-auto lg:w-80">
          <div className="border-b px-4 py-3">
            <h2 className="flex items-center gap-2 font-semibold">
              <MessageSquare className="h-4 w-4 text-primary" />
              ჩატი
            </h2>
            <p className="text-xs text-muted-foreground">დემო · შეტყობინებები</p>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "max-w-[85%] rounded-2xl px-3 py-2 text-sm",
                  m.me
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "bg-muted text-foreground",
                )}
              >
                {!m.me && (
                  <span className="mb-0.5 block text-xs font-medium opacity-70">
                    {m.author}
                  </span>
                )}
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="flex gap-2 border-t p-3">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="დაწერეთ შეტყობინება..."
            />
            <Button type="submit" size="icon" aria-label="გაგზავნა">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </aside>
      )}
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  active,
  children,
}: {
  label: string;
  onClick: () => void;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105",
        active
          ? "bg-white/90 text-slate-900"
          : "bg-white/20 text-white backdrop-blur",
      )}
    >
      {children}
    </button>
  );
}
