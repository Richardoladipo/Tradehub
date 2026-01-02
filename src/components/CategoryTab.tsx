"use client"
import React, { useState } from "react";

type Category = {
  id: string;
  label: string;
};

const defaultCategories: Category[] = [
  { id: "appliances", label: "Appliances" },
  { id: "home-office", label: "Home & Office" },
  { id: "shoes", label: "Shoes" },
  { id: "jewelry", label: "Jewelry" },
  { id: "clothing", label: "Clothing" },
  { id: "wireless", label: "Wireless Tech" },
];

export default function CategoryTabs({
  categories = defaultCategories,
  initial = 0,
  onChange,
}: {
  categories?: Category[];
  initial?: number;
  onChange?: (category: Category) => void;
}) {
  const [active, setActive] = useState<number>(initial);

  function handleClick(i: number) {
    setActive(i);
    if (onChange) onChange(categories[i]);
  }

  return (
    <div className="grid grid-cols-3 gap-x-4 gap-y-10 items-center justify-items-center py-4 px-4 pt-15">
      {categories.map((cat, i) => {
        const isActive = i === active;
        return (
          <button
            key={cat.id}
            onClick={() => handleClick(i)}
            aria-current={isActive ? "true" : undefined}
            className="relative focus:outline-none w-full max-w-65 flex justify-center"
            style={{ zIndex: isActive ? 20 : 10 }}
          >
            <span
              className="inline-block"
              style={{
                width: 220,
                height: 40,
                background: isActive ? "#0ea5e9" : "#777777",
                color: isActive ? "#fff" : "#eee",
                transform: "skewX(-20deg)",
                borderRadius: 6,
                display: "inline-block",
                padding: 0,
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  transform: "skewX(20deg)",
                  width: "100%",
                  height: "100%",
                  lineHeight: "40px",
                  textAlign: "center",
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                {cat.label}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}