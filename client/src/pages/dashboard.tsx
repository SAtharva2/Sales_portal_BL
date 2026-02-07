import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MOCK_LEADS } from "@/lib/mock-data";
import { PlusCircle, Search, Filter, Smartphone, CreditCard, Clock, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900">Lead Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage your active leads and initiate new applications.</p>
        </div>
        <Link href="/leads/new">
          <Button className="bg-[#004499] hover:bg-[#003377] shadow-md h-11 px-6 text-base">
            <PlusCircle className="mr-2 h-5 w-5" />
            Create New Lead
          </Button>
        </Link>
      </div>

      {/* KPI Cards (Optional but good for Dashboard) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-[#004499] shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Active Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">12</div>
            <p className="text-xs text-slate-500 mt-1">4 pending action</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-emerald-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Disbursed MTD</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">₹ 45.2L</div>
            <p className="text-xs text-slate-500 mt-1">+12% vs last month</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-amber-500 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Pending Consent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">3</div>
            <p className="text-xs text-slate-500 mt-1">Require customer action</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input placeholder="Search by name, mobile, or PAN..." className="pl-9 border-slate-200 bg-slate-50" />
        </div>
        <Button variant="outline" className="text-slate-600 border-slate-200">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Data Table */}
      <Card className="shadow-sm overflow-hidden border-slate-200">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-semibold text-slate-700">Lead Details</TableHead>
              <TableHead className="font-semibold text-slate-700">PAN</TableHead>
              <TableHead className="font-semibold text-slate-700">Stage</TableHead>
              <TableHead className="font-semibold text-slate-700">Status</TableHead>
              <TableHead className="font-semibold text-slate-700">Created</TableHead>
              <TableHead className="text-right font-semibold text-slate-700">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_LEADS.map((lead) => (
              <TableRow key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-900">{lead.name}</span>
                    <div className="flex items-center text-xs text-slate-500 mt-1">
                      <Smartphone className="h-3 w-3 mr-1" />
                      {lead.mobile}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-slate-600 text-sm">
                  {lead.pan}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 font-normal">
                    {lead.stage}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-slate-600">{lead.subStage}</span>
                </TableCell>
                <TableCell className="text-slate-500 text-sm">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="text-[#004499] hover:text-[#003377] hover:bg-blue-50">
                    View
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
