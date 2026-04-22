import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import "../styles/InvoiceForm.css";

const EMPTY_ITEM = { name: "", quantity: 1, price: 0, total: 0 };

const DEFAULT_FORM = {
  senderAddress: { street: "", city: "", postCode: "", country: "" },
  clientName: "",
  clientEmail: "",
  clientAddress: { street: "", city: "", postCode: "", country: "" },
  createdAt: new Date().toISOString().split("T")[0],
  paymentTerms: 30,
  description: "",
  items: [{ ...EMPTY_ITEM }]
};

function getNestedValue(obj, path) {
  return path.split(".").reduce((o, k) => o?.[k] ?? "", obj);
}

function setNestedValue(obj, path, value) {
  const copy  = JSON.parse(JSON.stringify(obj));
  const parts = path.split(".");
  let   ref   = copy;
  for (let i = 0; i < parts.length - 1; i++) ref = ref[parts[i]];
  ref[parts[parts.length - 1]] = value;
  return copy;
}

export default function InvoiceForm({ onClose, onSave, editData }) {
  const { isDark }    = useTheme();
  const [form, setForm]               = useState(DEFAULT_FORM);
  const [errors, setErrors]           = useState({});
  const [submitted, setSubmitted]     = useState(false);
  const panelRef    = useRef(null);
  const firstRef    = useRef(null);

  useEffect(() => {
    if (editData) {
      setForm({
        senderAddress: { ...editData.senderAddress },
        clientName:    editData.clientName    || "",
        clientEmail:   editData.clientEmail   || "",
        clientAddress: { ...editData.clientAddress },
        createdAt:     editData.createdAt     || DEFAULT_FORM.createdAt,
        paymentTerms:  editData.paymentTerms  || 30,
        description:   editData.description   || "",
        items: editData.items?.length
          ? editData.items.map(i => ({ ...i }))
          : [{ ...EMPTY_ITEM }]
      });
    }
  }, [editData]);

  useEffect(() => {
    const t = setTimeout(() => panelRef.current?.classList.add("panel-open"), 10);
    firstRef.current?.focus();
    const onKey = e => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [onClose]);

  function change(path, value) {
    setForm(prev => setNestedValue(prev, path, value));
    if (submitted) setErrors(prev => ({ ...prev, [path]: "" }));
  }

  function changeItem(i, field, value) {
    setForm(prev => {
      const items = [...prev.items];
      items[i] = { ...items[i], [field]: value };
      if (field === "quantity" || field === "price") {
        const q = field === "quantity" ? +value : +items[i].quantity;
        const p = field === "price"    ? +value : +items[i].price;
        items[i].total = parseFloat((q * p).toFixed(2));
      }
      return { ...prev, items };
    });
  }

  function addItem()     { setForm(p => ({ ...p, items: [...p.items, { ...EMPTY_ITEM }] })); }
  function removeItem(i) { setForm(p => ({ ...p, items: p.items.filter((_, j) => j !== i) })); }

  function validate() {
    const e = {};
    const required = [
      "senderAddress.street","senderAddress.city","senderAddress.postCode","senderAddress.country",
      "clientName","clientEmail",
      "clientAddress.street","clientAddress.city","clientAddress.postCode","clientAddress.country",
      "description"
    ];
    required.forEach(path => {
      if (!getNestedValue(form, path).trim()) e[path] = "can't be empty";
    });
    if (form.clientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.clientEmail)) {
      e.clientEmail = "invalid email";
    }
    if (form.items.length === 0) {
      e.noItems = true;
    } else {
      form.items.forEach((item, i) => {
        if (!item.name.trim())         e[`item.${i}.name`]     = "can't be empty";
        if (Number(item.quantity) <= 0) e[`item.${i}.quantity`] = "must be > 0";
        if (Number(item.price)    <  0) e[`item.${i}.price`]    = ">= 0";
      });
    }
    return e;
  }

  function submit(isDraft) {
    if (!isDraft) {
      const errs = validate();
      setSubmitted(true);
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    onSave(form, isDraft);
  }

  const inp  = (extra = "") => `form-input ${isDark ? "input-dark" : "input-light"} ${extra}`;
  const lbl  = `form-label ${isDark ? "lbl-dark" : "lbl-light"}`;

  const hasFieldErr = submitted && Object.keys(errors).some(k => k !== "noItems");
  const hasNoItems  = submitted && !!errors.noItems;

  return (
    <>
      <div className="form-backdrop" onClick={onClose} aria-hidden="true" />

      <div
        ref={panelRef}
        className={`form-panel ${isDark ? "panel-dark" : "panel-light"}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="form-heading"
      >
        <div className="form-scroll">

          <button className={`go-back ${lbl}`} onClick={onClose} aria-label="Close form">
            <svg width="7" height="10" viewBox="0 0 7 10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Go back
          </button>

          <h2 id="form-heading" className="form-title">
            {editData
              ? <><span className="title-hash">#</span>{editData.id}</>
              : "New Invoice"
            }
          </h2>

          <section className="form-section">
            <h3 className="section-title">Bill From</h3>
            <div className="field full">
              <div className="label-row">
                <label htmlFor="s-street" className={lbl}>Street Address</label>
                {errors["senderAddress.street"] && <span className="err">{errors["senderAddress.street"]}</span>}
              </div>
              <input ref={firstRef} id="s-street" className={inp(errors["senderAddress.street"] ? "inp-err" : "")}
                value={form.senderAddress.street} onChange={e => change("senderAddress.street", e.target.value)} />
            </div>
            <div className="row-3">
              {[["s-city","City","senderAddress.city"],["s-post","Post Code","senderAddress.postCode"],["s-country","Country","senderAddress.country"]].map(([id,label,path]) => (
                <div className="field" key={id}>
                  <div className="label-row">
                    <label htmlFor={id} className={lbl}>{label}</label>
                    {errors[path] && <span className="err">{errors[path]}</span>}
                  </div>
                  <input id={id} className={inp(errors[path] ? "inp-err" : "")}
                    value={getNestedValue(form, path)} onChange={e => change(path, e.target.value)} />
                </div>
              ))}
            </div>
          </section>

          <section className="form-section">
            <h3 className="section-title">Bill To</h3>
            {[["c-name","Client's Name","clientName","text",""],
              ["c-email","Client's Email","clientEmail","email","e.g. email@example.com"]].map(([id,label,path,type,ph]) => (
              <div className="field full" key={id}>
                <div className="label-row">
                  <label htmlFor={id} className={lbl}>{label}</label>
                  {errors[path] && <span className="err">{errors[path]}</span>}
                </div>
                <input id={id} type={type} placeholder={ph} className={inp(errors[path] ? "inp-err" : "")}
                  value={getNestedValue(form, path)} onChange={e => change(path, e.target.value)} />
              </div>
            ))}
            <div className="field full">
              <div className="label-row">
                <label htmlFor="c-street" className={lbl}>Street Address</label>
                {errors["clientAddress.street"] && <span className="err">{errors["clientAddress.street"]}</span>}
              </div>
              <input id="c-street" className={inp(errors["clientAddress.street"] ? "inp-err" : "")}
                value={form.clientAddress.street} onChange={e => change("clientAddress.street", e.target.value)} />
            </div>
            <div className="row-3">
              {[["c-city","City","clientAddress.city"],["c-post","Post Code","clientAddress.postCode"],["c-country","Country","clientAddress.country"]].map(([id,label,path]) => (
                <div className="field" key={id}>
                  <div className="label-row">
                    <label htmlFor={id} className={lbl}>{label}</label>
                    {errors[path] && <span className="err">{errors[path]}</span>}
                  </div>
                  <input id={id} className={inp(errors[path] ? "inp-err" : "")}
                    value={getNestedValue(form, path)} onChange={e => change(path, e.target.value)} />
                </div>
              ))}
            </div>
          </section>

          <section className="form-section">
            <div className="row-2">
              <div className="field">
                <label htmlFor="inv-date" className={lbl}>Invoice Date</label>
                <input id="inv-date" type="date" className={inp()}
                  value={form.createdAt} onChange={e => change("createdAt", e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="pay-terms" className={lbl}>Payment Terms</label>
                <select id="pay-terms" className={inp()}
                  value={form.paymentTerms} onChange={e => change("paymentTerms", Number(e.target.value))}>
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={14}>Net 14 Days</option>
                  <option value={30}>Net 30 Days</option>
                </select>
              </div>
            </div>
            <div className="field full">
              <div className="label-row">
                <label htmlFor="desc" className={lbl}>Project Description</label>
                {errors.description && <span className="err">{errors.description}</span>}
              </div>
              <input id="desc" placeholder="e.g. Graphic Design Service"
                className={inp(errors.description ? "inp-err" : "")}
                value={form.description} onChange={e => change("description", e.target.value)} />
            </div>
          </section>

          <section className="form-section">
            <h3 className="items-heading">Item List</h3>

            <div className="items-header-row" aria-hidden="true">
              <span className={lbl}>Item Name</span>
              <span className={lbl}>Qty.</span>
              <span className={lbl}>Price</span>
              <span className={lbl}>Total</span>
              <span />
            </div>

            {form.items.map((item, i) => (
              <div className="item-row" key={i}>
                <div className="item-field item-name">
                  <label className={`mobile-label ${lbl}`}>Item Name</label>
                  <input
                    aria-label="Item name"
                    className={inp(errors[`item.${i}.name`] ? "inp-err" : "")}
                    value={item.name}
                    onChange={e => changeItem(i, "name", e.target.value)}
                  />
                </div>
                <div className="item-field item-qty">
                  <label className={`mobile-label ${lbl}`}>Qty.</label>
                  <input
                    aria-label="Quantity"
                    type="number"
                    min="1"
                    className={inp(errors[`item.${i}.quantity`] ? "inp-err" : "")}
                    value={item.quantity}
                    onChange={e => changeItem(i, "quantity", e.target.value)}
                  />
                </div>
                <div className="item-field item-price">
                  <label className={`mobile-label ${lbl}`}>Price</label>
                  <input
                    aria-label="Price"
                    type="number"
                    min="0"
                    step="0.01"
                    className={inp(errors[`item.${i}.price`] ? "inp-err" : "")}
                    value={item.price}
                    onChange={e => changeItem(i, "price", e.target.value)}
                  />
                </div>
                <div className="item-field item-total">
                  <label className={`mobile-label ${lbl}`}>Total</label>
                  <span className={`total-display ${isDark ? "lbl-dark" : "lbl-light"}`}>
                    {item.total.toFixed(2)}
                  </span>
                </div>
                <button
                  className="item-del"
                  onClick={() => removeItem(i)}
                  aria-label={`Remove item ${i + 1}`}
                >
                  <svg width="13" height="16" viewBox="0 0 13 16" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.583 3.556v10.666c0 .982-.795 1.778-1.777 1.778H2.194a1.778 1.778 0 01-1.777-1.778V3.556h11.166zM8.473 0l.888.889H13v1.778H0V.889h3.64L4.528 0h3.945z" fill="#888EB0" fillRule="nonzero"/>
                  </svg>
                </button>
              </div>
            ))}

            <button
              className={`add-item-btn ${isDark ? "add-item-dark" : "add-item-light"}`}
              onClick={addItem}
            >
              + Add New Item
            </button>
          </section>

          {(hasFieldErr || hasNoItems) && (
            <div className="error-summary" role="alert" aria-live="assertive">
              {hasFieldErr && <p>- All fields must be added</p>}
              {hasNoItems  && <p>- An item must be added</p>}
            </div>
          )}

        </div>

        <div className={`form-footer ${isDark ? "footer-dark" : "footer-light"}`}>
          {!editData ? (
            <>
              <button className="btn btn-discard" onClick={onClose}>Discard</button>
              <div className="footer-right">
                <button className="btn btn-draft"   onClick={() => submit(true)}>Save as Draft</button>
                <button className="btn btn-primary" onClick={() => submit(false)}>Save &amp; Send</button>
              </div>
            </>
          ) : (
            <>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary"   onClick={() => submit(false)}>Save Changes</button>
            </>
          )}
        </div>
      </div>
    </>
  );
}