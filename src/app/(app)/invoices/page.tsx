import Link from "next/link";
import { Download, FileSpreadsheet, Plus } from "lucide-react";
import { requirePage, can } from "@/lib/auth";
import { fmt } from "@/lib/money";
import { fmtDate, INVOICE_STATUS } from "@/lib/util";
import { searchInvoices } from "@/lib/reports";
import { A, Badge, PageHeader, Right, Table } from "@/components/ui";
import { DeleteButton } from "@/components/Actions";

export default async function Invoices({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const canDelete = can((await requirePage("invoices")).role, "delete");
  const { q = "", status = "" } = await searchParams;
  const rows = await searchInvoices(q, status);
  const qs = new URLSearchParams({ q, status }).toString();
  return (
    <>
      <PageHeader title="Factures" subtitle={`${rows.length} résultat(s)`}>
        <a href={`/api/invoices/export?format=xlsx&${qs}`} className="btn-ghost"><FileSpreadsheet size={16} /> Excel</a>
        <a href={`/api/invoices/export?format=pdf&${qs}`} className="btn-ghost"><Download size={16} /> PDF</a>
        <Link href="/invoices/new" className="btn-accent"><Plus size={16} /> Nouvelle facture</Link>
      </PageHeader>
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="N° ou client…" className="input !w-64" />
        <select name="status" defaultValue={status} className="input !w-auto"><option value="">Tous les statuts</option>{Object.entries(INVOICE_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <button className="btn-ghost">Filtrer</button>
      </form>
      <Table head={["N°", "Client", "Date", "Échéance", "Statut", { t: "Total TTC", right: true }, { t: "Reste", right: true }, ...(canDelete ? [""] : [])]} empty="Aucune facture.">
        {rows.slice(0, 300).map((r) => (
          <tr key={r.id} className="hover:bg-slate-50">
            <td className="td"><A href={`/invoices/${r.id}`}>{r.number}</A></td><td className="td">{r.customer_name}</td>
            <td className="td">{fmtDate(r.issue_date)}</td><td className="td">{fmtDate(r.due_date)}</td>
            <td className="td"><Badge kind="invoice" status={r.status} /></td><Right>{fmt(r.total_ttc)}</Right>
            <Right>{r.status === "cancelled" ? "—" : fmt(r.total_ttc - r.amount_paid)}</Right>
            {canDelete && <td className="td"><DeleteButton kind="invoices" id={r.id} number={r.number} /></td>}
          </tr>
        ))}
      </Table>
    </>
  );
}
