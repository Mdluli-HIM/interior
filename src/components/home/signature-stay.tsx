import Link from "next/link";
import { signatureStay } from "@/data/site";

export function SignatureStay() {
  return (
    <section className="signature-stay" data-reveal>
      <div className="signature-stay__media" />
      <div className="signature-stay__content">
        <p className="section-eyebrow">{signatureStay.eyebrow}</p>
        <h2>{signatureStay.title}</h2>
        <p>{signatureStay.copy}</p>

        <ul className="signature-stay__specs">
          {signatureStay.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>

        <Link href="/stays" className="button">
          View all stays
        </Link>
      </div>
    </section>
  );
}
