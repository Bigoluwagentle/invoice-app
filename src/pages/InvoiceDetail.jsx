import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useInvoices } from "../context/InvoiceContext";
import StatusBadge from "../components/StatusBadge";
import DeleteModal from "../components/DeleteModal";
import InvoiceForm from "../components/InvoiceForm";
import "../styles/InvoiceDetail.css";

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

export default function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { getInvoice, deleteInvoice, markAsPaid, updateInvoice } = useInvoices();
  const [showDelete, setShowDelete] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const invoice = getInvoice(id);

  if (!invoice) {
    return (
      <div className="detail-page">
        <p>Invoice not found.</p>
        <button className="btn btn-secondary" onClick={() => navigate("/")}>Go back</button>
      </div>
    );
  }

  function handleDelete() {
    deleteInvoice(id);
    navigate("/");
  }

  function handleEditSave(data, isDraft) {
    updateInvoice(id, data);
    setShowEdit(false);
  }

  const cardClass = isDark ? "card-dark" : "card-light";
  const mutedClass = isDark ? "text-muted-dark" : "text-muted-light";

  return (
    <div className="detail-page">
      <button
        className={`back-btn ${isDark ? "back-dark" : "back-light"}`}
        onClick={() => navigate("/")}
      >
        <svg width="7" height="10" viewBox="0 0 7 10" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Go back
      </button>

      <div className={`detail-status-bar ${cardClass}`}>
        <div className="status-bar-left">
          <span className={`status-label ${mutedClass}`}>Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="status-bar-actions desktop-actions">
          {invoice.status !== "paid" && (
            <button
              className="btn btn-secondary"
              onClick={() => setShowEdit(true)}
            >
              Edit
            </button>
          )}
          <button
            className="btn btn-danger"
            onClick={() => setShowDelete(true)}
          >
            Delete
          </button>
          {invoice.status === "pending" && (
            <button
              className="btn btn-primary"
              onClick={() => markAsPaid(id)}
            >
              Mark as Paid
            </button>
          )}
          {invoice.status === "draft" && (
            <button
              className="btn btn-primary"
              onClick={() => markAsPaid(id)}
            >
              Mark as Pending
            </button>
          )}
        </div>
      </div>

      <div className={`detail-card ${cardClass}`}>
        <div className="detail-top">
          <div className="detail-id-desc">
            <span className="detail-id">
              <span className="hash">#</span>{invoice.id}
            </span>
            <span className={mutedClass}>{invoice.description}</span>
          </div>
          <address className={`detail-sender ${mutedClass}`}>
            <span>{invoice.senderAddress.street}</span>
            <span>{invoice.senderAddress.city}</span>
            <span>{invoice.senderAddress.postCode}</span>
            <span>{invoice.senderAddress.country}</span>
          </address>
        </div>

        <div className="detail-meta">
          <div className="detail-meta-col">
            <div className="detail-meta-item">
              <span className={`meta-label ${mutedClass}`}>Invoice Date</span>
              <span className="meta-value">{formatDate(invoice.createdAt)}</span>
            </div>
            <div className="detail-meta-item">
              <span className={`meta-label ${mutedClass}`}>Payment Due</span>
              <span className="meta-value">{formatDate(invoice.paymentDue)}</span>
            </div>
          </div>

          <div className="detail-meta-col">
            <span className={`meta-label ${mutedClass}`}>Bill To</span>
            <span className="meta-value">{invoice.clientName}</span>
            <address className={`detail-client-addr ${mutedClass}`}>
              <span>{invoice.clientAddress.street}</span>
              <span>{invoice.clientAddress.city}</span>
              <span>{invoice.clientAddress.postCode}</span>
              <span>{invoice.clientAddress.country}</span>
            </address>
          </div>

          <div className="detail-meta-col">
            <span className={`meta-label ${mutedClass}`}>Sent to</span>
            <span className="meta-value">{invoice.clientEmail}</span>
          </div>
        </div>

        <div className={`detail-items ${isDark ? "items-dark" : "items-light"}`}>
          <table className="items-table">
            <thead>
              <tr>
                <th className={`items-th ${mutedClass}`}>Item Name</th>
                <th className={`items-th text-center ${mutedClass}`}>QTY.</th>
                <th className={`items-th text-right ${mutedClass}`}>Price</th>
                <th className={`items-th text-right ${mutedClass}`}>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, i) => (
                <tr key={i}>
                  <td className="items-td font-bold">{item.name}</td>
                  <td className={`items-td text-center ${mutedClass}`}>{item.quantity}</td>
                  <td className={`items-td text-right ${mutedClass}`}>{formatAmount(item.price)}</td>
                  <td className="items-td text-right font-bold">{formatAmount(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={`items-total ${isDark ? "items-total-dark" : "items-total-light"}`}>
            <span className="total-label">Amount Due</span>
            <span className="total-amount">{formatAmount(invoice.total)}</span>
          </div>
        </div>
      </div>

      <div className={`mobile-actions ${cardClass}`}>
        {invoice.status !== "paid" && (
          <button className="btn btn-secondary" onClick={() => setShowEdit(true)}>Edit</button>
        )}
        <button className="btn btn-danger" onClick={() => setShowDelete(true)}>Delete</button>
        {invoice.status === "pending" && (
          <button className="btn btn-primary" onClick={() => markAsPaid(id)}>Mark as Paid</button>
        )}
        {invoice.status === "draft" && (
          <button className="btn btn-primary" onClick={() => markAsPaid(id)}>Mark as Pending</button>
        )}
      </div>

      {showDelete && (
        <DeleteModal
          invoiceId={invoice.id}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}

      {showEdit && (
        <InvoiceForm
          editData={invoice}
          onClose={() => setShowEdit(false)}
          onSave={handleEditSave}
        />
      )}
    </div>
  );
}