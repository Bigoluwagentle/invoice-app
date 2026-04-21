import React, { createContext, useContext, useState, useEffect } from "react";
import defaultInvoices from "../data/invoices";

const InvoiceContext = createContext();

function generateId() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nums = "0123456789";
  let id = "";
  for (let i = 0; i < 2; i++) id += letters[Math.floor(Math.random() * 26)];
  for (let i = 0; i < 4; i++) id += nums[Math.floor(Math.random() * 10)];
  return id;
}

function addDays(dateStr, days) {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

export function InvoiceProvider({ children }) {
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem("invoices");
    return saved ? JSON.parse(saved) : defaultInvoices;
  });

  useEffect(() => {
    localStorage.setItem("invoices", JSON.stringify(invoices));
  }, [invoices]);

  function createInvoice(data, isDraft) {
    const id = generateId();
    const created = data.createdAt || new Date().toISOString().split("T")[0];
    const newInvoice = {
      ...data,
      id,
      createdAt: created,
      paymentDue: addDays(created, data.paymentTerms),
      status: isDraft ? "draft" : "pending",
      total: data.items.reduce((sum, item) => sum + item.total, 0)
    };
    setInvoices(prev => [newInvoice, ...prev]);
    return id;
  }

  function updateInvoice(id, data) {
    setInvoices(prev =>
      prev.map(inv =>
        inv.id === id
          ? {
              ...inv,
              ...data,
              paymentDue: addDays(data.createdAt || inv.createdAt, data.paymentTerms),
              total: data.items.reduce((sum, item) => sum + item.total, 0),
              status: inv.status === "draft" ? "pending" : inv.status
            }
          : inv
      )
    );
  }

  function deleteInvoice(id) {
    setInvoices(prev => prev.filter(inv => inv.id !== id));
  }

  function markAsPaid(id) {
    setInvoices(prev =>
      prev.map(inv => (inv.id === id ? { ...inv, status: "paid" } : inv))
    );
  }

  function getInvoice(id) {
    return invoices.find(inv => inv.id === id);
  }

  return (
    <InvoiceContext.Provider
      value={{ invoices, createInvoice, updateInvoice, deleteInvoice, markAsPaid, getInvoice }}
    >
      {children}
    </InvoiceContext.Provider>
  );
}

export function useInvoices() {
  return useContext(InvoiceContext);
}