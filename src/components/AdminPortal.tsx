import React, { useState } from 'react';
import {
  AdminTab,
  CatalogItem,
  CategoryId,
  CustomerRecord,
  OrderRecord,
  OrderStatus,
} from '../types';
import {
  CATEGORY_LABELS,
  IMAGES,
  WEEKLY_SALES_DATA,
  getAdminPriceSummary,
} from '../data/catalog';

interface AdminPortalProps {
  isLoggedIn: boolean;
  catalog: CatalogItem[];
  orders: OrderRecord[];
  customers: CustomerRecord[];
  onLoginSuccess: () => void;
  onLogout: () => void;
  onExitToStorefront: () => void;
  onCycleOrderStatus: (orderId: string) => void;
  onSaveMenuItem: (item: CatalogItem, isNew: boolean) => void;
  onDeleteMenuItem: (itemId: string) => void;
  onToggleDealActive: (itemId: string) => void;
  onToast: (msg: string) => void;
}

const STATUS_BADGE_CLASS: Record<OrderStatus, string> = {
  New: 'bg-primary text-on-primary',
  Preparing: 'bg-flame-yellow text-on-flame-yellow',
  'Out for Delivery': 'bg-cream-gold text-on-cream-gold',
  Delivered: 'bg-success text-on-success',
  Cancelled: 'bg-fire-red text-on-fire-red',
};

const ADMIN_TABS: { id: AdminTab; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'orders', label: 'Orders' },
  { id: 'menu', label: 'Menu Management' },
  { id: 'customers', label: 'Customers' },
  { id: 'offers', label: 'Offers & Deals' },
];

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isLoggedIn,
  catalog,
  orders,
  customers,
  onLoginSuccess,
  onLogout,
  onExitToStorefront,
  onCycleOrderStatus,
  onSaveMenuItem,
  onDeleteMenuItem,
  onToggleDealActive,
  onToast,
}) => {
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CatalogItem | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  // Add/Edit Menu Item Modal State
  const [formName, setFormName] = useState('');
  const [formCat, setFormCat] = useState<CategoryId>('pizza');
  const [formDesc, setFormDesc] = useState('');
  const [formPriceS, setFormPriceS] = useState('');
  const [formPriceM, setFormPriceM] = useState('');
  const [formPriceL, setFormPriceL] = useState('');
  const [formAvailable, setFormAvailable] = useState(true);
  const [formImgPreview, setFormImgPreview] = useState<string>(IMAGES.malaiBotiPizza);

  const openAddModal = () => {
    setEditingItemId(null);
    setFormName('');
    setFormCat('pizza');
    setFormDesc('');
    setFormPriceS('500');
    setFormPriceM('1000');
    setFormPriceL('1400');
    setFormAvailable(true);
    setFormImgPreview(IMAGES.malaiBotiPizza);
    setEditModalOpen(true);
  };

  const openEditModal = (item: CatalogItem) => {
    setEditingItemId(item.id);
    setFormName(item.name);
    setFormCat(item.cat);
    setFormDesc(item.desc);
    if (item.prices.base !== undefined) {
      setFormPriceS(String(item.prices.base));
      setFormPriceM('');
      setFormPriceL('');
    } else {
      setFormPriceS(item.prices.S !== undefined ? String(item.prices.S) : '');
      setFormPriceM(item.prices.M !== undefined ? String(item.prices.M) : '');
      setFormPriceL(item.prices.L !== undefined ? String(item.prices.L) : '');
    }
    setFormAvailable(item.available);
    setFormImgPreview(item.img);
    setEditModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormImgPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveMenuModal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formName.trim();
    if (!trimmedName) {
      onToast('Please enter an item name.');
      return;
    }

    const sVal = Number(formPriceS);
    const mVal = Number(formPriceM);
    const lVal = Number(formPriceL);

    let prices: CatalogItem['prices'];
    if (formCat === 'pizza' && (mVal > 0 || lVal > 0)) {
      prices = {};
      if (sVal > 0) prices.S = sVal;
      if (mVal > 0) prices.M = mVal;
      if (lVal > 0) prices.L = lVal;
    } else if (sVal > 0 && lVal > 0 && !mVal) {
      prices = { S: sVal, L: lVal };
    } else {
      prices = { base: sVal > 0 ? sVal : mVal > 0 ? mVal : 350 };
    }

    const existing = editingItemId
      ? catalog.find((x) => x.id === editingItemId)
      : undefined;

    const itemPayload: CatalogItem = {
      id: editingItemId ?? `item-${Date.now()}`,
      name: trimmedName,
      cat: formCat,
      img: formImgPreview || IMAGES.zingerBurger,
      prices,
      desc: formDesc.trim() || 'Freshly prepared at Flavorist Canal Gardens.',
      isDeal: existing?.isDeal,
      included: existing?.included,
      available: formAvailable,
    };

    onSaveMenuItem(itemPayload, !editingItemId);
    setEditModalOpen(false);
    onToast('Menu item saved!');
  };

  // Dynamic metrics rooted in baseline + live orders
  const extraOrdersCount = Math.max(0, orders.length - 2);
  const extraSalesAmount = orders
    .slice(0, extraOrdersCount)
    .reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = 148 + extraOrdersCount;
  const todaysSales = 18450 + extraSalesAmount;
  const activeOrdersCount =
    4 + orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length;

  const dealItems = catalog.filter((item) => item.isDeal);

  const editingItem = editingItemId
    ? catalog.find((x) => x.id === editingItemId)
    : undefined;
  const isEditingDeal = Boolean(editingItem?.isDeal);
  const isLoadedFries =
    editingItem?.id === 'loaded-fries' || formName.trim().toLowerCase() === 'loaded fries';
  const showThreeSizes = formCat === 'pizza' && !isEditingDeal;
  const showTwoSizes = formCat === 'fried' && isLoadedFries;

  if (!isLoggedIn) {
    const handleAdminSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (
        adminEmail.trim().toLowerCase() === 'basitraaja52@gmail.com' &&
        adminPassword === 'Flavoristlogin01!'
      ) {
        setLoginError('');
        setAdminPassword('');
        onLoginSuccess();
        setActiveTab('dashboard');
      } else {
        setLoginError('Invalid email or password.');
      }
    };

    return (
      <section className="flex-1 flex items-center justify-center py-section px-page-margin lg:px-gutter-xl">
        <form
          onSubmit={handleAdminSubmit}
          className="max-w-md w-full bg-surface text-on-surface rounded-xl p-gutter-lg lg:p-gutter-xl shadow-lg flex flex-col gap-gutter-md page-enter"
        >
          <div className="flex items-center justify-center gap-2">
            <img
              src={IMAGES.brandLogo}
              width={52}
              height={52}
              referrerPolicy="no-referrer"
              alt="Flavorist Logo"
              className="w-13 h-13 object-contain shrink-0"
            />
            <span className="font-headline text-headline-lg text-secondary uppercase">
              Flavorist Admin
            </span>
          </div>

          <input
            type="email"
            value={adminEmail}
            onChange={(e) => {
              setAdminEmail(e.target.value);
              if (loginError) setLoginError('');
            }}
            placeholder="Admin Email"
            aria-label="Admin email"
            autoComplete="username"
            required
            className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-2 focus:outline-primary"
          />
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => {
              setAdminPassword(e.target.value);
              if (loginError) setLoginError('');
            }}
            placeholder="Password"
            aria-label="Admin password"
            autoComplete="current-password"
            required
            className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-2 focus:outline-primary"
          />

          {loginError && (
            <p role="alert" className="font-label text-label-sm text-error text-center">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            className="btn-proto w-full bg-primary text-on-primary font-label text-label-lg py-3 rounded-full cursor-pointer hover:bg-flame-yellow"
          >
            Login to Dashboard
          </button>

          <button
            type="button"
            onClick={onExitToStorefront}
            className="font-label text-label-sm text-outline hover:text-secondary underline text-center cursor-pointer"
          >
            ← Back to Customer Storefront
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
      {/* Persistent Sidebar */}
      <aside className="lg:col-span-3 bg-chocolate-dark text-on-chocolate-dark p-gutter-md lg:p-gutter-lg flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-outline/30 gap-gutter-md">
        <div className="flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <img
                src={IMAGES.brandLogo}
                width={44}
                height={44}
                referrerPolicy="no-referrer"
                alt="Logo"
                className="w-11 h-11 object-contain shrink-0"
              />
              <span className="font-script text-script-md text-cream-gold">Flavorist Admin</span>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="lg:hidden px-3 py-1.5 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm cursor-pointer"
            >
              Logout
            </button>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {ADMIN_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left px-4 py-2 lg:py-2.5 rounded-full font-label text-label-sm lg:text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-chocolate-dark hover:bg-secondary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2">
          <button
            type="button"
            onClick={onExitToStorefront}
            className="font-label text-label-sm text-cream-gold hover:text-primary underline text-center py-1 cursor-pointer"
          >
            View Customer Storefront
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="btn-proto bg-fire-red text-on-fire-red font-label text-label-lg py-2.5 rounded-full cursor-pointer"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="lg:col-span-9 p-page-margin lg:p-gutter-xl bg-secondary text-on-secondary">
        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-xl text-cream-gold uppercase">
              Dashboard
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md lg:gap-gutter-lg">
              <div className="bg-surface text-on-surface rounded-xl p-gutter-md lg:p-gutter-lg shadow">
                <span className="font-label text-label-sm text-outline">Total Orders</span>
                <p className="font-headline text-headline-lg-mobile lg:text-headline-xl text-secondary tabular-nums">
                  {totalOrdersCount}
                </p>
              </div>
              <div className="bg-surface text-on-surface rounded-xl p-gutter-md lg:p-gutter-lg shadow">
                <span className="font-label text-label-sm text-outline">Today&apos;s Sales</span>
                <p className="font-headline text-headline-lg-mobile lg:text-headline-xl text-secondary tabular-nums">
                  Rs. {todaysSales.toLocaleString()}
                </p>
              </div>
              <div className="bg-surface text-on-surface rounded-xl p-gutter-md lg:p-gutter-lg shadow">
                <span className="font-label text-label-sm text-outline">Active Orders</span>
                <p className="font-headline text-headline-lg-mobile lg:text-headline-xl text-secondary tabular-nums">
                  {activeOrdersCount}
                </p>
              </div>
            </div>

            <div className="bg-surface text-on-surface rounded-xl p-gutter-md lg:p-gutter-lg shadow">
              <h2 className="font-headline text-headline-md text-secondary uppercase mb-gutter-md">
                Weekly Sales (PKR)
              </h2>
              <div className="grid grid-cols-7 gap-gutter-sm items-end h-44 pt-4">
                {WEEKLY_SALES_DATA.map((bar) => (
                  <div
                    key={bar.day}
                    className="flex flex-col items-center gap-1 h-full justify-end"
                    title={`${bar.day}: Rs. ${bar.amount.toLocaleString()}`}
                  >
                    <div
                      className={`w-full rounded-t-lg transition-transform hover:scale-y-105 origin-bottom ${
                        bar.highlight ? 'bg-fire-red' : 'bg-primary'
                      } ${bar.heightClass}`}
                    />
                    <span
                      className={`font-label text-label-sm ${
                        bar.highlight ? 'text-secondary' : 'text-outline'
                      }`}
                    >
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-xl text-cream-gold uppercase">
              Orders
            </h1>

            <div className="bg-surface text-on-surface rounded-xl overflow-x-auto shadow-md">
              <table className="w-full text-left min-w-[540px]">
                <thead className="bg-surface-container font-label text-label-sm text-secondary uppercase">
                  <tr>
                    <th className="p-4">Order</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-subtle font-body text-body-md">
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="hover:bg-surface-container/60 transition-colors duration-200 cursor-pointer"
                    >
                      <td className="p-4 font-title text-secondary tabular-nums">
                        #FLV-{order.id}
                      </td>
                      <td className="p-4">{order.customerName}</td>
                      <td className="p-4 tabular-nums">Rs. {order.total.toLocaleString()}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${
                            STATUS_BADGE_CLASS[order.status]
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCycleOrderStatus(order.id);
                          }}
                          className="bg-secondary text-on-secondary px-3 py-1 rounded-full font-label text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Next Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedOrder && (
              <div className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-md page-enter">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-headline text-headline-md text-secondary uppercase">
                    Order #FLV-{selectedOrder.id} · {selectedOrder.customerName}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(null)}
                    className="font-label text-label-sm text-outline hover:text-secondary cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <p className="font-body text-body-md text-outline mt-1">
                  Total: Rs. {selectedOrder.total.toLocaleString()} · Items:{' '}
                  {selectedOrder.itemsSummary}
                </p>
                <p className="font-body text-body-md text-outline mt-1">
                  Address: {selectedOrder.address} · Phone: {selectedOrder.phone} · Payment:{' '}
                  {selectedOrder.paymentMethod}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Menu Management */}
        {activeTab === 'menu' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-xl text-cream-gold uppercase">
                Menu Management
              </h1>
              <button
                type="button"
                onClick={openAddModal}
                className="btn-proto bg-primary text-on-primary font-label text-label-lg px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap"
              >
                + Add New Item
              </button>
            </div>

            <div className="bg-surface text-on-surface rounded-xl divide-y divide-outline-subtle shadow-md">
              {catalog.map((item) => (
                <div
                  key={item.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-container/50 transition-colors"
                >
                  <div>
                    <p className="font-title text-title-md text-secondary">{item.name}</p>
                    <p className="font-body text-body-md text-outline">
                      {CATEGORY_LABELS[item.cat]} · {getAdminPriceSummary(item)} ·{' '}
                      {item.available ? 'Available' : 'Unavailable'}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="px-3 py-1.5 rounded-full bg-surface-container text-secondary font-label text-label-sm hover:bg-cream-gold cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="px-3 py-1.5 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm hover:opacity-90 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customers */}
        {activeTab === 'customers' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-xl text-cream-gold uppercase">
              Customers
            </h1>
            <div className="bg-surface text-on-surface rounded-xl divide-y divide-outline-subtle shadow-md">
              {customers.map((customer) => (
                <div
                  key={customer.id}
                  className="p-4 flex flex-wrap justify-between gap-2 hover:bg-surface-container/50"
                >
                  <span className="font-body text-body-md text-secondary">
                    {customer.name} · {customer.phone}
                  </span>
                  <span className="font-label text-label-sm text-outline">
                    {customer.ordersCount} Orders · {customer.area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Offers & Deals */}
        {activeTab === 'offers' && (
          <div className="page-enter flex flex-col gap-gutter-lg">
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-xl text-cream-gold uppercase">
              Offers &amp; Deals
            </h1>
            <div className="flex flex-col gap-gutter-md">
              {dealItems.map((deal) => (
                <div
                  key={deal.id}
                  className="bg-surface text-on-surface rounded-xl p-gutter-lg shadow-md flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-title text-title-lg text-secondary">{deal.name}</p>
                    <p className="font-body text-body-md text-outline">
                      {deal.desc} · {getAdminPriceSummary(deal)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleDealActive(deal.id);
                      onToast(deal.available ? `${deal.name} paused` : `${deal.name} activated`);
                    }}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-sm cursor-pointer ${
                      deal.available
                        ? 'bg-success text-on-success'
                        : 'bg-surface-container text-secondary'
                    }`}
                  >
                    {deal.available ? 'Active' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-chocolate-dark/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="modal-pop bg-surface text-on-surface rounded-xl p-gutter-xl max-w-sm w-full shadow-lg flex flex-col gap-gutter-md">
            <h2 id="delete-modal-title" className="font-headline text-headline-md text-secondary uppercase">
              Delete Menu Item?
            </h2>
            <p className="font-body text-body-md text-outline">
              Delete &quot;{deleteTarget.name}&quot; from the Flavorist menu?
            </p>
            <div className="flex justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-full bg-surface-container text-secondary font-label text-label-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteMenuItem(deleteTarget.id);
                  setDeleteTarget(null);
                  onToast('Item deleted');
                }}
                className="px-4 py-2 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Menu Item Modal */}
      {editModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-chocolate-dark/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-modal-title"
        >
          <form
            onSubmit={handleSaveMenuModal}
            className="modal-pop bg-surface text-on-surface rounded-xl p-gutter-xl max-w-md w-full shadow-lg flex flex-col gap-gutter-sm"
          >
            <h2 id="edit-modal-title" className="font-headline text-headline-md text-secondary uppercase">
              {editingItemId ? 'Edit Menu Item' : 'Add Menu Item'}
            </h2>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="Item Name"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2 text-on-surface focus:outline-2 focus:outline-primary"
            />
            <select
              value={formCat}
              onChange={(e) => {
                const nextCat = e.target.value as CategoryId;
                setFormCat(nextCat);
                if (nextCat !== 'pizza') {
                  setFormPriceM('');
                  if (!isLoadedFries) setFormPriceL('');
                }
              }}
              aria-label="Category"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2 text-on-surface focus:outline-2 focus:outline-primary"
            >
              <option value="pizza">Pizza</option>
              <option value="burgers">Burgers</option>
              <option value="shawarma">Shawarma</option>
              <option value="fried">Fried Items</option>
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="font-body text-body-md text-outline"
            />
            <textarea
              rows={2}
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
              placeholder="Description"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2 text-on-surface focus:outline-2 focus:outline-primary"
            />
            {showThreeSizes ? (
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  value={formPriceS}
                  onChange={(e) => setFormPriceS(e.target.value)}
                  placeholder="Small Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface focus:outline-2 focus:outline-primary"
                />
                <input
                  type="number"
                  value={formPriceM}
                  onChange={(e) => setFormPriceM(e.target.value)}
                  placeholder="Med Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface focus:outline-2 focus:outline-primary"
                />
                <input
                  type="number"
                  value={formPriceL}
                  onChange={(e) => setFormPriceL(e.target.value)}
                  placeholder="Large Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface focus:outline-2 focus:outline-primary"
                />
              </div>
            ) : showTwoSizes ? (
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={formPriceS}
                  onChange={(e) => setFormPriceS(e.target.value)}
                  placeholder="Small Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface focus:outline-2 focus:outline-primary"
                />
                <input
                  type="number"
                  value={formPriceL}
                  onChange={(e) => setFormPriceL(e.target.value)}
                  placeholder="Large Rs."
                  className="rounded-lg border border-outline-subtle px-2 py-1.5 text-on-surface focus:outline-2 focus:outline-primary"
                />
              </div>
            ) : (
              <input
                type="number"
                value={formPriceS}
                onChange={(e) => setFormPriceS(e.target.value)}
                placeholder="Price Rs."
                className="rounded-lg border border-outline-subtle px-3 py-1.5 text-on-surface focus:outline-2 focus:outline-primary"
              />
            )}
            <label className="flex items-center gap-2 font-body text-body-md text-secondary cursor-pointer">
              <input
                type="checkbox"
                checked={formAvailable}
                onChange={(e) => setFormAvailable(e.target.checked)}
                className="rounded text-primary accent-primary"
              />
              <span>Available for order</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 rounded-full bg-surface-container text-secondary font-label text-label-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-sm cursor-pointer"
              >
                Save Item
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
