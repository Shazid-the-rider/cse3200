
"use client";

import { useState } from "react";
import {
  FaWhatsapp,
  FaFacebookMessenger,
  FaTelegramPlane,
} from "react-icons/fa";

type Props = {
  productId: string;
  productName: string;
  adminId: string;
  stock: number;
};

export default function OrderContactModal({
  productId,
  productName,
  adminId,
  stock,
}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const message = `Hello, I want to order ${productName}.
Product ID: ${productId}
Admin ID: ${adminId}`;

  // Replace with your actual contact information
  const whatsappNumber = "8801XXXXXXXXX";
  const messengerUsername = "YOUR_PAGE_USERNAME";
  const telegramUsername = "YOUR_TELEGRAM_USERNAME";

  const whatsappLink = `https://wa.me/8801708117560`;

  const messengerLink = `https://m.me/1328405063682664`;

  const telegramLink = `https://t.me/Automated_Kenakata_bot`;

  return (
    <>
      {/* Order Now Button */}
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        disabled={stock <= 0}
        className={`mt-8 block w-full rounded-xl py-4 font-semibold text-white shadow-md transition-all duration-200 ${
          stock > 0
            ? "bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
            : "cursor-not-allowed bg-gray-400"
        }`}
      >
        {stock > 0 ? "Order Now" : "Out of Stock"}
      </button>

      {/* Contact Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            {/* Gradient Header */}
            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-6 py-8 text-center text-white">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-2xl hover:bg-white/30"
                aria-label="Close modal"
              >
                &times;
              </button>

              <h2 className="text-2xl font-bold">
                Place Your Order
              </h2>

              <p className="mt-2 text-sm text-white/80">
                {productName}
              </p>

              <p className="mt-1 text-xs text-white/70">
                Choose your preferred platform
              </p>
            </div>

            {/* Contact Options */}
            <div className="space-y-3 p-6">

              {/* WhatsApp */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-green-500 hover:bg-green-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                  <FaWhatsapp className="text-3xl text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    WhatsApp
                  </h3>
                  <p className="text-sm text-gray-500">
                    Chat with us on WhatsApp
                  </p>
                </div>

                <span className="ml-auto text-xl text-gray-400">
                  →
                </span>
              </a>

              {/* Messenger */}
              <a
                href={messengerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-blue-500 hover:bg-blue-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                  <FaFacebookMessenger className="text-3xl text-blue-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Messenger
                  </h3>
                  <p className="text-sm text-gray-500">
                    Chat with us on Messenger
                  </p>
                </div>

                <span className="ml-auto text-xl text-gray-400">
                  →
                </span>
              </a>

              {/* Telegram */}
              <a
                href={telegramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-gray-200 p-4 transition hover:border-sky-500 hover:bg-sky-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100">
                  <FaTelegramPlane className="text-3xl text-sky-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    Telegram
                  </h3>
                  <p className="text-sm text-gray-500">
                    Chat with us on Telegram
                  </p>
                </div>

                <span className="ml-auto text-xl text-gray-400">
                  →
                </span>
              </a>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="mt-3 w-full rounded-xl bg-gray-100 py-3 font-medium text-gray-600 transition hover:bg-gray-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
