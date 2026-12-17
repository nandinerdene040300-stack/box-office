
"use server";

import {
  readTicket,
  saveTicket,
} from "@/src/libs/cloud-storage";

export const getScannedTicket = async (ticketId: string) => {
  try {
    const ticket = await readTicket(ticketId);
    return ticket ?? null;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const checkInTicket = async (
  ticketId: string,
  staffPin: string,
) => {
  try {
    const correctPin = process.env.STAFF_PIN;

    if (!correctPin) {
      return {
        success: false,
        message: "Staff PIN is not configured.",
      };
    }

    if (staffPin !== correctPin) {
      return {
        success: false,
        message: "Incorrect Staff PIN.",
      };
    }

    const ticket = await readTicket(ticketId);

    if (ticket.status === "checked-in") {
      return {
        success: false,
        message: "This ticket has already been checked in.",
      };
    }

    await saveTicket({
      ...ticket,
      status: "checked-in",
    });

    return {
      success: true,
      message: "Ticket checked in successfully!",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Unable to check in ticket.",
    };
  }
};
