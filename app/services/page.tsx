import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services" };

const services = [
  ["Performance upgrades", "$99+"],
  ["PC repair and diagnostics", "$79+"],
  ["Deep cleaning and thermal refresh", "$69+"],
  ["Data transfer and setup", "$129+"],
];

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl md:text-4xl">Services</h1>
      <p className="max-w-2xl text-sm text-muted md:text-base">Need help with an existing system? We offer bench-tested service work with clear pricing before parts are ordered.</p>
      <ul className="grid gap-3 md:grid-cols-2">
        {services.map(([name, startingPrice]) => (
          <li key={name} className="rounded-2xl border border-subtle bg-surface p-5">
            <h2 className="text-xl">{name}</h2>
            <p className="mt-2 text-sm text-muted">Starting at {startingPrice} CAD</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
