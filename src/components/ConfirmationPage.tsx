import React from 'react';
import { OrderRecord } from '../types';

interface ConfirmationPageProps {
  order: OrderRecord | null;
  onBackHome: () => void;
}

export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({
  order,
  onBackHome,
}) => {
  const orderId = order?.id ?? '1048';
  const status = order?.status ?? 'Preparing';

  const stepIndex =
    status === 'Delivered'
      ? 3
      : status === 'Out for Delivery'
      ? 2
      : status === 'Preparing'
      ? 1
      : 0;

  const steps = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'];

  return (
    <div className="page-enter py-gutter-md lg:py-section-sm">
      <div className="max-w-4xl mx-auto px-page-margin lg:px-gutter-xl">
        <div className="bg-surface text-on-surface rounded-xl p-gutter-lg lg:p-gutter-xl shadow-md flex flex-col gap-gutter-md lg:gap-gutter-lg text-center items-center">
          <span className="inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-success text-on-success">
            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </span>

          <div>
            <span className="font-label text-label-sm text-success uppercase">
              Order Confirmed · #FLV-{orderId}
            </span>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-xl text-secondary uppercase">
              Thank You! Your Food Is Firing Up
            </h1>
            <p className="font-body text-body-md text-outline mt-1">
              Preparing your order now · 25–30 mins
            </p>
            {order && (
              <p className="font-body text-body-md text-secondary mt-2">
                {order.itemsSummary} · Total Rs. {order.total.toLocaleString()} ({order.paymentMethod})
              </p>
            )}
          </div>

          <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm pt-2">
            {steps.map((label, idx) => {
              const completed = idx < stepIndex || (idx === 0 && stepIndex === 0);
              const current = idx === stepIndex && idx > 0;
              const isHighlighted = idx === 0 || idx <= stepIndex;
              return (
                <div key={label} className="flex flex-col gap-1">
                  <div
                    className={`h-2.5 rounded-full ${
                      completed
                        ? 'bg-success'
                        : current || (idx === 1 && stepIndex === 0)
                        ? 'bg-primary'
                        : 'bg-surface-container-high'
                    }`}
                  />
                  <span
                    className={`font-label text-label-sm ${
                      isHighlighted || idx === 1 ? 'text-secondary' : 'text-outline'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="btn-proto bg-secondary text-on-secondary font-label text-label-lg px-gutter-xl py-3 rounded-full cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};
