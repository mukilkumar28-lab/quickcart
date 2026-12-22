"use client";

import { useState } from "react";
import Badge from "@/components/Badge";
import {
  sampleApplications,
  storeStatusColor,
  type StoreApplication,
  type StoreStatus,
} from "@/lib/sample-admin";

export default function AdminStoresPage() {
  const [stores, setStores] = useState<StoreApplication[]>(sampleApplications);

  function updateStatus(storeId: string, status: StoreStatus) {
    setStores((previous) =>
      previous.map((store) =>
        store.id === storeId ? { ...store, status } : store
      )
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-green-700">Supermarkets</h1>
      <p className="mt-1 text-gray-600">
        Approve new stores and suspend rule breakers. Changes reset on refresh
        for now.
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3 font-medium">Store</th>
              <th className="px-4 py-3 font-medium">Owner</th>
              <th className="px-4 py-3 font-medium">Area</th>
              <th className="px-4 py-3 font-medium">Applied</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stores.map((store) => (
              <tr key={store.id}>
                <td className="px-4 py-3 font-medium">{store.name}</td>
                <td className="px-4 py-3">{store.ownerName}</td>
                <td className="px-4 py-3">{store.area}</td>
                <td className="px-4 py-3">{store.appliedOn}</td>
                <td className="px-4 py-3">
                  <Badge color={storeStatusColor[store.status]}>
                    {store.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    {store.status === "Pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(store.id, "Approved")}
                          className="rounded-lg bg-green-600 px-3 py-1 text-xs font-semibold text-white hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(store.id, "Rejected")}
                          className="rounded-lg border border-red-500 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {store.status === "Approved" && (
                      <button
                        onClick={() => updateStatus(store.id, "Suspended")}
                        className="rounded-lg border border-red-500 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Suspend
                      </button>
                    )}

                    {store.status === "Suspended" && (
                      <button
                        onClick={() => updateStatus(store.id, "Approved")}
                        className="rounded-lg bg-green-600 px-3 py-1 text-xs font-semibold text-white hover:bg-green-700"
                      >
                        Reactivate
                      </button>
                    )}

                    {store.status === "Rejected" && (
                      <span className="text-xs text-gray-500">No action</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
