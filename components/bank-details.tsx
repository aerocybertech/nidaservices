import { charity } from "@/lib/content";
import { CopyButton } from "./copy-button";

const block = [
  `Account name: ${charity.bank.accountName}`,
  `Account number: ${charity.bank.accountNumberCopy}`,
  `Sort code: ${charity.bank.sortCode}`,
  `Bank: ${charity.bank.bank}`,
].join("\n");

export function BankDetails({ reference }: { reference?: string }) {
  const full = reference ? `${block}\nReference: ${reference}` : block;

  return (
    <div className="bank-card">
      <p className="eyebrow">Bank transfer</p>
      <h2>How to support us</h2>
      <p className="hint">
        For bank deposits and transfers, use the account below. In the
        reference, mention the specific project.
      </p>
      <dl className="bank-list">
        <div>
          <dt>Account name</dt>
          <dd>{charity.bank.accountName}</dd>
        </div>
        <div>
          <dt>Account number</dt>
          <dd>{charity.bank.accountNumber}</dd>
        </div>
        <div>
          <dt>Sort code</dt>
          <dd>{charity.bank.sortCode}</dd>
        </div>
        <div>
          <dt>Bank</dt>
          <dd>{charity.bank.bank}</dd>
        </div>
        {reference ? (
          <div>
            <dt>Reference</dt>
            <dd>{reference}</dd>
          </div>
        ) : null}
      </dl>
      <CopyButton value={full} label="Copy bank details" />
    </div>
  );
}
