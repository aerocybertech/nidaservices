"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { charity, getGivingOption, givingOptions } from "@/lib/content";
import { formatGbp, parseMoney } from "@/lib/format";
import { CopyButton } from "./copy-button";

const presets = [10, 25, 50, 100, 250];

export function DonateForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("appeal") ?? "general";
  const requestedAmount = searchParams.get("amount") ?? "";
  return (
    <DonateFields
      key={`${requested}:${requestedAmount}`}
      initialAppeal={requested}
      initialAmount={requestedAmount}
    />
  );
}

function DonateFields({
  initialAppeal,
  initialAmount,
}: {
  initialAppeal: string;
  initialAmount: string;
}) {
  const starting = getGivingOption(initialAppeal);
  const [appeal, setAppeal] = useState(starting.slug);
  const [reference, setReference] = useState(starting.reference);
  const [amount, setAmount] = useState(
    parseMoney(initialAmount) > 0 ? parseMoney(initialAmount).toFixed(2) : "25",
  );

  const selected = getGivingOption(appeal);
  const numericAmount = parseMoney(amount);

  const paymentBlock = useMemo(() => {
    const lines = [
      `Account name: ${charity.bank.accountName}`,
      `Account number: ${charity.bank.accountNumberCopy}`,
      `Sort code: ${charity.bank.sortCode}`,
      `Bank: ${charity.bank.bank}`,
      `Reference: ${reference.trim() || selected.reference}`,
    ];
    if (numericAmount > 0) lines.push(`Amount: ${formatGbp(numericAmount)}`);
    return lines.join("\n");
  }, [numericAmount, reference, selected.reference]);

  function onAppeal(slug: string) {
    const option = getGivingOption(slug);
    setAppeal(option.slug);
    setReference(option.reference);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="layout-split">
      <form className="panel form" onSubmit={onSubmit}>
        <label>
          <span>Appeal</span>
          <select value={appeal} onChange={(event) => onAppeal(event.target.value)}>
            {givingOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.title}
              </option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend>Amount</legend>
          <div className="amounts">
            {presets.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={numericAmount === preset}
                onClick={() => setAmount(String(preset))}
              >
                £{preset}
              </button>
            ))}
          </div>
          <label>
            <span>Or enter another amount</span>
            <span className="money-input">
              <span aria-hidden="true">£</span>
              <input
                inputMode="decimal"
                value={amount}
                onChange={(event) => {
                  const next = event.target.value;
                  if (next === "" || /^\d*\.?\d{0,2}$/.test(next)) setAmount(next);
                }}
              />
            </span>
          </label>
        </fieldset>

        <label>
          <span>Payment reference</span>
          <input
            value={reference}
            maxLength={18}
            onChange={(event) => setReference(event.target.value)}
          />
          <span className="hint">
            Most UK banks allow about 18 characters. Mention the specific project.
          </span>
        </label>

        <div className="note">
          <p>
            If you are a UK taxpayer, NIDA CS UK can claim Gift Aid. Email{" "}
            <a href={`mailto:${charity.email}`}>{charity.email}</a> after you
            transfer if you want the charity to claim it.
          </p>
        </div>
      </form>

      <aside className="panel summary-panel sticky-panel">
        <p className="eyebrow">Transfer this gift</p>
        <h2>{numericAmount > 0 ? formatGbp(numericAmount) : "Choose an amount"}</h2>
        <p>
          {selected.title}. The charity publishes bank transfer as the way to give.
        </p>
        <dl className="summary-list">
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
          <div>
            <dt>Reference</dt>
            <dd>{reference.trim() || selected.reference}</dd>
          </div>
        </dl>
        <CopyButton value={paymentBlock} label="Copy payment details" />
      </aside>
    </div>
  );
}
