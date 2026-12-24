import { useMemo, useState } from "react";
import { Minus, Plus, ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { COMPANY } from "@/lib/site-data";
import { PRODUCTS, PRODUCT_GROUPS } from "@/lib/products";

const withVat = (n: number) => (Math.round(n * 1.05 * 100) / 100).toFixed(2);

export function PriceList() {
  const [group, setGroup] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const rows = PRODUCTS.filter((p) => group === "All" || p.group === group);
  const ids = Object.keys(cart);
  const count = ids.reduce((a, id) => a + cart[id], 0);

  const change = (id: string, n: number) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) + n };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const message = useMemo(() => {
    let t = `Hello ${COMPANY.short}, I would like a quotation for:\n`;
    ids.forEach((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      if (p) t += `- ${cart[id]} × ${p.name} (${p.id})\n`;
    });
    if (name.trim()) t += `\nName: ${name.trim()}`;
    if (phone.trim()) t += `\nPhone: ${phone.trim()}`;
    return t;
  }, [cart, ids, name, phone]);

  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Quotation request")}&body=${encodeURIComponent(message)}`;

  return (
    <section className="section-y" id="price-list">
      <div className="container-x">
        <h2 className="font-display text-3xl font-semibold">Price list</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Prices in AED, including 5% VAT. Add items to your enquiry list and send
          it to us for a quotation and VAT invoice.
        </p>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {PRODUCT_GROUPS.map((g) => (
            <Button
              key={g}
              size="sm"
              variant={g === group ? "default" : "outline"}
              aria-pressed={g === group}
              onClick={() => setGroup(g)}
            >
              {g}
            </Button>
          ))}
        </div>

        <div className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
          {rows.map((p) => (
            <div key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.spec}</p>
                <p className="mt-1 text-xs">
                  {p.id} ·{" "}
                  <span className={p.stock ? "font-semibold text-green-600" : "text-muted-foreground"}>
                    {p.stock ? "In stock" : "On request"}
                  </span>
                </p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="text-right">
                  <div className="font-display text-xl font-semibold">
                    {p.price === null ? "Price on request" : `AED ${withVat(p.price)}`}
                  </div>
                  {p.price !== null && <div className="text-xs text-muted-foreground">incl. 5% VAT</div>}
                </div>
                <Button size="sm" variant="fire" onClick={() => { change(p.id, 1); setOpen(true); }}>
                  Add to list
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="fire"
        className="fixed bottom-4 left-4 z-40 shadow-lg"
        onClick={() => setOpen(true)}
      >
        <ShoppingBasket /> Enquiry list ({count})
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="flex w-full flex-col sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Your enquiry list</SheetTitle>
            <SheetDescription>This is a request for a quotation, not a payment.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-auto py-2">
            {ids.length === 0 && <p className="py-6 text-sm text-muted-foreground">Your list is empty. Add items from the price list.</p>}
            {ids.map((id) => {
              const p = PRODUCTS.find((x) => x.id === id)!;
              return (
                <div key={id} className="flex items-center justify-between gap-3 border-b border-border py-3 text-sm">
                  <span>{p.name}</span>
                  <span className="flex items-center gap-2">
                    <Button size="icon" variant="outline" aria-label="Fewer" onClick={() => change(id, -1)}><Minus /></Button>
                    <span className="w-5 text-center">{cart[id]}</span>
                    <Button size="icon" variant="outline" aria-label="More" onClick={() => change(id, 1)}><Plus /></Button>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="grid gap-2">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name or company" autoComplete="organization" />
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" inputMode="tel" autoComplete="tel" />
            <Button asChild variant="fire" disabled={!ids.length}>
              <a href={ids.length ? wa : undefined} target="_blank" rel="noopener noreferrer">Send by WhatsApp</a>
            </Button>
            <Button asChild variant="outline" disabled={!ids.length}>
              <a href={ids.length ? mail : undefined}>Send by email</a>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  );
}
