"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Users, FileText, Settings } from "lucide-react";
import Link from "next/link";

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2">
        <Link href="/dashboard/invoices/create">
          <Button className="w-full justify-start" size="lg">
            <Plus className="mr-2 h-4 w-4" /> Create New Invoice
          </Button>
        </Link>
        <Link href="/dashboard/invoices">
          <Button variant="outline" className="w-full justify-start" size="lg">
            <FileText className="mr-2 h-4 w-4" /> View All Invoices
          </Button>
        </Link>
        <Link href="/dashboard">
          <Button variant="outline" className="w-full justify-start" size="lg">
            <Users className="mr-2 h-4 w-4" /> Add Client
          </Button>
        </Link>
        <Link href="/dashboard/settings">
          <Button variant="ghost" className="w-full justify-start" size="lg">
            <Settings className="mr-2 h-4 w-4" /> Settings
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
