import { route } from "@/lib/api";
import { deleteInvoice, updateDoc } from "@/lib/docs";

export const PUT = route<{ id: string }>("invoices", async (req, user, { id }) => updateDoc("invoice", user, Number(id), await req.json()));
export const DELETE = route<{ id: string }>("delete", async (_req, user, { id }) => deleteInvoice(user, Number(id)));
