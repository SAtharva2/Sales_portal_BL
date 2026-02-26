import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_LEADS } from "@/lib/mock-data";
import { PlusCircle, Search, Filter, Smartphone, ChevronRight, Link as LinkIcon, Mail, Copy, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DashboardPage() {
  const { toast } = useToast();
  const [baseUrl, setBaseUrl] = useState("test.com");
  const [utmMedium, setUtmMedium] = useState("google");
  const [dsaCode, setDsaCode] = useState("123");
  const [refNo, setRefNo] = useState("abc");
  const [extraParams, setExtraParams] = useState<{ key: string; value: string }[]>([]);
  const [generatedLink, setGeneratedLink] = useState("");

  const addParam = () => setExtraParams([...extraParams, { key: "", value: "" }]);
  const removeParam = (index: number) => setExtraParams(extraParams.filter((_, i) => i !== index));
  const updateParam = (index: number, field: 'key' | 'value', val: string) => {
    const updated = [...extraParams];
    updated[index][field] = val;
    setExtraParams(updated);
  };

  const generateUtm = () => {
    let url = baseUrl;
    const params = new URLSearchParams();
    if (utmMedium) params.append("utm_medium", utmMedium);
    if (dsaCode) params.append("dsa_code", dsaCode);
    if (refNo) params.append("reference_no", refNo);
    extraParams.forEach(p => {
      if (p.key && p.value) params.append(p.key, p.value);
    });

    const queryString = params.toString();
    setGeneratedLink(queryString ? `${url}?${queryString}` : url);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    toast({
      title: "Copied!",
      description: "UTM link copied to clipboard.",
    });
  };

  const sendEmail = () => {
    toast({
      title: "Email Triggered Successfully",
      description: "The UTM link has been queued for delivery.",
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <Tabs defaultValue="leads" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 mb-8 bg-slate-100 p-1">
          <TabsTrigger value="leads" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Create New Lead</TabsTrigger>
          <TabsTrigger value="utm" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Create UTM Link</TabsTrigger>
        </TabsList>

        <TabsContent value="leads" className="space-y-8 mt-0">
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
                    <TableCell className="font-mono text-slate-600 text-sm">{lead.pan}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 font-normal">
                        {lead.stage}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-600">{lead.subStage}</span>
                    </TableCell>
                    <TableCell className="text-slate-500 text-sm">{new Date(lead.createdAt).toLocaleDateString()}</TableCell>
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
        </TabsContent>

        <TabsContent value="utm" className="mt-0">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="mb-8">
              <h1 className="text-3xl font-heading font-bold text-slate-900">UTM Link Creation</h1>
              <p className="text-slate-500 mt-1">Generate trackable marketing links for lead acquisition.</p>
            </div>

            <Card className="shadow-md border-slate-200">
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-2">
                  <Label>Base URL</Label>
                  <Input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="test.com" className="bg-slate-50 border-slate-200" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>utm_medium</Label>
                    <Input value={utmMedium} onChange={(e) => setUtmMedium(e.target.value)} placeholder="google" className="bg-slate-50 border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <Label>dsa_code</Label>
                    <Input value={dsaCode} onChange={(e) => setDsaCode(e.target.value)} placeholder="123" className="bg-slate-50 border-slate-200" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>reference_no</Label>
                  <Input value={refNo} onChange={(e) => setRefNo(e.target.value)} placeholder="abc" className="bg-slate-50 border-slate-200" />
                </div>

                {extraParams.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <Label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Extra Parameters</Label>
                    {extraParams.map((param, index) => (
                      <div key={index} className="flex gap-2 items-center animate-in slide-in-from-left-2 duration-200">
                        <Input 
                          placeholder="Key" 
                          value={param.key} 
                          onChange={(e) => updateParam(index, 'key', e.target.value)} 
                          className="flex-1 bg-slate-50 border-slate-200 h-9"
                        />
                        <Input 
                          placeholder="Value" 
                          value={param.value} 
                          onChange={(e) => updateParam(index, 'value', e.target.value)} 
                          className="flex-1 bg-slate-50 border-slate-200 h-9"
                        />
                        <Button variant="ghost" size="icon" onClick={() => removeParam(index)} className="text-red-400 hover:text-red-600 hover:bg-red-50">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex pt-2">
                  <Button variant="outline" size="sm" onClick={addParam} className="text-[#004499] border-[#004499]/20 hover:bg-blue-50">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Field
                  </Button>
                </div>

                <Button onClick={generateUtm} className="w-full bg-[#004499] hover:bg-[#003377] h-11 mt-6 shadow-md">
                  Generate UTM Link
                </Button>
              </CardContent>
            </Card>

            {generatedLink && (
              <Card className="bg-emerald-50 border-emerald-100 animate-in zoom-in-95 duration-300">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Generated Link
                    </span>
                  </div>
                  <div className="p-4 bg-white rounded-md border border-emerald-200 break-all font-mono text-sm text-slate-700 shadow-inner">
                    {generatedLink}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button onClick={copyToClipboard} variant="outline" className="flex-1 border-emerald-200 text-emerald-700 hover:bg-emerald-100/50">
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Link
                    </Button>
                    <Button onClick={sendEmail} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
                      <Mail className="mr-2 h-4 w-4" />
                      Send to Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
