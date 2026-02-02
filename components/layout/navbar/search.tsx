"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Form from "next/form";
import { useSearchParams } from "next/navigation";

export default function Search() {
  const searchParams = useSearchParams();

  return (
    <Form
      action="/search"
      className="w-max-[550px] relative w-full lg:w-80 xl:w-full"
    >
      <input
        key={searchParams?.get("q")}
        type="text"
        name="q"
        placeholder="Search for products..."
        autoComplete="off"
        defaultValue={searchParams?.get("q") || ""}
        className="text-md w-full rounded-lg border border-white/10 bg-transparent px-4 py-2 text-[#fafafa] placeholder:text-[#737373] focus:border-white/20 focus:outline-none md:text-sm"
      />
      <div className="absolute right-0 top-0 mr-3 flex h-full items-center text-[#737373]">
        <MagnifyingGlassIcon className="h-4" />
      </div>
    </Form>
  );
}

export function SearchSkeleton() {
  return (
    <form className="w-max-[550px] relative w-full lg:w-80 xl:w-full">
      <input
        placeholder="Search for products..."
        className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-2 text-sm text-[#fafafa] placeholder:text-[#737373]"
      />
      <div className="absolute right-0 top-0 mr-3 flex h-full items-center text-[#737373]">
        <MagnifyingGlassIcon className="h-4" />
      </div>
    </form>
  );
}
