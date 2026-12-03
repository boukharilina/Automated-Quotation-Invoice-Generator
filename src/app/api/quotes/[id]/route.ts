import { route } from "@/lib/api";
import { deleteQuote, updateDoc } from "@/lib/docs";

export const PUT = route<{ id: string }>("quotes", async (req, user, { id }) => updateDoc("quote", user, Number(id), await req.json()));
export const DELETE = route<{ id: string }>("delete", async (_req, user, { id }) => deleteQuote(user, Number(id)));
