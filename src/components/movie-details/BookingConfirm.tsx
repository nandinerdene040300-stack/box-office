"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingFormValues } from "@/src/schemas/booking-schema";
import { Button } from "@/components/ui/button";
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@base-ui/react";
import { saveSeats, saveTicket } from "@/src/libs/cloud-storage";
import { getMovieById } from "@/src/libs/tmdb";
import { ShieldCheck } from "lucide-react";

type Props = {
  selectedSeats: string[];
  hall: string;
  selectedDate: Date;
  time: string | undefined;
  totalPrice: number;
  movieTitle: string;
  movieId: string;
  poster_path: string | null;
};

export const BookingConfirm = ({
  selectedSeats,
  hall,
  selectedDate,
  time,
  totalPrice,
  movieTitle,
  poster_path,
  movieId,
}: Props) => {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      phoneNumber: "",
    },
  });
  const isSubmitting = form.formState.isSubmitting;

  const { push } = useRouter();

  const onSubmit = async (data: BookingFormValues) => {
    const ticketId = crypto.randomUUID();

    const ticket: Ticket = {
      ticketId,
      fullName: data.fullName,
      phoneNumber: data.phoneNumber,
      movieTitle: movieTitle,
      date: selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      time: time,
      hall: hall,
      status: "pending",
      seats: selectedSeats,
      totalPrice: totalPrice,
      poster_path: poster_path,
    };

    await saveTicket(ticket);
    await saveSeats({
      movieId: movieId,
      date: selectedDate.toISOString(),
      time: time,
      seats: selectedSeats,
    });

    push(`/ticket/${ticketId}`);
  };

  const date = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(selectedDate);

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-2xl font-medium">
          You're almost there.
        </DialogTitle>
        <DialogDescription>
          Add your details to reserve these seats. No payment is collected in
          this learning app.
        </DialogDescription>
      </DialogHeader>

      <div className="border rounded-2xl p-5 space-y-4">
        <div>
          <p className="font-semibold">{movieTitle}</p>
          <p className="text-sm text-muted-foreground">
            {date} · {time} · Hall {hall} · Seats {selectedSeats.join(", ")}
          </p>
        </div>

        <div className="border-t pt-4 flex justify-between">
          <span>{selectedSeats.length} tickets</span>
          <span className="font-bold">₮ {totalPrice.toLocaleString()}</span>
        </div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label>Full name *</label>
          <Input
            className="w-full border rounded-lg flex px-2.5 py-3 mt-2"
            placeholder="Your full name"
            {...form.register("fullName")}
          />
          <p className="text-white text-xs">
            {form.formState.errors.fullName?.message}
          </p>
        </div>

        <div>
          <label>Phone number *</label>
          <Input
            className="w-full border rounded-lg flex px-2.5 py-3 mt-2"
            placeholder="99112233"
            {...form.register("phoneNumber")}
          />
          <p className="text-white text-xs">
            {form.formState.errors.phoneNumber?.message}
          </p>
          <p className="text-xs mt-1 text-muted-foreground">
            Enter your 8-digit phone number.
          </p>
        </div>
        <Button type="submit" className="py-3.75 w-full text-sm font-medium">
          {isSubmitting ? (
            "Reserving your seats…"
          ) : (
            <>
              <ShieldCheck size={20} />
              Confirm booking · ₮ {totalPrice.toLocaleString()}
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Keep your ticket link private. Your QR code is your entry pass.
        </p>
      </form>
    </>
  );
};
