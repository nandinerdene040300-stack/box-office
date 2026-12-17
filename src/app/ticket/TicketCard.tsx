
"use client";

import { useCallback, useState, useRef } from "react";
import { toPng } from "html-to-image";
import { QRCodeSVG } from "qrcode.react";
import { Download, Film, Share } from "lucide-react";
import { Button } from "@base-ui/react";
import { checkInTicket } from "../scan/actions";
import { Header } from "@/src/components/layout/Header";

type Props = {
  ticket: Ticket;
  phoneTail: string;
  mode?: "customer" | "staff";
};

export const TicketCard = ({
  ticket,
  phoneTail,
  mode = "customer",
}: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const [staffPin, setStaffPin] = useState("");
  const [isCheckedIn, setIsCheckedIn] = useState(
    ticket.status === "checked-in"
  );
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [checkInMessage, setCheckInMessage] = useState("");

  const handleDownload = useCallback(() => {
    if (cardRef.current === null) return;

    toPng(cardRef.current).then((url) => {
      const link = document.createElement("a");
      link.href = url;
      link.download = "ticket.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }, []);

  const share = async () => {
    await navigator.share({
      title: ticket.movieTitle,
      url: `${window.location.origin}/ticket/${ticket.ticketId}`,
    });
  };

  const handleCheckIn = async () => {
    if (!ticket || staffPin.length !== 6 || isCheckedIn) return;

    setIsCheckingIn(true);
    setCheckInMessage("");

    try {
      const result = await checkInTicket(
        ticket.ticketId,
        staffPin
      );

      if (result.success) {
        setIsCheckedIn(true);
        setCheckInMessage("Returning to the scanner...");

        setTimeout(() => {
          window.location.href = "/scan";
        }, 2000);
      } else {
        setCheckInMessage(result.message);
      }
    } catch (error) {
      console.error(error);
      setCheckInMessage("Something went wrong.");
    } finally {
      setIsCheckingIn(false);
    }
  };

  return (
    <div ref={cardRef}>
      <Header/>
      <div className="mx-auto max-w-sm px-4 py-6 sm:py-8">

        {mode === "customer" && (
          <h1 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">
            Booking confirmed
          </h1>
        )}

        <div
          id="ticket-card"
          className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 bg-primary px-4 py-2 text-sm text-primary-foreground">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Film size={14} />
              Box office
            </span>

            <span className="font-mono text-xs uppercase tracking-wider">
              Admit {ticket.seats.length}
            </span>
          </div>

          <div className="flex items-center gap-4 p-4">
            <div className="relative aspect-2/3 w-20 shrink-0 overflow-hidden rounded bg-muted ring-1 ring-border">
              <img
                src={`https://image.tmdb.org/t/p/w500${ticket.poster_path}`}
                alt={ticket.movieTitle}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <h2 className="mb-2 wrap-break-word text-lg font-semibold leading-tight">
                {ticket.movieTitle}
              </h2>

              <p className="text-sm text-muted-foreground">
                {ticket.date}
              </p>
            </div>
          </div>

          <dl className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border px-4 py-3">
            <div>
              <div className="text-xs text-muted-foreground">
                Showtime
              </div>
              <div>{ticket.time}</div>
            </div>

            <div>
              <div className="text-xs text-muted-foreground">
                Hall
              </div>
              <div>{ticket.hall}</div>
            </div>

            <div>
              <div className="text-xs text-muted-foreground">
                Seats
              </div>

              <div className="mt-1 flex flex-wrap gap-1.5">
                {ticket.seats.map((seat) => (
                  <span
                    key={seat}
                    className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-sm"
                  >
                    {seat}
                  </span>
                ))}
              </div>
            </div>
          </dl>

          <div className="flex flex-col gap-3 border-t border-dashed border-border bg-muted/50 p-4">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">
                Ticket holder
              </p>

              <p className="wrap-break-word text-base font-semibold">
                {ticket.fullName}
              </p>

              <p className="font-mono text-sm text-muted-foreground">
                ******{phoneTail}
              </p>

              <p className="mt-2 text-sm">
                Total{" "}
                <span className="ml-2">
                  ₮{ticket.totalPrice.toLocaleString()}
                </span>
              </p>

              <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
                {ticket.ticketId}
              </p>
            </div>

            {mode === "customer" && (
              <>
                <div className="flex flex-col items-center border-t border-border pt-3 text-center">
                  <QRCodeSVG
                    value={`/ticket/${ticket.ticketId}?qr=1`}
                    size={150}
                    bgColor="#ffffff"
                    fgColor="#000000"
                    level="L"
                    className="bg-white p-3"
                  />
                </div>

                <div className="mt-1 text-center text-xs font-medium">
                  Scan at the entrance
                </div>
              </>
            )}
          </div>
        </div>

        {/* Customer section */}
        {mode === "customer" && (
          <>
            <div className="mt-4">
              <p className="text-sm font-semibold">
                Save your ticket before you leave.
              </p>

              <p className="text-sm text-[#A1A1A1]">
                Download it or take a screenshot with the QR code visible.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <Button
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-xl bg-black px-12 py-4 text-sm text-white dark:bg-white dark:text-black"
              >
                <Download size={14} />
                Download ticket
              </Button>

              <Button
                onClick={share}
                className="flex items-center gap-2 rounded-xl border border-[#525252] bg-[#FFFFFF0B] px-4 py-4 text-sm"
              >
                <Share size={14} />
                Share
              </Button>
            </div>
          </>
        )}

        {/* Staff section */}
        {mode === "staff" && (
          <div
            className={`mt-8 rounded-2xl border p-5 ${
              isCheckedIn
                ? "border-border"
                : "border-2 border-sky-500"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold">
                Staff admission
              </h2>

              <span
                className={
                  isCheckedIn
                    ? "text-sm font-medium text-green-500"
                    : "text-sm text-muted-foreground"
                }
              >
                {isCheckedIn
                  ? "Checked in"
                  : "Awaiting check-in"}
              </span>
            </div>

            <label className="mt-7 block text-base">
              Staff PIN
            </label>

            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_190px]">
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={staffPin}
                onChange={(e) => setStaffPin(e.target.value)}
                disabled={isCheckedIn}
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-lg tracking-widest outline-none focus:border-sky-500 disabled:opacity-100"
              />

              <button
                onClick={handleCheckIn}
                disabled={
                  isCheckedIn ||
                  isCheckingIn ||
                  staffPin.length !== 6
                }
                className="h-12 rounded-xl bg-white px-4 font-semibold text-black transition hover:bg-gray-200 disabled:opacity-50"
              >
                {isCheckedIn
                  ? "Checked in"
                  : isCheckingIn
                    ? "Checking..."
                    : "Check in ticket"}
              </button>
            </div>

            <p className="mt-5 text-sm text-muted-foreground">
              {checkInMessage ||
                "Checking in admits everyone on this ticket."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
