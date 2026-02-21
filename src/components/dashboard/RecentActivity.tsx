import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface RecentInvoiceSummary {
  _id: string
  to?: { name?: string }
  invoice_no?: string
  total?: number
  status?: string
}

interface RecentActivityProps {
  recentInvoices: RecentInvoiceSummary[];
}

export function RecentActivity({ recentInvoices }: RecentActivityProps) {
  return (
    <Card className="col-span-4 lg:col-span-3">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          Values for your recent 5 invoices.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {recentInvoices.length === 0 ? (
            <p className="text-sm text-gray-500">No recent activity.</p>
          ) : (
            recentInvoices.map((invoice) => (
              <div key={invoice._id} className="flex items-center">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{invoice.to?.name?.charAt(0) || "?"}</AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">{invoice.to?.name || "Unknown Client"}</p>
                  <p className="text-sm text-muted-foreground">
                    {invoice.invoice_no}
                  </p>
                </div>
                <div className="ml-auto font-medium">
                  <div className="flex flex-col items-end gap-1">
                    <span>{formatCurrency(invoice.total ?? 0)}</span>
                    <Badge variant={invoice.status === 'PAID' ? 'default' : invoice.status === 'PENDING' ? 'secondary' : 'destructive'}
                      className="text-[10px] px-1 py-0 h-5">
                      {invoice.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
