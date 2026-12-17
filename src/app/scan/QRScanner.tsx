"use client";

import { useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { Camera, ScanLine } from "lucide-react";
import { getScannedTicket } from "./actions";
import { Header } from "@/src/components/layout/Header";


export const QRScanner = () => {
  const scannerRef = useRef<Html5Qrcode | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [error, setError] = useState("");
  const [staffPin, setStaffPin] = useState("");

  const startScanner = async () => {
    try {
      setError("");

      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;

      setIsScanning(true);

      await scanner.start(
        { facingMode: "user" },
        {
          fps: 10,
          qrbox: { width: 220, height: 220 },
        },
      async (decodedText) => {
  try {
    const url = new URL(decodedText, window.location.origin);

    const match = url.pathname.match(/\/ticket\/([^/]+)/);

    if (!match) {
      setError("Invalid ticket QR code");
      return;
    }

    await scanner.stop();
    scanner.clear();

    setIsScanning(false);

    window.location.href = `${url.pathname}?qr=1`;
  } catch (error) {
    console.error(error);
    setError("Invalid QR code");
  }
},
        () => {},
      );
    } catch (error) {
      console.error(error);
      setIsScanning(false);
      setError("Unable to access camera. Please allow camera permission.");
    }
  };

  const resetScanner = () => {
    setTicket(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <Header />

      <main className="flex items-center flex-col">
        {!ticket ? (
          <>
            <div className="mx-auto max-w-lg px-5 py-14">
              <p className="text-xs tracking-widest text-primary dark:text-stone-200">
                CINEMA ENTRANCE
              </p>
              <h2 className="mb-3 mt-2 text-4xl font-bold tracking-tighter">
                Scan. Check. Enjoy.
              </h2>
              <p className="text-sm text-muted-foreground">
                Scan a guest's ticket to view their booking. Staff PIN is
                required to check in.
              </p>
            </div>
            <div className="rounded-[22px] border border-[#292929] bg-[#191919] p-5 sm:p-8 w-118 h-full">
              <div className="relative flex aspect-[1.15/0.8] items-center justify-center overflow-hidden rounded-2xl bg-black">
                <div
                  id="qr-reader"
                  className="absolute inset-0 h-full w-full overflow-hidden"
                />

                {!isScanning && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-6">
                    <ScanLine
                      size={64}
                      strokeWidth={1.5}
                      className="text-gray-500"
                    />

                    <p className="text-sm text-gray-500">
                      Position the ticket QR inside the frame
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={startScanner}
                disabled={isScanning || isLoading}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-white py-3 text-base font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
              >
                <Camera size={21} />
                {isScanning ? "Camera enabled" : "Enable camera"}
              </button>

              <p className="mt-4 text-xs leading-5 text-muted-foreground">
                Camera access requires HTTPS or localhost. Scan only Box Office
                tickets. The camera stops after a successful scan.
              </p>

              {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
            </div>
          </>
        ) : (
    
            <h1 className="mb-5 sm:text-xl text-lg tracking-tight font-semibold">Ticket check-in</h1>
          
         

        )}

        {isLoading && (
          <p className="mt-6 text-center text-gray-400">Loading ticket...</p>
        )}
      </main>
    </div>
  );
};
