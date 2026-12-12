"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { charity } from "@/lib/content";
import { formatGbp, parseMoney } from "@/lib/format";

type Basis = "gold" | "silver";

const fields = [
  { key: "cash", label: "Cash in hand", group: "cash" },
  { key: "bank", label: "Money in bank accounts", group: "cash" },
  { key: "gold", label: "Gold, at today’s value", group: "metal" },
  { key: "silver", label: "Silver, at today’s value", group: "metal" },
  { key: "investments", label: "Stocks and shares held for investment", group: "invest" },
  { key: "business", label: "Business stock intended for resale", group: "invest" },
  { key: "owed", label: "Money owed to you that you expect to recover", group: "owed" },
  { key: "debts", label: "Short-term debts due to be paid", group: "debts" },
] as const;

type FieldKey = (typeof fields)[number]["key"];

const empty: Record<FieldKey, string> = {
  cash: "",
  bank: "",
  gold: "",
  silver: "",
  investments: "",
  business: "",
  owed: "",
  debts: "",
};

export function ZakatCalculator() {
  const [basis, setBasis] = useState<Basis>("silver");
  const [values, setValues] = useState(empty);

  const result = useMemo(() => {
    const assets = (["cash", "bank", "gold", "silver", "investments", "business", "owed"] as const)
      .reduce((sum, key) => sum + parseMoney(values[key]), 0);
    const liabilities = parseMoney(values.debts);
    const net = assets - liabilities;
    const nisab = basis === "gold" ? charity.nisab.goldGbp : charity.nisab.silverGbp;
    const eligible = net >= nisab;
    const zakat = eligible ? net * 0.025 : 0;
    return { assets, liabilities, net, nisab, eligible, zakat };
  }, [basis, values]);

  function update(key: FieldKey, value: string) {
    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setValues((current) => ({ ...current, [key]: value }));
    }
  }

  return (
    <div className="layout-split">
      <form className="panel form" onSubmit={(event) => event.preventDefault()}>
        <fieldset>
          <legend>Nisab basis</legend>
          <p className="hint">
            Choose whether to test your wealth against the gold or silver nisab.
            Figures published by NIDA CS UK as of {charity.nisab.asOf}.
          </p>
          <div className="choice-row">
            <label className="choice">
              <input
                type="radio"
                name="basis"
                checked={basis === "gold"}
                onChange={() => setBasis("gold")}
              />
              <span>
                <strong>Gold nisab</strong>
                <small>
                  {charity.nisab.goldGrams} ({charity.nisab.goldTolas}) = {formatGbp(charity.nisab.goldGbp)}
                </small>
              </span>
            </label>
            <label className="choice">
              <input
                type="radio"
                name="basis"
                checked={basis === "silver"}
                onChange={() => setBasis("silver")}
              />
              <span>
                <strong>Silver nisab</strong>
                <small>
                  {charity.nisab.silverGrams} ({charity.nisab.silverTolas}) = {formatGbp(charity.nisab.silverGbp)}
                </small>
              </span>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Cash and bank accounts</legend>
          <p className="hint">
            Zakat is payable on cash and money in bank accounts that you have
            possessed for a full lunar year.
          </p>
          {fields.filter((field) => field.group === "cash").map((field) => (
            <MoneyField key={field.key} label={field.label} value={values[field.key]} onChange={(value) => update(field.key, value)} />
          ))}
        </fieldset>

        <fieldset>
          <legend>Gold and silver</legend>
          <p className="hint">
            Zakat is payable on gold that reaches the nisab of {charity.nisab.goldGrams} ({charity.nisab.goldTolas}) and on silver that reaches {charity.nisab.silverGrams} ({charity.nisab.silverTolas}). This applies to jewellery, coins, and raw metal. Enter the current cash value.
          </p>
          {fields.filter((field) => field.group === "metal").map((field) => (
            <MoneyField key={field.key} label={field.label} value={values[field.key]} onChange={(value) => update(field.key, value)} />
          ))}
        </fieldset>

        <fieldset>
          <legend>Investments and business assets</legend>
          <p className="hint">
            Zakat is due on stocks and shares held for investment, not as part of a trading business. For business assets, only stock intended for resale is subject to zakat.
          </p>
          {fields.filter((field) => field.group === "invest").map((field) => (
            <MoneyField key={field.key} label={field.label} value={values[field.key]} onChange={(value) => update(field.key, value)} />
          ))}
        </fieldset>

        <fieldset>
          <legend>Money owed, and debts</legend>
          <p className="hint">
            Money owed to you that you reasonably expect to recover is added to your assets. Short-term debts that are due to be paid are deducted before zakat is calculated.
          </p>
          <MoneyField label="Money owed to you" value={values.owed} onChange={(value) => update("owed", value)} />
          <MoneyField label="Short-term debts" value={values.debts} onChange={(value) => update("debts", value)} />
        </fieldset>
      </form>

      <aside className="panel summary-panel sticky-panel">
        <p className="eyebrow">Your zakat summary</p>
        <h2>Zakat payable</h2>
        <p className="summary-figure">{formatGbp(result.zakat)}</p>
        <dl className="summary-list">
          <div>
            <dt>{basis === "gold" ? "Gold" : "Silver"} nisab</dt>
            <dd>{formatGbp(result.nisab)}</dd>
          </div>
          <div>
            <dt>Total assets</dt>
            <dd>{formatGbp(result.assets)}</dd>
          </div>
          <div>
            <dt>Total liabilities</dt>
            <dd>{formatGbp(result.liabilities)}</dd>
          </div>
          <div>
            <dt>Net zakatable amount</dt>
            <dd>{formatGbp(Math.max(result.net, 0))}</dd>
          </div>
        </dl>
        <p className="hint">
          {result.net <= 0
            ? "Liabilities are as high as the assets entered, so this calculation shows no zakat due."
            : result.eligible
              ? "The net amount meets the selected nisab. Zakat is 2.5% of that net amount."
              : "The net amount is below the selected nisab, so zakat is not due on this calculation."}
        </p>
        <p className="hint">
          Nisab values are those published by the charity as of {charity.nisab.asOf}. Confirm the current nisab before you pay.
        </p>
        {result.zakat > 0 ? (
          <Link
            className="btn btn-primary"
            href={`/donate?appeal=zakat&amount=${result.zakat.toFixed(2)}`}
          >
            Give this zakat
          </Link>
        ) : (
          <Link className="btn btn-ghost" href="/donate?appeal=zakat">
            Zakat giving details
          </Link>
        )}
      </aside>
    </div>
  );
}

function MoneyField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      <span>{label}</span>
      <span className="money-input">
        <span aria-hidden="true">£</span>
        <input
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="0.00"
        />
      </span>
    </label>
  );
}
