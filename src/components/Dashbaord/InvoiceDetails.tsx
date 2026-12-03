import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table'
import { Separator } from '@/components/ui/separator'
import { ChevronDown, Clock3, Send, MoreHorizontal } from 'lucide-react'

interface InvoiceItem {
  id: number
  description: string
  receiptNo: string
  invoiceNo: string
  semester: string
  amount: string
  finalAmount: string
}

interface Payment {
  id: number
  title: string
  date: string
  amount: string
}

const invoiceItems: InvoiceItem[] = [
  {
    id: 1,
    description: '1st Semester (300LVL)',
    receiptNo: '15072396311',
    invoiceNo: '7347003224',
    semester: 'First',
    amount: '$3,000',
    finalAmount: '$3,000',
  },
  {
    id: 2,
    description: '2nd Semester (300LVL)',
    receiptNo: '15072396311',
    invoiceNo: '0472078742',
    semester: 'Second',
    amount: '$3,000',
    finalAmount: '$3,000',
  },
]

const payments: Payment[] = [
  {
    id: 1,
    title: 'Deposit No. 2025-05-0001',
    date: 'June 4, 2025',
    amount: '$6000',
  },
  {
    id: 2,
    title: 'Partial Payment',
    date: 'Jan 15, 2025',
    amount: '$3000',
  },
  {
    id: 3,
    title: 'Partial Payment',
    date: 'May 30, 2025',
    amount: '$3000',
  },
]

export function InvoiceDetails() {
  return (
    <div className="min-h-screen w-full bg-[#f7f7f9] p-4 md:p-6">
      <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="mb-2 text-lg font-semibold text-gray-800">Invoice Details</p>

          <h1 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">
            Invoice Second Semester (300 Level)
          </h1>

          <p className="mt-2 text-sm text-gray-500 md:text-base">Paid on May 30, 2025</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            className="h-11 gap-3 rounded-lg border-gray-200 bg-white px-5 text-gray-700"
          >
            More Options
            <ChevronDown size={16} />
          </Button>

          <Button
            variant="outline"
            className="h-11 rounded-lg border-[#176b60] bg-transparent px-5 font-medium text-[#176b60] hover:bg-[#176b60]/5"
          >
            Record a Payment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(300px,0.95fr)]">
        <div className="min-w-0">
          <Card className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row">
                  <Avatar className="h-20 w-20 shrink-0 rounded-xl">
                    <AvatarImage src="" alt="Jocelyn Ann" />

                    <AvatarFallback className="rounded-xl bg-[#e8efed] text-lg font-semibold text-[#176b60]">
                      JA
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 space-y-1">
                    <h2 className="text-sm font-semibold text-gray-900">Jocelyn Ann</h2>

                    <p className="text-xs text-gray-500">
                      <span className="font-medium text-gray-700">Department:</span> Computer
                      Science
                    </p>

                    <p className="text-xs text-gray-500">
                      <span className="font-medium text-gray-700">Faculty:</span> Science
                    </p>

                    <p className="break-all text-xs text-gray-500">
                      81184121 | jocelynann@gmail.com
                    </p>

                    <p className="text-xs text-gray-500">
                      <span className="font-medium text-gray-700">Invoice Number:</span> 362 521 879
                      00034
                    </p>

                    <p className="text-xs text-gray-500">
                      <span className="font-medium text-gray-700">Receipt Number:</span> 842-484021
                    </p>
                  </div>
                </div>

                <div className="flex flex-row items-start justify-between gap-4 xl:min-w-[150px] xl:flex-col xl:items-end">
                  <Badge
                    variant="secondary"
                    className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700"
                  >
                    #2025-30-0001
                  </Badge>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">Total Amount</p>

                    <h2 className="mt-1 text-2xl font-bold text-gray-900">$6,000.00</h2>
                  </div>
                </div>
              </div>

              <Card className="mt-7 rounded-xl border border-gray-200 shadow-none">
                <CardContent className="p-4 md:p-5">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[195px_1fr]">
                    <div className="flex flex-col justify-center gap-6 rounded-lg bg-[#f8f8f9] p-5">
                      <div>
                        <p className="text-xs text-gray-500">Bill Date</p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">30/05/2025</p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">Payment Deadline</p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">05/18/2020</p>
                      </div>
                    </div>

                    <div className="min-w-0 space-y-3">
                      <div>
                        <p className="text-xs text-gray-500">Billing Details</p>

                        <h3 className="mt-2 text-sm font-semibold text-gray-800">Jocelyn Ann</h3>

                        <p className="mt-1 break-all text-xs text-gray-500">
                          8723602302 | jocelynann@gmail.com
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          <span className="font-medium text-gray-700">Receipt Number:</span>{' '}
                          79626920602602
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          <span className="font-medium text-gray-700">Invoice Number:</span>{' '}
                          878237072
                        </p>
                      </div>

                      {/* Note */}

                      <div className="pt-2">
                        <p className="mb-2 text-xs text-gray-500">Note</p>

                        <p className="text-xs leading-[1.6] text-gray-700">
                          Thank you for your payment. We've successfully received your school fees.
                          Invoice #[123456] is confirmed. For questions or assistance, please
                          contact the school office. We appreciate your continued support.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 w-full overflow-x-auto">
                    <Table className="min-w-[650px]">
                      <TableHeader>
                        <TableRow className="border-none bg-[#f8f8f9] hover:bg-[#f8f8f9]">
                          <TableHead className="h-12 text-[10px] font-medium uppercase text-gray-500">
                            No.
                          </TableHead>

                          <TableHead className="text-[10px] font-medium uppercase text-gray-500">
                            Description
                          </TableHead>

                          <TableHead className="text-[10px] font-medium uppercase text-gray-500">
                            Receipt No
                          </TableHead>

                          <TableHead className="text-[10px] font-medium uppercase text-gray-500">
                            Invoice No
                          </TableHead>

                          <TableHead className="text-[10px] font-medium uppercase text-gray-500">
                            Semester
                          </TableHead>

                          <TableHead className="text-right text-[10px] font-medium uppercase text-gray-500">
                            Amount
                          </TableHead>

                          <TableHead className="text-right text-[10px] font-medium uppercase text-gray-500">
                            Final Amount
                          </TableHead>
                        </TableRow>
                      </TableHeader>

                      <TableBody>
                        {invoiceItems.map((item) => (
                          <TableRow key={item.id} className="border-gray-100">
                            <TableCell className="text-xs text-gray-700">{item.id}</TableCell>

                            <TableCell className="max-w-[130px] whitespace-normal text-xs text-gray-700">
                              {item.description}
                            </TableCell>

                            <TableCell className="text-xs text-gray-700">
                              {item.receiptNo}
                            </TableCell>

                            <TableCell className="text-xs text-gray-700">
                              {item.invoiceNo}
                            </TableCell>

                            <TableCell className="text-xs text-gray-700">{item.semester}</TableCell>

                            <TableCell className="text-right text-xs text-gray-700">
                              {item.amount}
                            </TableCell>

                            <TableCell className="text-right text-xs font-medium text-gray-800">
                              {item.finalAmount}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="ml-auto mt-5 w-full space-y-3 border-t border-gray-100 pt-4 sm:w-1/2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Total HT</span>
                      <span>$3,000</span>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-xs font-semibold text-gray-800">
                      <span>Total Price</span>
                      <span>$3,000.00</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-6">
          <Card className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <CardContent className="p-0">
              {/* Late Status */}

              <div className="flex items-center justify-center gap-2 border-b border-orange-200 bg-[#fff7ed] px-4 py-3 text-sm font-medium text-[#d99143]">
                <Clock3 size={16} />
                Late
              </div>

              {/* Send Invoice */}

              <div className="p-5 text-center">
                <h3 className="mb-4 text-base font-semibold text-gray-800">
                  Invoice not yet sent!
                </h3>

                <Button className="h-11 w-full gap-3 rounded-lg bg-[#087568] text-sm font-medium text-white hover:bg-[#06665c]">
                  <Send size={17} />
                  Send Invoice
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl border border-gray-200 shadow-sm">
            <CardContent className="p-5">
              <h3 className="mb-6 text-base font-semibold text-gray-800">Summary</h3>

              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-gray-700">Total</span>

                <span className="text-sm font-semibold text-gray-800">$3,030 Incl. VAT</span>
              </div>

              <Separator className="mb-6" />
              <div className="relative space-y-6">
                <div className="absolute bottom-8 left-[5px] top-2 w-px bg-gray-200" />

                {payments.map((payment) => (
                  <div key={payment.id} className="relative pl-6">
                    <span className="absolute left-0 top-1 h-3 w-3 rounded-full border-2 border-white bg-[#087568] ring-1 ring-[#087568]/10" />

                    <h4 className="text-sm font-semibold text-gray-800">{payment.title}</h4>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-400">Date</span>

                      <span className="text-sm text-gray-700">{payment.date}</span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-sm text-gray-400">Amount</span>

                      <span className="text-sm text-gray-700">{payment.amount}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-6" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-gray-800">Remaining Amount</span>

                <Badge
                  variant="secondary"
                  className="rounded-md bg-[#fff1f2] px-3 py-1.5 text-xs font-semibold text-[#a64b57]"
                >
                  $100 Incl. VAT
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default InvoiceDetails
