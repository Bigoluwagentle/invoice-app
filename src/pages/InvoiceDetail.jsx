import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useInvoices } from "../context/InvoiceContext";
import StatusBadge from "../components/StatusBadge";
import DeleteModal from "../components/DeleteModal";
import InvoiceForm from "../components/InvoiceForm";
import "../styles/InvoiceDetail.css";

function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" });
}

function formatGBP(n) {
  return new Intl.NumberFormat("en-GB", { style:"currency", currency:"GBP", minimumFractionDigits:2 }).format(n);
}

export default function InvoiceDetail() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const { isDark } = useTheme();
  const { getInvoice, deleteInvoice, markAsPaid, updateInvoice } = useInvoices();
  const [showDel,  setShowDel]  = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const invoice = getInvoice(id);

  if (!invoice) return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate("/")}>Go back</button>
      <p>Invoice not found.</p>
    </div>
  );

  function handleDelete() { deleteInvoice(id); navigate("/"); }
  function handleEditSave(data) { updateInvoice(id, data); setShowEdit(false); }

  const card  = isDark ? "card-dark"  : "card-light";
  const muted = isDark ? "muted-dark" : "muted-light";

  function Actions() {
    return (
      <>
        {invoice.status !== "paid" && (
          <button className="btn btn-secondary" onClick={() => setShowEdit(true)}>Edit</button>
        )}
        <button className="btn btn-danger" onClick={() => setShowDel(true)}>Delete</button>
        {invoice.status === "pending" && (
          <button className="btn btn-primary" onClick={() => markAsPaid(id)}>Mark as Paid</button>
        )}
        {invoice.status === "draft" && (
          <button className="btn btn-primary" onClick={() => markAsPaid(id)}>Mark as Pending</button>
        )}
      </>
    );
  }

  return (
    <div className="detail-page">
      <button
        className={`back-btn ${isDark ? "back-dark" : "back-light"}`}
        onClick={() => navigate("/")}
        aria-label="Go back to invoice list"
      >
        <svg width="7" height="10" viewBox="0 0 7 10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Go back
      </button>

      <div className={`status-bar ${card}`}>
        <div className="status-bar-left">
          <span className={`status-label ${muted}`}>Status</span>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="status-bar-actions">
          <Actions />
        </div>
      </div>

      <div className={`detail-card ${card}`}>
        <div className="detail-top">
          <div className="detail-id-block">
            <p className="detail-id"><span className="hash">#</span>{invoice.id}</p>
            <p className={muted}>{invoice.description}</p>
          </div>
          <address className={`sender-addr ${muted}`}>
            <span>{invoice.senderAddress.street}</span>
            <span>{invoice.senderAddress.city}</span>
            <span>{invoice.senderAddress.postCode}</span>
            <span>{invoice.senderAddress.country}</span>
          </address>
        </div>

        <div className="detail-meta">
          <div className="meta-col">
            <div className="meta-item">
              <span className={`meta-label ${muted}`}>Invoice Date</span>
              <strong className="meta-value">{formatDate(invoice.createdAt)}</strong>
            </div>
            <div className="meta-item">
              <span className={`meta-label ${muted}`}>Payment Due</span>
              <strong className="meta-value">{formatDate(invoice.paymentDue)}</strong>
            </div>
          </div>
          <div className="meta-col">
            <span className={`meta-label ${muted}`}>Bill To</span>
            <strong className="meta-value">{invoice.clientName}</strong>
            <address className={`client-addr ${muted}`}>
              <span>{invoice.clientAddress.street}</span>
              <span>{invoice.clientAddress.city}</span>
              <span>{invoice.clientAddress.postCode}</span>
              <span>{invoice.clientAddress.country}</span>
            </address>
          </div>
          <div className="meta-col">
            <span className={`meta-label ${muted}`}>Sent to</span>
            <strong className="meta-value">{invoice.clientEmail}</strong>
          </div>
        </div>

        <div className={`items-wrap ${isDark ? "items-dark" : "items-light"}`}>
          <table className="items-table" aria-label="Invoice items">
            <thead>
              <tr>
                <th className={`th ${muted}`} scope="col">Item Name</th>
                <th className={`th center ${muted}`} scope="col">QTY.</th>
                <th className={`th right ${muted}`} scope="col">Price</th>
                <th className={`th right ${muted}`} scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((item, i) => (
                <tr key={i}>
                  <td className="td bold">{item.name}</td>
                  <td className={`td center ${muted}`}>{item.quantity}</td>
                  <td className={`td right ${muted}`}>{formatGBP(item.price)}</td>
                  <td className="td right bold">{formatGBP(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={`items-total ${isDark ? "total-dark" : "total-light"}`}>
            <span className="total-label">Amount Due</span>
            <span className="total-amount">{formatGBP(invoice.total)}</span>
          </div>
        </div>
      </div>

      <div className={`mobile-footer ${card}`}>
        <Actions />
      </div>

      {showDel && (
        <DeleteModal
          invoiceId={invoice.id}
          onConfirm={handleDelete}
          onCancel={() => setShowDel(false)}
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