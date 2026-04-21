import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useInvoices } from "../context/InvoiceContext";
import InvoiceCard from "../components/InvoiceCard";
import FilterDropdown from "../components/FilterDropdown";
import InvoiceForm from "../components/InvoiceForm";
import "../styles/InvoiceList.css";

export default function InvoiceList() {
  const { isDark } = useTheme();
  const { invoices, createInvoice } = useInvoices();
  const [filters, setFilters] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const filtered =
    filters.length === 0
      ? invoices
      : invoices.filter(inv => filters.includes(inv.status));

  function handleSave(data, isDraft) {
    createInvoice(data, isDraft);
    setShowForm(false);
  }

  return (
    <div className="list-page">
      <div className="list-header">
        <div className="list-header-left">
          <h1 className="list-title">Invoices</h1>
          <p className={`list-count ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
            <span className="count-full">
              {filtered.length === 0
                ? "No invoices"
                : `There are ${filtered.length} total invoice${filtered.length !== 1 ? "s" : ""}`}
            </span>
            <span className="count-short">{filtered.length} invoice{filtered.length !== 1 ? "s" : ""}</span>
          </p>
        </div>
        <div className="list-header-right">
          <FilterDropdown selected={filters} onChange={setFilters} />
          <button
            className="new-invoice-btn"
            onClick={() => setShowForm(true)}
            aria-label="Create new invoice"
          >
            <span className="new-invoice-icon">
              <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.313 10.313V6.313h4V4.687h-4V.687H4.687v4H.687v1.626h4v4z" fill="#7C5DFA" fillRule="nonzero"/>
              </svg>
            </span>
            <span className="new-invoice-text-full">New Invoice</span>
            <span className="new-invoice-text-short">New</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <img
            src="https://raw.githubusercontent.com/Laczeek/invoice-app/refs/heads/main/public/assets/illustration-empty.svg"
            alt="No invoices"
            className="empty-img"
            onError={e => { e.target.style.display = "none"; }}
          />
          <h2 className="empty-title">There is nothing here</h2>
          <p className={`empty-body ${isDark ? "text-muted-dark" : "text-muted-light"}`}>
            Create an invoice by clicking the{" "}
            <strong>New Invoice</strong> button and get started
          </p>
        </div>
      ) : (
        <ul className="invoice-list">
          {filtered.map(invoice => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </ul>
      )}

      {showForm && (
        <InvoiceForm
          onClose={() => setShowForm(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}