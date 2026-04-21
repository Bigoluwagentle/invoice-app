import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import StatusBadge from "./StatusBadge";
import "../styles/InvoiceCard.css";

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function formatAmount(amount) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2
  }).format(amount);
}

export default function InvoiceCard({ invoice }) {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  return (
    <li
      className={`invoice-card ${isDark ? "card-dark" : "card-light"}`}
      onClick={() => navigate(`/invoice/${invoice.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && navigate(`/invoice/${invoice.id}`)}
      aria-label={`View invoice ${invoice.id}`}
    >
      <span className="card-id">
        <span className="hash">#</span>
        {invoice.id}
      </span>
      <span className={`card-due ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
        Due {formatDate(invoice.paymentDue)}
      </span>
      <span className={`card-client ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
        {invoice.clientName}
      </span>
      <span className="card-amount">{formatAmount(invoice.total)}</span>
      <StatusBadge status={invoice.status} />
      <span className="card-arrow">
        <svg width="7" height="10" viewBox="0 0 7 10" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 1l4 4-4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </span>
    </li>
  );
}