"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { companies } from "@/data/companies";

export default function ContactForm({ subject, division }: { subject: string; division: string }) {
  const initialDivision = companies.find((company) => company.id === division)?.id ?? "";
  const [draftUrl, setDraftUrl] = useState("");

  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const company = companies.find(({ id }) => id === data.get("division"));
    const recipient = company?.contactEmail ?? "info@mkgc.com.pk";
    const emailSubject = String(data.get("subject")).trim() || "MK Group inquiry";
    const phone = String(data.get("phone")).trim();
    const body = [
      String(data.get("message")).trim(),
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      ...(phone ? [`Phone: ${phone}`] : []),
    ].join("\r\n");
    const url = `mailto:${recipient}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
    setDraftUrl(url);
    window.location.href = url;
  }

  return (
    <form className="contact-form" onSubmit={openEmail} onChange={() => setDraftUrl("")}>
      <div className="cols-two">
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="cols-two">
        <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Division
          <select name="division" defaultValue={initialDivision}>
            <option value="">General inquiry</option>
            {companies.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
      </div>
      <label>Subject (optional)<input name="subject" defaultValue={subject} /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button type="submit" className="button button-gold">Open email draft <ArrowUpRight size={17} /></button>
      {draftUrl && <p className="form-status" role="status">Send the draft from your email app. <a className="text-link" href={draftUrl}>Open draft again</a></p>}
    </form>
  );
}
