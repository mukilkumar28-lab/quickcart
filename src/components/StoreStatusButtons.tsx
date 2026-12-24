"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { StoreStatus } from "@/lib/store-status";

type StoreStatusButtonsProps = {
  storeId: string;
  status: StoreStatus;
};

export default function StoreStatusButtons({
  storeId,
  status,
}: StoreStatusButtonsProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function change(newStatus: StoreStatus) {
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: rpcError } = await supabase.rpc("set_supermarket_status", {
      p_supermarket_id: storeId,
      p_status: newStatus,
    });

    setLoading(false);

    if (rpcError) {
      setError(rpcError.message);
      return;
    }

    router.refresh();
  }

  const green =
    "rounded-lg bg-green-600 px-3 py-1 text-xs font-semibold text-white hover:bg-green-700 disabled:bg-gray-300";
  const red =
    "rounded-lg border border-red-500 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50";

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {status === "pending" && (
          <>
            <button disabled={loading} onClick={() => change("approved")} className={green}>
              Approve
            </button>
            <button disabled={loading} onClick={() => change("rejected")} className={red}>
              Reject
            </button>
          </>
        )}
        {status === "approved" && (
          <button disabled={loading} onClick={() => change("suspended")} className={red}>
            Suspend
          </button>
        )}
        {status === "suspended" && (
          <button disabled={loading} onClick={() => change("approved")} className={green}>
            Reactivate
          </button>
        )}
        {status === "rejected" && (
          <span className="text-xs text-gray-500">No action</span>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
