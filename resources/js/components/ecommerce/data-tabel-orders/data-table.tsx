"use client"

import * as React from "react"
import { ColumnDef, VisibilityState, flexRender } from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingCart } from "lucide-react"
import { useOrdersTable } from "./data-table-features"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  initialVisibility?: VisibilityState
  showSearch?: boolean
  showPagination?: boolean
}

export function DataTable<TData, TValue>({
  columns,
  data,
  initialVisibility = {},
  showSearch = true,
  showPagination = true,
}: DataTableProps<TData, TValue>) {
  const { table, globalFilter, setGlobalFilter } = useOrdersTable({
    data,
    columns,
    initialVisibility,
  })

  return (
    <div className="space-y-4">
      {showSearch && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Input
            placeholder="Cari ID Pesanan, pembeli, atau status..."
            value={globalFilter ?? ""}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="max-w-sm bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500"
          />
          <div className="text-xs text-gray-400 font-bold">
            Menampilkan {table.getRowModel().rows.length} dari {data.length} pesanan
          </div>
        </div>
      )}

      <div className="rounded-xl border border-gray-800 overflow-hidden bg-gray-950 shadow-inner">
        <Table>
          <TableHeader className="bg-gray-900 border-b border-gray-800">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="hover:bg-transparent border-gray-800">
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="px-6 py-4">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className="divide-y divide-gray-800">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-gray-800/50 transition-colors group border-gray-800"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="px-6 py-4">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <div className="flex flex-col items-center justify-center">
                    <ShoppingCart className="h-10 w-10 text-gray-700 mb-3" />
                    <p className="font-bold text-gray-400">Tidak ada pesanan ditemukan</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {showPagination && (
        <div className="flex items-center justify-between px-2 pt-2">
          <div className="text-sm font-bold text-gray-500">
            Halaman {table.getState().pagination.pageIndex + 1} dari{" "}
            {table.getPageCount() || 1}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Sebelumnya
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="bg-gray-900 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}