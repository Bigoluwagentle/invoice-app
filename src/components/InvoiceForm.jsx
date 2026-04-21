import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import "../styles/InvoiceForm.css";

const emptyItem = { name: "", quantity: 1, price: 0, total: 0 };

const defaultForm = {
  senderAddress: { street: "", city: "", postCode: "", country: "" },
  clientName: "",
  clientEmail: "",
  clientAddress: { street: "", city: "", postCode: "", country: "" },
  createdAt: new Date().toISOString().split("T")[0],
  paymentTerms: 30,
  description: "",
  items: [{ ...emptyItem }]
};

export default function InvoiceForm({ onClose, onSave, editData }) {
  const { isDark } = useTheme();
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (editData) {
      setForm({
        senderAddress: { ...editData.senderAddress },
        clientName: editData.clientName || "",
        clientEmail: editData.clientEmail || "",
        clientAddress: { ...editData.clientAddress },
        createdAt: editData.createdAt || defaultForm.createdAt,
        paymentTerms: editData.paymentTerms || 30,
        description: editData.description || "",
        items: editData.items?.length ? editData.items.map(i => ({ ...i })) : [{ ...emptyItem }]
      });
    }
  }, [editData]);

  useEffect(() => {
    firstInputRef.current?.focus();

    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function setField(path, value) {
    setForm(prev => {
      const copy = JSON.parse(JSON.stringify(prev));
      const parts = path.split(".");
      let obj = copy;
      for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
      obj[parts[parts.length - 1]] = value;
      return copy;
    });
    setErrors(prev => ({ ...prev, [path]: "" }));
  }

  function setItemField(index, field, value) {
    setForm(prev => {
      const items = [...prev.items];
      items[index] = { ...items[index], [field]: value };
      if (field === "quantity" || field === "price") {
        const qty = field === "quantity" ? Number(value) : Number(items[index].quantity);
        const prc = field === "price" ? Number(value) : Number(items[index].price);
        items[index].total = parseFloat((qty * prc).toFixed(2));
      }
      return { ...prev, items };
    });
    setErrors(prev => ({ ...prev, [`items.${index}.${field}`]: "" }));
  }

  function addItem() {
    setForm(prev => ({ ...prev, items: [...prev.items, { ...emptyItem }] }));
  }

  function removeItem(index) {
    setForm(prev => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));
  }

  function validate() {
    const newErrors = {};
    if (!form.senderAddress.street.trim()) newErrors["senderAddress.street"] = "Required";
    if (!form.senderAddress.city.trim()) newErrors["senderAddress.city"] = "Required";
    if (!form.senderAddress.postCode.trim()) newErrors["senderAddress.postCode"] = "Required";
    if (!form.senderAddress.country.trim()) newErrors["senderAddress.country"] = "Required";
    if (!form.clientName.trim()) newErrors.clientName = "Required";
    if (!form.clientEmail.trim()) {
      newErrors.clientEmail = "Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.clientEmail)) {
      newErrors.clientEmail = "Must be a valid email";
    }
    if (!form.clientAddress.street.trim()) newErrors["clientAddress.street"] = "Required";
    if (!form.clientAddress.city.trim()) newErrors["clientAddress.city"] = "Required";
    if (!form.clientAddress.postCode.trim()) newErrors["clientAddress.postCode"] = "Required";
    if (!form.clientAddress.country.trim()) newErrors["clientAddress.country"] = "Required";
    if (!form.description.trim()) newErrors.description = "Required";
    if (form.items.length === 0) {
      newErrors.items = "At least one item is required";
    } else {
      form.items.forEach((item, i) => {
        if (!item.name.trim()) newErrors[`items.${i}.name`] = "Required";
        if (Number(item.quantity) <= 0) newErrors[`items.${i}.quantity`] = "Must be > 0";
        if (Number(item.price) < 0) newErrors[`items.${i}.price`] = "Must be >= 0";
      });
    }
    return newErrors;
  }

  function handleSave(isDraft) {
    if (!isDraft) {
      const newErrors = validate();
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }
    onSave(form, isDraft);
  }

  const inputClass = `form-input ${isDark ? "input-dark" : "input-light"}`;
  const labelClass = `form-label ${isDark ? "label-dark" : "label-light"}`;

  return (
    <div
      className={`form-overlay ${isDark ? "overlay-dark" : "overlay-light"}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >
      <div className={`form-panel ${isDark ? "form-dark" : "form-light"}`}>
        <div className="form-scroll">
          <button className="form-go-back" onClick={onClose} aria-label="Close form">
            <svg width="7" height="10" viewBox="0 0 7 10" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 1L2 5l4 4" stroke="#7C5DFA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Go back
          </button>

          <h2 id="form-title" className="form-title">
            {editData ? `Edit #${editData.id}` : "New Invoice"}
          </h2>

          <section className="form-section">
            <h3 className="form-section-title">Bill From</h3>
            <div className="form-group full">
              <label htmlFor="senderStreet" className={labelClass}>Street Address</label>
              <input
                id="senderStreet"
                ref={firstInputRef}
                className={`${inputClass} ${errors["senderAddress.street"] ? "input-error" : ""}`}
                value={form.senderAddress.street}
                onChange={e => setField("senderAddress.street", e.target.value)}
              />
              {errors["senderAddress.street"] && <span className="error-text">{errors["senderAddress.street"]}</span>}
            </div>
            <div className="form-row three">
              <div className="form-group">
                <label htmlFor="senderCity" className={labelClass}>City</label>
                <input
                  id="senderCity"
                  className={`${inputClass} ${errors["senderAddress.city"] ? "input-error" : ""}`}
                  value={form.senderAddress.city}
                  onChange={e => setField("senderAddress.city", e.target.value)}
                />
                {errors["senderAddress.city"] && <span className="error-text">{errors["senderAddress.city"]}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="senderPost" className={labelClass}>Post Code</label>
                <input
                  id="senderPost"
                  className={`${inputClass} ${errors["senderAddress.postCode"] ? "input-error" : ""}`}
                  value={form.senderAddress.postCode}
                  onChange={e => setField("senderAddress.postCode", e.target.value)}
                />
                {errors["senderAddress.postCode"] && <span className="error-text">{errors["senderAddress.postCode"]}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="senderCountry" className={labelClass}>Country</label>
                <input
                  id="senderCountry"
                  className={`${inputClass} ${errors["senderAddress.country"] ? "input-error" : ""}`}
                  value={form.senderAddress.country}
                  onChange={e => setField("senderAddress.country", e.target.value)}
                />
                {errors["senderAddress.country"] && <span className="error-text">{errors["senderAddress.country"]}</span>}
              </div>
            </div>
          </section>

          <section className="form-section">
            <h3 className="form-section-title">Bill To</h3>
            <div className="form-group full">
              <label htmlFor="clientName" className={labelClass}>Client's Name</label>
              <input
                id="clientName"
                className={`${inputClass} ${errors.clientName ? "input-error" : ""}`}
                value={form.clientName}
                onChange={e => setField("clientName", e.target.value)}
              />
              {errors.clientName && <span className="error-text">{errors.clientName}</span>}
            </div>
            <div className="form-group full">
              <label htmlFor="clientEmail" className={labelClass}>Client's Email</label>
              <input
                id="clientEmail"
                type="email"
                className={`${inputClass} ${errors.clientEmail ? "input-error" : ""}`}
                value={form.clientEmail}
                onChange={e => setField("clientEmail", e.target.value)}
                placeholder="e.g. email@example.com"
              />
              {errors.clientEmail && <span className="error-text">{errors.clientEmail}</span>}
            </div>
            <div className="form-group full">
              <label htmlFor="clientStreet" className={labelClass}>Street Address</label>
              <input
                id="clientStreet"
                className={`${inputClass} ${errors["clientAddress.street"] ? "input-error" : ""}`}
                value={form.clientAddress.street}
                onChange={e => setField("clientAddress.street", e.target.value)}
              />
              {errors["clientAddress.street"] && <span className="error-text">{errors["clientAddress.street"]}</span>}
            </div>
            <div className="form-row three">
              <div className="form-group">
                <label htmlFor="clientCity" className={labelClass}>City</label>
                <input
                  id="clientCity"
                  className={`${inputClass} ${errors["clientAddress.city"] ? "input-error" : ""}`}
                  value={form.clientAddress.city}
                  onChange={e => setField("clientAddress.city", e.target.value)}
                />
                {errors["clientAddress.city"] && <span className="error-text">{errors["clientAddress.city"]}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="clientPost" className={labelClass}>Post Code</label>
                <input
                  id="clientPost"
                  className={`${inputClass} ${errors["clientAddress.postCode"] ? "input-error" : ""}`}
                  value={form.clientAddress.postCode}
                  onChange={e => setField("clientAddress.postCode", e.target.value)}
                />
                {errors["clientAddress.postCode"] && <span className="error-text">{errors["clientAddress.postCode"]}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="clientCountry" className={labelClass}>Country</label>
                <input
                  id="clientCountry"
                  className={`${inputClass} ${errors["clientAddress.country"] ? "input-error" : ""}`}
                  value={form.clientAddress.country}
                  onChange={e => setField("clientAddress.country", e.target.value)}
                />
                {errors["clientAddress.country"] && <span className="error-text">{errors["clientAddress.country"]}</span>}
              </div>
            </div>
          </section>

          <section className="form-section">
            <div className="form-row two">
              <div className="form-group">
                <label htmlFor="createdAt" className={labelClass}>Invoice Date</label>
                <input
                  id="createdAt"
                  type="date"
                  className={inputClass}
                  value={form.createdAt}
                  onChange={e => setField("createdAt", e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="paymentTerms" className={labelClass}>Payment Terms</label>
                <select
                  id="paymentTerms"
                  className={inputClass}
                  value={form.paymentTerms}
                  onChange={e => setField("paymentTerms", Number(e.target.value))}
                >
                  <option value={1}>Net 1 Day</option>
                  <option value={7}>Net 7 Days</option>
                  <option value={14}>Net 14 Days</option>
                  <option value={30}>Net 30 Days</option>
                </select>
              </div>
            </div>
            <div className="form-group full">
              <label htmlFor="description" className={labelClass}>Project Description</label>
              <input
                id="description"
                className={`${inputClass} ${errors.description ? "input-error" : ""}`}
                value={form.description}
                onChange={e => setField("description", e.target.value)}
                placeholder="e.g. Graphic Design Service"
              />
              {errors.description && <span className="error-text">{errors.description}</span>}
            </div>
          </section>

          <section className="form-section">
            <h3 className="items-list-title">Item List</h3>
            {errors.items && <p className="error-text">{errors.items}</p>}

            <div className="items-header">
              <span className={labelClass}>Item Name</span>
              <span className={labelClass}>Qty.</span>
              <span className={labelClass}>Price</span>
              <span className={labelClass}>Total</span>
              <span></span>
            </div>

            {form.items.map((item, i) => (
              <div className="item-row" key={i}>
                <div className="item-name">
                  <input
                    aria-label="Item name"
                    className={`${inputClass} ${errors[`items.${i}.name`] ? "input-error" : ""}`}
                    value={item.name}
                    onChange={e => setItemField(i, "name", e.target.value)}
                  />
                  {errors[`items.${i}.name`] && <span className="error-text">{errors[`items.${i}.name`]}</span>}
                </div>
                <div className="item-qty">
                  <input
                    aria-label="Quantity"
                    type="number"
                    min="1"
                    className={`${inputClass} ${errors[`items.${i}.quantity`] ? "input-error" : ""}`}
                    value={item.quantity}
                    onChange={e => setItemField(i, "quantity", e.target.value)}
                  />
                </div>
                <div className="item-price">
                  <input
                    aria-label="Price"
                    type="number"
                    min="0"
                    step="0.01"
                    className={`${inputClass} ${errors[`items.${i}.price`] ? "input-error" : ""}`}
                    value={item.price}
                    onChange={e => setItemField(i, "price", e.target.value)}
                  />
                </div>
                <div className="item-total">
                  <span className={isDark ? "label-dark" : "label-light"}>
                    {item.total.toFixed(2)}
                  </span>
                </div>
                <button
                  className="item-delete-btn"
                  onClick={() => removeItem(i)}
                  aria-label="Remove item"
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
        </div>

        <div className={`form-footer ${isDark ? "form-footer-dark" : "form-footer-light"}`}>
          {!editData ? (
            <>
              <button className="btn btn-discard" onClick={onClose}>Discard</button>
              <div className="form-footer-right">
                <button className="btn btn-draft" onClick={() => handleSave(true)}>Save as Draft</button>
                <button className="btn btn-primary" onClick={() => handleSave(false)}>Save & Send</button>
              </div>
            </>
          ) : (
            <>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleSave(false)}>Save Changes</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}