import { readTicket } from "@/src/libs/cloud-storage";
import { TicketCard } from "../TicketCard";

export const instant = false;

const TicketPage = async ({
  params,
  searchParams,
}: PageProps<"/ticket/[ticketid]">) => {
  const { ticketid } = await params;
  const search = await searchParams;

  const ticket = await readTicket(ticketid);
  const phoneTail = String(ticket.phoneNumber ?? "").slice(-2);
  const qr = search.qr ?? "";

  return (
  <TicketCard
    ticket={ticket}
    phoneTail={phoneTail}
    mode={qr === "1" ? "staff" : "customer"}
  />
);
};

export default TicketPage;
