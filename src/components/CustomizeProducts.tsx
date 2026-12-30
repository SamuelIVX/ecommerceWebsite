"use client";

/**
 * Variant option picker — selects Wix product options, matches a variant once
 * every option group is chosen, and hands off to `Add`.
 */
import { products } from "@wix/stores";
import { useMemo, useState } from "react";
import Add from "./Add";

/**
 * Option choosers that match selected choices to a variant and render `Add`.
 * @param productId - Catalog product id passed to add-to-cart.
 * @param variants - Available Wix variants for stock/choice matching.
 * @param productOptions - Option groups (color/size/etc.) rendered as choosers.
 * @returns Variant pickers plus the add-to-cart block for the matched variant.
 * @example
 * <CustomizeProducts
 *   productId={product._id!}
 *   variants={product.variants!}
 *   productOptions={product.productOptions!}
 * />
 */
const CustomizeProducts = ({
  productId,
  variants,
  productOptions,
}: {
  productId: string;
  variants: products.Variant[];
  productOptions: products.ProductOption[];
}) => {
  const [selectedOptions, setSelectedOptions] = useState<{
    [key: string]: string;
  }>({});

  const allSelected =
    Object.keys(selectedOptions).length === productOptions.length;

  const selectedVariant = useMemo(() => {
    if (!allSelected) return undefined;
    return variants.find((v) => {
      const variantChoices = v.choices;
      if (!variantChoices) return false;
      return Object.entries(selectedOptions).every(
        ([key, value]) => variantChoices[key] === value
      );
    });
  }, [allSelected, selectedOptions, variants]);

  const handleOptionSelect = (optionType: string, choice: string) => {
    setSelectedOptions((prev) => ({ ...prev, [optionType]: choice }));
  };

  const isVariantInStock = (choices: { [key: string]: string }) => {
    return variants.some((variant) => {
      const variantChoices = variant.choices;

      if (!variantChoices) return false;

      return (
        Object.entries(choices).every(
          ([key, value]) => variantChoices[key] === value
        ) &&
        variant.stock?.inStock &&
        variant.stock?.quantity &&
        variant.stock?.quantity > 0
      );
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {productOptions.map((option) => (
        <div className="flex flex-col gap-3" key={option.name}>
          <div className="flex items-center justify-between text-sm">
            <h3 className="font-medium text-ink">Choose a {option.name}</h3>
            {selectedOptions[option.name!] && (
              <span className="text-xs text-ink-muted">
                {selectedOptions[option.name!]}
              </span>
            )}
          </div>
          <ul className="flex flex-wrap items-center gap-2.5">
            {option.choices?.map((choice) => {
              const disabled = !isVariantInStock({
                ...selectedOptions,
                [option.name!]: choice.description!,
              });

              const selected =
                selectedOptions[option.name!] === choice.description;

              return option.name === "Color" ? (
                <li key={choice.value}>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={`Color ${choice.description}`}
                    aria-pressed={selected}
                    onClick={() =>
                      handleOptionSelect(option.name!, choice.description!)
                    }
                    className={`w-8 h-8 rounded-full border border-border relative cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 transition-transform duration-150 ${
                      selected ? "ring-2 ring-accent ring-offset-2" : ""
                    }`}
                    style={{ backgroundColor: choice.value }}
                  >
                    {disabled && (
                      <span
                        aria-hidden="true"
                        className="block absolute inset-x-0 top-1/2 h-[1.5px] bg-ink -rotate-45"
                      />
                    )}
                  </button>
                </li>
              ) : (
                <li key={choice.value}>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-pressed={selected}
                    onClick={() =>
                      handleOptionSelect(option.name!, choice.description!)
                    }
                    className={`h-9 px-4 rounded-lg border text-sm font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                      selected
                        ? "bg-accent border-accent text-white"
                        : "bg-canvas border-border text-ink hover:border-accent hover:text-accent"
                    }`}
                  >
                    {choice.description}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <Add
        productId={productId}
        variantId={
          selectedVariant?._id || "00000000-0000-0000-0000-000000000000"
        }
        stockNumber={selectedVariant?.stock?.quantity || 0}
      />
    </div>
  );
};

export default CustomizeProducts;
