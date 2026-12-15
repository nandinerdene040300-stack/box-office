"use client";

import { useCallback, useRef } from "react";
import { toPng } from "html-to-image";
import { QRCodeSVG } from "qrcode.react";
import { Download, Film, Share } from "lucide-react";
import { Header } from "@/src/components/layout/Header";
import { Button } from "@base-ui/react";

type Props = {
  ticket: Ticket;
  phoneTail: string;
};

export const TicketCard = ({ ticket, phoneTail }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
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

  return (
    <div ref={cardRef}>
      <Header />
      <div className="mx-auto max-w-sm px-4 py-6 sm:py-8">
        <h1 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">
          Booking confirmed
        </h1>
        <div
          id="ticket-card"
          className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 bg-primary px-4 py-2 text-sm text-primary-foreground">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Film />Box office
            </span>
            <span className="font-mono text-xs uppercase tracking-wider">
              Admit {ticket.seats.length}
            </span>
          </div>
          <div className="flex items-center gap-4 p-4">
            <div className="relative aspect-2/3 w-20 shrink-0 oveflow-hidden rounded bg-muted ring-1 ring-border">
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
              <p className="text-sm text-muted-foreground">{ticket.date}</p>
            </div>
          </div>
          <dl className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border px-4 py-3">
            <div>
              <div className="text-xs text-muted-foreground">Showtime</div>
              <div>{ticket.time}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Hall</div>
              <div>{ticket.hall}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Seats</div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                  {ticket.seats.map((seat) => (

                <span className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-sm">
                    {seat}
                </span>
                  ))}
              </div>
            </div>
          </dl>
          <div className="flex flex-col gap-3 border-t border-dashed border-border bg-muted/50 p-4">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Ticket holder</p>
              <p className="wrap-break-word text-base font-semibold">
                {ticket.fullName}
              </p>
              <p className="font-mono text-sm text-muted-foreground">
                ******{phoneTail}
              </p>
              <p className="mt-2 tetx-sm">
                Total{" "}
                <span className="ml-2">
                  ₮{ticket.totalPrice.toLocaleString()}
                </span>
              </p>
              <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
                {ticket.ticketId}
              </p>
            </div>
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

            <div className="mt-1 text-xs font-medium text-center">
              Scan at the entrance
            </div>
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm font-semibold">
            Save your ticket before you leave.
          </p>
          <p className="text-sm text-[#A1A1A1]">
            Download it or take a screenshot with the QR code visible.
          </p>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <Button
            onClick={handleDownload}
            className="text-sm px-12 py-4 rounded-xl flex items-center gap-2 text-white bg-black dark:bg-white dark:text-black"
          >
            <Download size={14} />
            Download ticket
          </Button>
          <Button
            onClick={share}
            className="text-sm py-4 px-4 flex items-center gap-2 border border-[#525252] rounded-xl bg-[#FFFFFF0B]"
          >
            <Share size={14} />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};
