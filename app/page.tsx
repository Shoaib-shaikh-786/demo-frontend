'use client'
import { useState } from "react";

type BackendStatus = {
  isConnected: boolean;
  message: string;
  statusCode?: number;
  url: string;
};

function getBackendBaseUrl() {
  const value =
    process.env.SERVER_URL?.trim() || process.env.NEXT_PUBLIC_SERVER?.trim();

  return (value || "http://localhost:8080").replace(/\/$/, "");
}

export default function Home() { 
  const [text, setText] = useState("");

  async function getData(): Promise<BackendStatus> {
    const url = getBackendBaseUrl();

    try {
      const response = await fetch(`${url}/fuckmedaddy`, {
        cache: "no-store",
      });

      const text = (await response.text()).trim();

      if (!response.ok) {
        return {
          isConnected: false,
          message: text || "Backend error",
          statusCode: response.status,
          url,
        };
      }

      setText(text);

      return {
        isConnected: true,
        message: text || "ok",
        statusCode: response.status,
        url,
      };
    } catch (error) {
      return {
        isConnected: false,
        message:
          error instanceof Error
            ? error.message
            : "Unable to reach backend",
        url,
      };
    }
  }

  return (
    <>
      <button onClick={getData}>
        Fetch Data
      </button>

      <div>{text}</div>
    </>
  );
}