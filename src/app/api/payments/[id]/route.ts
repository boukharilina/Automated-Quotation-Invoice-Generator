import { route } from "@/lib/api";
import { deletePayment } from "@/lib/docs";

export const DELETE = route<{ id: string }>("delete", async (_req, user, { id }) => deletePayment(user, Number(id)));
