"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Link } from "@inertiajs/react"
import { Package, Edit, Trash, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatRupiah } from "@/lib/utils"

export type Product = {
  id: string | number
  name: string
  slug: string
  price: number
  stock: number
  image?: string | null
}

interface ColumnProps {
  onDelete: (slug: string) => void
}

export const getProductColumns = ({ onDelete }: ColumnProps): ColumnDef<Product>[] => [
  {
    accessorKey: "image",
    header: () => <span className="uppercase tracking-wider text-[10px] font-bold text-gray-400">Gambar</span>,
    cell: ({ row }) => {
      const product = row.original
      return (
        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-gray-700">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-gray-800 flex items-center justify-center text-gray-500">
              <Package className="h-6 w-6" />
            </div>
          )}
        </div>
      )
    },
    enableSorting: false,
  },
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 hover:bg-transparent uppercase tracking-wider text-[10px] font-bold text-gray-400 hover:text-white"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Nama Gear
        <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="font-bold text-white block max-w-[200px] truncate">{row.getValue("name")}</span>
    ),
  },
  {
    accessorKey: "price",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 hover:bg-transparent uppercase tracking-wider text-[10px] font-bold text-gray-400 hover:text-white"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Harga
        <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="font-black text-orange-400">
        {formatRupiah(Number(row.getValue("price")))}
      </span>
    ),
  },
  {
    accessorKey: "stock",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 hover:bg-transparent uppercase tracking-wider text-[10px] font-bold text-gray-400 hover:text-white"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Stok
        <ArrowUpDown className="ml-2 h-3.5 w-3.5" />
      </Button>
    ),
    cell: ({ row }) => {
      const stock = Number(row.getValue("stock"))
      return (
        <span
          className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
            stock > 10
              ? "bg-green-500/20 text-green-400 border-green-500/30"
              : stock > 0
              ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
              : "bg-red-500/20 text-red-400 border-red-500/30"
          }`}
        >
          {stock} unit
        </span>
      )
    },
  },
  {
    id: "actions",
    header: () => <div className="text-right uppercase tracking-wider text-[10px] font-bold text-gray-400">Aksi</div>,
    cell: ({ row }) => {
      const product = row.original
      return (
        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link
            href={`/seller/products/${product.slug}/edit`}
            className="inline-flex items-center justify-center p-2 rounded-xl border border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-orange-400 shadow-sm transition-colors"
          >
            <Edit className="h-4 w-4" />
          </Link>
          <button
            onClick={() => onDelete(product.slug)}
            className="inline-flex items-center justify-center p-2 rounded-xl border border-gray-700 bg-gray-800 text-gray-400 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 shadow-sm transition-colors"
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
      )
    },
  },
]