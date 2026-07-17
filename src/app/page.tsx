"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type MeetingState = "home" | "room";

const CREATOR_NAME = "Kavy Soni";
const CREATOR_GITHUB = "https://github.com/connectwithKavyXCyber024-lab";
const CREATOR_LINKEDIN = "https://www.linkedin.com/in/kavy-soni-s2401/";

function createRoomCode() {
  return `ROOM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function sanitizeRoom(room: string) {
  return room.trim().replace(/[^a-zA-Z0-9-_]/g, "").slice(0, 40);
}

export default function Home() {
  const [screen, setScreen] = useState<MeetingState>("home");
  const [email, setEmail] = useState("");
  const [room, setRoom] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roomFromUrl = params.get("room");
    if (roomFromUrl) {
      setRoom(roomFromUrl);
      setScreen("home");
    }
  }, []);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const roomName = useMemo(() => sanitizeRoom(room || createRoomCode()), [room]);
  const displayName = email.split("@")[0] || "Guest";
  const meetUrl = `https://meet.jit.si/${encodeURIComponent(`KavyVideoMeet-${roomName}`)}#config.prejoinPageEnabled=false&config.disableDeepLinking=true&userInfo.displayName=${encodeURIComponent(displayName)}`;

  const startPreview = async () => {
    setError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      setCameraOn(true);
      if (previewRef.current) {
        previewRef.current.srcObject = stream;
      }
    } catch {
      setError("Camera permission denied or camera not available. You can still join the meeting.");
    }
  };

  const stopPreview = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (previewRef.current) previewRef.current.srcObject = null;
    setCameraOn(false);
  };

  const handleJoin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const cleanRoom = sanitizeRoom(room || createRoomCode());
    if (!email.trim()) {
      setError("Please enter your email or name before joining.");
      return;
    }

    setRoom(cleanRoom);
    stopPreview();
    window.history.pushState({}, "", `/?room=${cleanRoom}`);
    setScreen("room");
  };

  const copyInvite = async () => {
    const url = `${window.location.origin}/?room=${roomName}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const leaveRoom = () => {
    window.history.pushState({}, "", "/");
    setScreen("home");
  };

  return (
    <main className="app-shell">
      <nav className="site-nav" aria-label="Creator branding">
        <div className="brand-mark">Kavy<span>Meet</span></div>
        <div className="creator-links">
          <span>Designed & Developed by {CREATOR_NAME}</span>
          <a href={CREATOR_GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a href={CREATOR_LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </nav>
      {screen === "home" ? (
        <>
          <section className="hero-section">
            <div className="hero-content">
              <p className="eyebrow">Realtime video meeting</p>
              <div className="creator-badge">Original Project by {CREATOR_NAME}</div>
              <h1>Video Meet App</h1>
              <p className="hero-text">
                Join a private room, preview your camera, and start a live video call in one click.
              </p>
              <div className="hero-actions">
                <a href="#lobby" className="primary-link">Open Lobby</a>
                <button className="secondary-link" onClick={() => setRoom(createRoomCode())}>Generate Room</button>
              </div>
            </div>

            <div className="device-stage" aria-label="Video meet app preview">
              <div className="laptop">
                <div className="laptop-screen topo-bg">
                  <span className="connected-pill">Connected</span>
                  <span className="mockup-watermark">Kavy Soni</span>
                  <h2>ROOM PAGE</h2>
                  <button>Send Stream</button>
                  <button>Call</button>
                  <h3>MY STREAM</h3>
                  <div className="video-card local-card">👋</div>
                  <h3>REMOTE STREAM</h3>
                  <div className="video-card remote-card">👍</div>
                </div>
                <div className="laptop-base" />
              </div>
              <div className="phone topo-bg">
                <h3>LOBBY</h3>
                <span>Email ID</span>
                <div className="mini-input" />
                <span>Room Number</span>
                <div className="mini-input" />
                <div className="mini-button">Join</div>
                <div className="phone-credit">by Kavy</div>
              </div>
            </div>
          </section>

          <section id="lobby" className="lobby-section topo-bg">
            <div className="glass-card lobby-card">
              <div className="section-title">
                <p className="eyebrow">Lobby</p>
                <h2>Join Meeting Room</h2>
                <p className="owner-strip">© {new Date().getFullYear()} {CREATOR_NAME} · Original video meet project</p>
              </div>

              <form onSubmit={handleJoin} className="lobby-form">
                <label>
                  Email ID / Name
                  <input
                    type="text"
                    placeholder="kavy@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label>
                  Room Number
                  <input
                    type="text"
                    placeholder="ROOM-123456"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                  />
                </label>
                {error && <p className="error-text">{error}</p>}
                <div className="button-row">
                  <button type="submit" className="join-button">Join</button>
                  <button type="button" className="outline-button" onClick={cameraOn ? stopPreview : startPreview}>
                    {cameraOn ? "Stop Preview" : "Camera Preview"}
                  </button>
                </div>
              </form>

              <div className="preview-box">
                {cameraOn ? (
                  <video ref={previewRef} autoPlay muted playsInline />
                ) : (
                  <div>
                    <span>🎥</span>
                    <p>Camera preview will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="room-section topo-bg">
          <div className="room-header">
            <div>
              <p className="eyebrow">Connected</p>
              <h1>Room {roomName}</h1>
              <p className="room-owner">Created by {CREATOR_NAME}</p>
            </div>
            <div className="room-actions">
              <button onClick={copyInvite}>{copied ? "Copied!" : "Copy Invite"}</button>
              <button onClick={leaveRoom} className="leave-button">Leave</button>
            </div>
          </div>

          <div className="meet-wrapper">
            <iframe
              title="Video Meeting Room"
              src={meetUrl}
              allow="camera; microphone; fullscreen; display-capture; autoplay"
            />
          </div>

          <div className="room-note">
            <strong>Tip:</strong> Share the copied invite link with another person to join the same room. <span>Built by {CREATOR_NAME}.</span>
          </div>
        </section>
      )}
      <footer className="creator-footer">
        <p>© {new Date().getFullYear()} {CREATOR_NAME}. All rights reserved.</p>
        <p>This public project contains visible creator attribution to protect original ownership.</p>
      </footer>
    </main>
  );
}
