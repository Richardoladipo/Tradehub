'use client';
import React, { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import Image from "next/image";

type AuctionState = {
  id?: string;
  title?: string;
  description?: string;
  image?: string;
  startingPrice?: number;
  currentBid?: number;
  lowestBid?: number | null;
  highestBid?: number | null;
  highestBidder?: string | null;
  started?: boolean;
  timeLeftMs?: number | null;
};

type NewBidPayload = {
  amount: number;
  bidder?: string;
  timeLeftMs?: number;
};

type AuctionEndedPayload = {
  highestBid?: number;
  highestBidder?: string;
};

type BidErrorPayload = {
  message: string;
};

type ServerToClientEvents = {
  auctionUpdate: (data: AuctionState) => void;
  newBid: (data: NewBidPayload) => void;
  auctionEnded: (payload: AuctionEndedPayload) => void;
  bidError: (err: BidErrorPayload) => void;
};

type ClientToServerEvents = {
  startAuction: (payload: { durationSeconds: number }) => void;
  placeBid: (payload: { amount: number; bidder: string }) => void;
  subscribeAuction?: (auctionId: string) => void;
};

export interface AuctionCardProps {
  auctionId?: string;
  socketUrl?: string;
  initialImage?: string;
  showControls?: boolean;
  className?: string;
}

export default function AuctionCard({
  auctionId,
  socketUrl,
  initialImage = "/image/HP-G6-ELITEBOOK.png",
  showControls = true,
  className = "",
}: AuctionCardProps) {
  const [auction, setAuction] = useState<AuctionState>({});
  const [bidInput, setBidInput] = useState("");
  const socketRef = useRef<Socket<ServerToClientEvents, ClientToServerEvents> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (socketRef.current) return;

    const socket = socketUrl ? io(socketUrl) : io();
    socketRef.current = socket;

    socket.on("connect", () => {
      if (auctionId && socketRef.current && socketRef.current.emit) {
        socketRef.current.emit("subscribeAuction", auctionId);
      }
    });

    socket.on("auctionUpdate", (data) => {
      setAuction(data);
    });

    socket.on("newBid", (data) => {
      setAuction((prev) => ({
        ...prev,
        currentBid: data.amount,
        highestBid: data.amount,
        timeLeftMs: data.timeLeftMs,
      }));
    });

    socket.on("auctionEnded", (payload) => {
      window.alert("Auction ended. Winner: " + (payload.highestBidder || "n/a") + " for $" + (payload.highestBid ?? "-"));
    });

    socket.on("bidError", (err) => {
      window.alert("Bid error: " + err.message);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [socketUrl, auctionId]);

  function formatCurrency(n?: number) {
    if (n == null) return "-";
    return `$${Number(n).toLocaleString()}`;
  }

  function formatTime(ms?: number | null) {
    if (ms == null) return "--:--:--";
    const total = Math.max(0, Math.floor(ms / 1000));
    const hh = String(Math.floor(total / 3600)).padStart(2, "0");
    const mm = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const ss = String(total % 60).padStart(2, "0");
    return `${hh}:${mm}:${ss}`;
  }

  function handleStart() {
    const s = socketRef.current;
    if (!s) return;
    s.emit("startAuction", { durationSeconds: 180 });
  }

  function handlePlaceBid() {
    const s = socketRef.current;
    if (!s) {
      window.alert("Not connected to server");
      return;
    }
    const amount = Number(bidInput.replace(/[^0-9.]/g, ""));
    if (!amount || isNaN(amount)) {
      window.alert("Enter a valid number");
      return;
    }
    s.emit("placeBid", { amount, bidder: "ClientUser" });
    setBidInput("");
  }

  const imageSrc = auction.image || initialImage;

  return (
    <section className={`w-full bg-white pl-20 ${className}`}>
      <div className="rounded-lg overflow-hidden text-white">
        <div className="flex items-center md:flex-row">
          {/* Left: product image */}
          <div className="p-6 md:p-10 md:w-2/3 flex items-center justify-center">
            <div className="bg-white rounded-lg p-4 shadow-lg w-full max-w-md">
              <Image
                src={imageSrc}
                alt={auction.title || "product"}
                width={400}
                height={300}
                className="w-full h-44 object-contain"
              />
            </div>
          </div>

          {/* Right: info & actions */}
          <div className="p-6 md:w-1/3 flex flex-col justify-center gap-6">
            <div className="flex flex-col gap-2">
              {showControls && (
                <button
                  onClick={handleStart}
                  className="bg-yellow-500 text-indigo-900 font-bold rounded-full px-6 py-2 text-center hover:opacity-95"
                  type="button"
                >
                  START BID
                </button>
              )}
            </div>

            <div className="bg-white text-gray-800 rounded-lg p-4">
              <div className="text-sm">{auction.title || "Item"}</div>
              <div className="text-xs text-gray-500 mb-2">{auction.description}</div>

              <div className="text-sm">Starting price:</div>
              <div className="font-bold text-lg">{formatCurrency(auction.startingPrice)}</div>

              <div className="text-sm mt-3">Lowest bid:</div>
              <div className="text-gray-700">{formatCurrency(auction.lowestBid ?? auction.startingPrice)}</div>

              <div className="text-sm mt-3">Highest bid:</div>
              <div className="text-gray-700">{formatCurrency(auction.highestBid ?? auction.currentBid)}</div>

              <div className="text-xs text-gray-500 mt-4">TIME LEFT:</div>
              <div className="font-mono text-sm">{formatTime(auction.timeLeftMs)}</div>
            </div>

            {showControls && (
              <div className="bg-white p-3 rounded">
                <div className="flex gap-2 items-center">
                  <input
                    value={bidInput}
                    onChange={(e) => setBidInput(e.target.value)}
                    placeholder="Enter bid amount"
                    className="flex-1 border px-3 py-2 rounded"
                    type="text"
                    aria-label="Bid amount"
                  />
                  <button onClick={handlePlaceBid} className="bg-indigo-700 text-white px-4 py-2 rounded" type="button">
                    Place Bid
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}