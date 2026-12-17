"use server";

import { put, get } from "@vercel/blob";

export const saveTicket = async (ticketData: Ticket) => {
  await put(`tickets/${ticketData.ticketId}.json`, JSON.stringify(ticketData), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
};

export const saveSeats = async (seats: Seats) => {
  const { movieId, date, time } = seats;

  let parsed = [];
  const storedSeats = await get(`seats/${movieId}-${date}-${time}.json`, {
    access: "private",
  });

  const content = await new Response(storedSeats?.stream).text();

  if (content) {
    parsed = JSON.parse(content).seats;
  }
console.log("SAVING TO BLOB:", {
  movieId,
  date,
  time,
  seats: [...parsed, ...seats.seats],
});
  await put(
    `seats/${movieId}-${date}-${time}.json`,
    JSON.stringify({ ...seats, seats: [...parsed, ...seats.seats] }),
    {
      access: "private",
      allowOverwrite: true,
      contentType: "application/json",
    },
  );
};

export const readSeats = async (
  movieId: string,
  date: string,
  time: string,
) => {
  console.log("READING FROM BLOB:", {
  movieId,
  date,
  time,
});
  try {
    const storedSeats = await get(
      `seats/${movieId}-${date}-${time}.json`,
      {
        access: "private",
      },
    );

    if (!storedSeats) return [];

    const content = await new Response(
      storedSeats.stream,
    ).text();

    if (!content) return [];

    const parsed = JSON.parse(content);

    return parsed.seats ?? [];
  } catch (error) {
    console.error("Failed to read seats:", error);
    return [];
  }
};

export const readTicket = async (ticketId: string) => {
  const ticketBlob = await get(`tickets/${ticketId}.json`, {
    access: "private",
  });

  const ticketContent = await new Response(ticketBlob?.stream).text();

  return JSON.parse(ticketContent);
};
