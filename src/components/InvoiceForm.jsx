import React, { useState, useEffect } from 'react';
import { uid } from 'uid';
import InvoiceItem from './InvoiceItem';
import InvoiceModal from './InvoiceModal';
import incrementString from '../helpers/incrementString';

const InvoiceForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [discount, setDiscount] = useState('');
  const [tax, setTax] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState(1);
  const [cashierName, setCashierName] = useState('');
  const [customerName, setCustomerName] = useState('');
  
  // New fields
  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [dueDate, setDueDate] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyAddress, setCompanyAddress] = useState('');
  const [companyPhone, setCompanyPhone] = useState('');
  const [companyEmail, setCompanyEmail] = useState('');
  const [companyGST, setCompanyGST] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('');
  
  const [items, setItems] = useState([
    {
      id: uid(6),
      name: '',
      qty: 1,
      price: '1.00',
    },
  ]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedInvoice = localStorage.getItem('invoiceDraft');
    if (savedInvoice) {
      try {
        const data = JSON.parse(savedInvoice);
        if (data.companyName) setCompanyName(data.companyName);
        if (data.companyAddress) setCompanyAddress(data.companyAddress);
        if (data.companyPhone) setCompanyPhone(data.companyPhone);
        if (data.companyEmail) setCompanyEmail(data.companyEmail);
        if (data.companyGST) setCompanyGST(data.companyGST);
        if (data.paymentTerms) setPaymentTerms(data.paymentTerms);
      } catch (e) {
        console.error('Error loading saved data:', e);
      }
    }
  }, []);

  // Save to localStorage when company info changes
  useEffect(() => {
    const draftData = {
      companyName,
      companyAddress,
      companyPhone,
      companyEmail,
      companyGST,
      paymentTerms,
    };
    localStorage.setItem('invoiceDraft', JSON.stringify(draftData));
  }, [companyName, companyAddress, companyPhone, companyEmail, companyGST, paymentTerms]);

  const reviewInvoiceHandler = (event) => {
    event.preventDefault();
    setIsOpen(true);
  };

  const addNextInvoiceHandler = () => {
    setInvoiceNumber((prevNumber) => incrementString(prevNumber));
    setCustomerName('');
    setCustomerAddress('');
    setCustomerPhone('');
    setCustomerEmail('');
    setInvoiceDate(new Date().toISOString().split('T')[0]);
    setDueDate('');
    setDiscount('');
    setTax('');
    setNotes('');
    setItems([
      {
        id: uid(6),
        name: '',
        qty: 1,
        price: '1.00',
      },
    ]);
  };

  const clearInvoiceHandler = () => {
    if (window.confirm('Are you sure you want to clear this invoice?')) {
      setInvoiceNumber(1);
      setCashierName('');
      setCustomerName('');
      setCustomerAddress('');
      setCustomerPhone('');
      setCustomerEmail('');
      setInvoiceDate(new Date().toISOString().split('T')[0]);
      setDueDate('');
      setDiscount('');
      setTax('');
      setNotes('');
      setItems([
        {
          id: uid(6),
          name: '',
          qty: 1,
          price: '1.00',
        },
      ]);
    }
  };

  const addItemHandler = () => {
    const id = uid(6);
    setItems((prevItem) => [
      ...prevItem,
      {
        id: id,
        name: '',
        qty: 1,
        price: '1.00',
      },
    ]);
  };

  const deleteItemHandler = (id) => {
    setItems((prevItem) => prevItem.filter((item) => item.id !== id));
  };

  const editItemHandler = (event) => {
    const editedItem = {
      id: event.target.id,
      name: event.target.name,
      value: event.target.value,
    };

    const newItems = items.map((item) => {
      for (const key in item) {
        if (key === editedItem.name && item.id === editedItem.id) {
          item[key] = editedItem.value;
        }
      }
      return item;
    });

    setItems(newItems);
  };

  const subtotal = items.reduce((prev, curr) => {
    if (curr.name.trim().length > 0)
      return prev + Number(curr.price) * Math.floor(Number(curr.qty));
    else return prev;
  }, 0);
  const taxRate = (Number(tax) * subtotal) / 100;
  const discountRate = (Number(discount) * subtotal) / 100;
  const total = subtotal - discountRate + taxRate;

  return (
    <form
      className="relative flex flex-col px-2 md:flex-row"
      onSubmit={reviewInvoiceHandler}
    >
      <div className="my-6 flex-1 space-y-2  rounded-md bg-white p-4 shadow-sm sm:space-y-4 md:p-6">
        <div className="flex flex-col justify-between space-y-2 border-b border-gray-900/10 pb-4 md:flex-row md:items-center md:space-y-0">
          <div className="flex items-center space-x-2">
            <label className="font-bold text-sm" htmlFor="invoiceDate">
              Invoice Date:
            </label>
            <input
              required
              className="max-w-[150px]"
              type="date"
              name="invoiceDate"
              id="invoiceDate"
              value={invoiceDate}
              onChange={(event) => setInvoiceDate(event.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <label className="font-bold text-sm" htmlFor="invoiceNumber">
              Invoice #:
            </label>
            <input
              required
              className="max-w-[130px]"
              type="number"
              name="invoiceNumber"
              id="invoiceNumber"
              min="1"
              step="1"
              value={invoiceNumber}
              onChange={(event) => setInvoiceNumber(event.target.value)}
            />
          </div>
        </div>
        <h1 className="text-center text-lg font-bold">INVOICE</h1>
        
        {/* Company Information */}
        <div className="border-b border-gray-900/10 pb-4">
          <h2 className="font-bold text-sm mb-2">From (Your Business):</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input
              className="col-span-full"
              placeholder="Company/Business Name"
              type="text"
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
            />
            <input
              className="col-span-full"
              placeholder="Address"
              type="text"
              value={companyAddress}
              onChange={(event) => setCompanyAddress(event.target.value)}
            />
            <input
              placeholder="Phone"
              type="tel"
              value={companyPhone}
              onChange={(event) => setCompanyPhone(event.target.value)}
            />
            <input
              placeholder="Email"
              type="email"
              value={companyEmail}
              onChange={(event) => setCompanyEmail(event.target.value)}
            />
            <input
              className="col-span-full"
              placeholder="GST Number (optional)"
              type="text"
              value={companyGST}
              onChange={(event) => setCompanyGST(event.target.value)}
            />
          </div>
        </div>

        {/* Customer Information */}
        <div className="border-b border-gray-900/10 pb-4">
          <h2 className="font-bold text-sm mb-2">Bill To (Customer):</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input
              required
              className="col-span-full"
              placeholder="Customer Name"
              type="text"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
            />
            <input
              className="col-span-full"
              placeholder="Customer Address"
              type="text"
              value={customerAddress}
              onChange={(event) => setCustomerAddress(event.target.value)}
            />
            <input
              placeholder="Customer Phone"
              type="tel"
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
            />
            <input
              placeholder="Customer Email"
              type="email"
              value={customerEmail}
              onChange={(event) => setCustomerEmail(event.target.value)}
            />
          </div>
        </div>

        {/* Due Date */}
        <div className="flex items-center space-x-2 pb-2">
          <label className="font-bold text-sm" htmlFor="dueDate">
            Due Date:
          </label>
          <input
            className="max-w-[150px]"
            type="date"
            name="dueDate"
            id="dueDate"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        </div>
        <table className="w-full p-4 text-left">
          <thead>
            <tr className="border-b border-gray-900/10 text-sm md:text-base">
              <th>ITEM</th>
              <th>QTY</th>
              <th className="text-center">PRICE</th>
              <th className="text-center">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <InvoiceItem
                key={item.id}
                id={item.id}
                name={item.name}
                qty={item.qty}
                price={item.price}
                onDeleteItem={deleteItemHandler}
                onEdtiItem={editItemHandler}
              />
            ))}
          </tbody>
        </table>
        <button
          className="rounded-md bg-blue-500 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-600"
          type="button"
          onClick={addItemHandler}
        >
          Add Item
        </button>
        <div className="flex flex-col items-end space-y-2 pt-6">
          <div className="flex w-full justify-between md:w-1/2">
            <span className="font-bold">Subtotal:</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex w-full justify-between md:w-1/2">
            <span className="font-bold">Discount:</span>
            <span>
              ({discount || '0'}%)₹{discountRate.toFixed(2)}
            </span>
          </div>
          <div className="flex w-full justify-between md:w-1/2">
            <span className="font-bold">Tax:</span>
            <span>
              ({tax || '0'}%)₹{taxRate.toFixed(2)}
            </span>
          </div>
          <div className="flex w-full justify-between border-t border-gray-900/10 pt-2 md:w-1/2">
            <span className="font-bold">Total:</span>
            <span className="font-bold">
              ₹{total % 1 === 0 ? total : total.toFixed(2)}
            </span>
          </div>
        </div>
        
        {/* Notes and Payment Terms */}
        <div className="space-y-2 pt-4 border-t border-gray-900/10">
          <div>
            <label className="font-bold text-sm" htmlFor="notes">
              Notes:
            </label>
            <textarea
              className="w-full mt-1 text-sm"
              rows="2"
              placeholder="Thank you for your business!"
              id="notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
            />
          </div>
          <div>
            <label className="font-bold text-sm" htmlFor="paymentTerms">
              Payment Terms:
            </label>
            <textarea
              className="w-full mt-1 text-sm"
              rows="2"
              placeholder="Payment due within 30 days"
              id="paymentTerms"
              value={paymentTerms}
              onChange={(event) => setPaymentTerms(event.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="basis-1/4 bg-transparent">
        <div className="sticky top-0 z-10 space-y-4 divide-y divide-gray-900/10 pb-8 md:pt-6 md:pl-4">
          <button
            className="w-full rounded-md bg-blue-500 py-2 text-sm text-white shadow-sm hover:bg-blue-600"
            type="submit"
          >
            Review Invoice
          </button>
          <button
            className="w-full rounded-md bg-gray-500 py-2 text-sm text-white shadow-sm hover:bg-gray-600"
            type="button"
            onClick={clearInvoiceHandler}
          >
            Clear Invoice
          </button>
          <InvoiceModal
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            invoiceInfo={{
              invoiceNumber,
              invoiceDate,
              dueDate,
              cashierName,
              customerName,
              customerAddress,
              customerPhone,
              customerEmail,
              companyName,
              companyAddress,
              companyPhone,
              companyEmail,
              companyGST,
              subtotal,
              taxRate,
              discountRate,
              total,
              notes,
              paymentTerms,
            }}
            items={items}
            onAddNextInvoice={addNextInvoiceHandler}
          />
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <label className="text-sm font-bold md:text-base" htmlFor="tax">
                Tax rate:
              </label>
              <div className="flex items-center">
                <input
                  className="w-full rounded-r-none bg-white shadow-sm"
                  type="number"
                  name="tax"
                  id="tax"
                  min="0.01"
                  step="0.01"
                  placeholder="0.0"
                  value={tax}
                  onChange={(event) => setTax(event.target.value)}
                />
                <span className="rounded-r-md bg-gray-200 py-2 px-4 text-gray-500 shadow-sm">
                  %
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <label
                className="text-sm font-bold md:text-base"
                htmlFor="discount"
              >
                Discount rate:
              </label>
              <div className="flex items-center">
                <input
                  className="w-full rounded-r-none bg-white shadow-sm"
                  type="number"
                  name="discount"
                  id="discount"
                  min="0"
                  step="0.01"
                  placeholder="0.0"
                  value={discount}
                  onChange={(event) => setDiscount(event.target.value)}
                />
                <span className="rounded-r-md bg-gray-200 py-2 px-4 text-gray-500 shadow-sm">
                  %
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default InvoiceForm;
