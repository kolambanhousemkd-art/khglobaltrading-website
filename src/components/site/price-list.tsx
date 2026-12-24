import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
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
import extinguisherImg from "@/assets/product-extinguisher.jpg";
import alarmImg from "@/assets/product-alarm.jpg";
import pumpImg from "@/assets/product-pump.jpg";
import sprinklerImg from "@/assets/product-sprinkler.jpg";

const withVat = (n: number) => (Math.round(n * 1.05 * 100) / 100).toFixed(2);

function productImage(group: string) {
  if (group === "Hose reels and cabinets" || group === "Hose and hydrant") return pumpImg;
  if (group === "Sprinklers") return sprinklerImg;
  if (group === "Fire alarm" || group === "Emergency lighting") return alarmImg;
  return extinguisherImg;
}

export function PriceList() {
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesGroup = group === "All" || p.group === group;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.group.toLowerCase().includes(q);
      return matchesGroup && matchesQuery;
    });
  }, [group, query]);

  const ids = Object.keys(cart);
  const count = ids.reduce((total, id) => total + cart[id], 0);

  const change = (id: string, amount: number) =>
    setCart((current) => {
      const next = { ...current, [id]: (current[id] || 0) + amount };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const message = useMemo(() => {
    let body = `Hello ${COMPANY.short}, I would like to request a quotation for:\n\n`;
    ids.forEach((id) => {
      const product = PRODUCTS.find((item) => item.id === id);
      if (product) body += `• ${cart[id]} × ${product.name} [${product.id}]\n`;
    });
    if (name.trim()) body += `\nContact name: ${name.trim()}`;
    if (company.trim()) body += `\nCompany: ${company.trim()}`;
    if (phone.trim()) body += `\nPhone: ${phone.trim()}`;
    body += "\n\nPlease confirm availability, delivery and final pricing.";
    return body;
  }, [cart, ids, name, company, phone]);

  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
  const emailUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Product quotation request")}&body=${encodeURIComponent(message)}`;

  return (
    <section className="section-y bg-[#f7f7f5]" id="shop">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">KH online catalogue</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Shop fire &amp; safety essentials
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Explore our product range, compare specifications and build your enquiry list.
            Retail and project enquiries welcome across the UAE.
          </p>
        </div>

        <div className="mt-10 grid gap-3 rounded-2xl border border-border bg-white p-4 shadow-soft md:grid-cols-[1fr_auto] md:items-center md:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search extinguishers, hose reels, alarms..."
              aria-label="Search catalogue"
              className="h-12 rounded-xl border-0 bg-[#f5f5f3] pl-11 shadow-none focus-visible:ring-1"
            />
          </div>
          <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>{filtered.length} products shown</span>
            <Button variant="outline" className="rounded-xl" onClick={() => { setGroup("All"); setQuery(""); }}>
              <X className="mr-2 size-4" /> Clear filters
            </Button>
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Product categories">
          {PRODUCT_GROUPS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGroup(item)}
              aria-pressed={group === item}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${group === item ? "border-[#c8a24a] bg-[#c8a24a] text-[#151515]" : "border-border bg-white text-foreground hover:border-[#c8a24a]"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e8e7e2] bg-white shadow-[0_3px_18px_rgba(20,20,20,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4bd7d] hover:shadow-[0_16px_38px_rgba(20,20,20,0.10)]"
            >
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#f4f4f1] p-5">
                <img
                  src={productImage(product.group)}
                  alt={product.name}
                  loading="lazy"
                  className="size-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5e5a4f] shadow-sm">
                  {product.group}
                </span>
                <span className="absolute right-3 top-3 rounded-full border border-white/80 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#555]">
                  {product.stock ? "In stock" : "Available on request"}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a7a31]">{product.id}</p>
                <h3 className="mt-2 min-h-[3.5rem] font-display text-base font-semibold leading-snug text-[#171717]">
                  {product.name}
                </h3>
                <p className="mt-2 min-h-10 text-sm leading-relaxed text-muted-foreground">{product.spec}</p>
                <div className="mt-5 flex items-end justify-between gap-2 border-t border-[#efeee9] pt-4">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Price incl. VAT</p>
                    <p className="mt-1 font-display text-lg font-semibold text-[#171717]">
                      {product.price === null ? "Request price" : `AED ${withVat(product.price)}`}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="fire"
                    className="rounded-xl"
                    onClick={() => { change(product.id, 1); setOpen(true); }}
                  >
                    <Plus className="mr-1 size-4" /> Add
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-border bg-white p-12 text-center">
            <p className="font-semibold">No matching products found.</p>
            <p className="mt-2 text-sm text-muted-foreground">Try another search or contact us for custom sourcing.</p>
            <Button asChild variant="fire" className="mt-5 rounded-xl">
              <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">Ask us to source it <ArrowUpRight className="ml-2 size-4" /></a>
            </Button>
          </div>
        )}

        <div className="mt-10 grid gap-4 rounded-2xl bg-[#171717] p-6 text-white md:grid-cols-3 md:p-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-6 shrink-0 text-[#d5b45f]" />
            <div><p className="text-sm font-semibold">Safety-focused range</p><p className="mt-1 text-xs text-white/60">Product details available on request</p></div>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="size-6 shrink-0 text-[#d5b45f]" />
            <div><p className="text-sm font-semibold">UAE-wide supply</p><p className="mt-1 text-xs text-white/60">Delivery confirmed with your quotation</p></div>
          </div>
          <div className="flex items-center gap-3">
            <BadgeCheck className="size-6 shrink-0 text-[#d5b45f]" />
            <div><p className="text-sm font-semibold">Retail &amp; project orders</p><p className="mt-1 text-xs text-white/60">Ask about bulk quantities</p></div>
          </div>
        </div>
      </div>

      <Button
        variant="fire"
        className="fixed bottom-5 left-5 z-40 rounded-full px-5 shadow-xl"
        onClick={() => setOpen(true)}
      >
        <ShoppingBag className="mr-2 size-4" /> Enquiry basket ({count})
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="flex w-full flex-col sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="font-display text-2xl">Your enquiry basket</SheetTitle>
            <SheetDescription>Review quantities and send your product request to KH Global Trading.</SheetDescription>
          </SheetHeader>
          <div className="flex-1 overflow-auto py-3">
            {ids.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Your basket is empty. Add products to get started.</p>}
            {ids.map((id) => {
              const product = PRODUCTS.find((item) => item.id === id);
              if (!product) return null;
              return (
                <div key={id} className="flex items-center justify-between gap-3 border-b border-border py-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{product.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{product.id}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button size="icon" variant="outline" aria-label={`Remove one ${product.name}`} onClick={() => change(id, -1)}><Minus className="size-4" /></Button>
                    <span className="w-5 text-center text-sm font-semibold">{cart[id]}</span>
                    <Button size="icon" variant="outline" aria-label={`Add one ${product.name}`} onClick={() => change(id, 1)}><Plus className="size-4" /></Button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="grid gap-3 border-t border-border pt-4">
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Contact person" autoComplete="name" />
            <Input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Company name (optional)" autoComplete="organization" />
            <Input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Mobile number" inputMode="tel" autoComplete="tel" />
            <Button asChild variant="fire" disabled={!ids.length} className="w-full rounded-xl">
              <a href={ids.length ? whatsappUrl : undefined} target="_blank" rel="noopener noreferrer">Send quotation request on WhatsApp <ArrowUpRight className="ml-2 size-4" /></a>
            </Button>
            <Button asChild variant="outline" disabled={!ids.length} className="w-full rounded-xl">
              <a href={ids.length ? emailUrl : undefined}>Send quotation request by email</a>
            </Button>
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              Online card payment, bank transfer and cash on delivery will be enabled after the checkout and payment gateway are connected.
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  );
}
