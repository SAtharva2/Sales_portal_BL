import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserPlus, Users, ClipboardList, TrendingUp, ShieldCheck, UserCog } from "lucide-react";
import { MOCK_USERS, MOCK_LEADS, User, UserRole } from "@/lib/mock-data";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [newUser, setNewUser] = useState<Partial<User>>({
    role: "Sales Executive",
    status: "Active"
  });

  // Force admin access for the demo user
  const isAdmin = user?.email === "admin@nbfc.com" || user?.role === "Manager" || user?.email?.includes("admin");

  const handleCreateUser = () => {
    if (!newUser.email || !newUser.mobile || !newUser.role) return;
    
    const user: User = {
      id: `USR-00${users.length + 1}`,
      email: newUser.email!,
      mobile: newUser.mobile!,
      role: newUser.role as UserRole,
      reportingTo: newUser.reportingTo,
      status: "Active"
    };
    
    setUsers([...users, user]);
    setShowCreateUser(false);
    setNewUser({ role: "Sales Executive", status: "Active" });
  };

  const toggleUserStatus = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u));
  };

  const getReportingManagers = (role: string) => {
    if (role === "Sales Executive" || role === "Sales Lead") return users.filter(u => u.role === "Team Leader" || u.role === "Sales Manager");
    if (role === "Team Leader" || role === "Sales Lead") return users.filter(u => u.role === "Sales Manager");
    return [];
  };

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <ShieldCheck size={48} className="text-slate-300" />
        <h2 className="text-xl font-semibold text-slate-900">Access Restricted</h2>
        <p className="text-slate-500">Only administrators can access the Command Center.</p>
        <Button onClick={() => window.location.href = "/dashboard"}>Return to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-heading font-bold text-slate-900">Admin Command Center</h1>
          <p className="text-slate-500">Manage your enterprise hierarchy and monitor all system leads.</p>
        </div>
        <Button 
          data-testid="button-create-user"
          onClick={() => setShowCreateUser(true)} 
          className="bg-[#004499] hover:bg-[#003377] shadow-lg shadow-blue-900/20"
        >
          <UserPlus className="mr-2 h-4 w-4" />
          Create New User
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-600">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-50 rounded-lg"><Users className="text-blue-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Total Users</p>
                <p className="text-2xl font-bold text-slate-900">{users.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-emerald-600">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-emerald-50 rounded-lg"><ShieldCheck className="text-emerald-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Active Users</p>
                <p className="text-2xl font-bold text-slate-900">{users.filter(u => u.status === "Active").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-indigo-600">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-indigo-50 rounded-lg"><ClipboardList className="text-indigo-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Total Leads</p>
                <p className="text-2xl font-bold text-slate-900">{MOCK_LEADS.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-amber-600">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-amber-50 rounded-lg"><TrendingUp className="text-amber-600" /></div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Conversion Rate</p>
                <p className="text-2xl font-bold text-slate-900">12.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-4">
          <TabsTrigger value="users" className="data-[state=active]:bg-white">User Management</TabsTrigger>
          <TabsTrigger value="leads" className="data-[state=active]:bg-white">Lead Visibility (All)</TabsTrigger>
          <TabsTrigger value="hierarchy" className="data-[state=active]:bg-white">Hierarchy Mapping</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>System Users</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>User ID</TableHead>
                    <TableHead>Email Address</TableHead>
                    <TableHead>Mobile</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Reporting Manager</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-mono text-xs">{user.id}</TableCell>
                      <TableCell className="font-medium">{user.email}</TableCell>
                      <TableCell>{user.mobile}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-slate-50 text-slate-700">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {user.reportingTo ? users.find(u => u.id === user.reportingTo)?.email : "-"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={user.status === "Active" ? "default" : "destructive"}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => toggleUserStatus(user.id)}
                          className={user.status === "Active" ? "text-red-600" : "text-emerald-600"}
                        >
                          {user.status === "Active" ? "Deactivate" : "Activate"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leads">
          <Card>
            <CardHeader>
              <CardTitle>All Leads Across System</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead>Lead ID</TableHead>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Stage</TableHead>
                    <TableHead>Sub-Stage</TableHead>
                    <TableHead>Created Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_LEADS.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-mono text-xs">{lead.id}</TableCell>
                      <TableCell className="font-medium">{lead.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <UserCog size={14} className="text-slate-400" />
                          <span className="text-sm">{users.find(u => u.id === lead.assignedTo)?.email || "Unassigned"}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{lead.stage}</Badge>
                      </TableCell>
                      <TableCell>{lead.subStage}</TableCell>
                      <TableCell>{lead.createdAt}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hierarchy">
          <Card>
            <CardHeader>
              <CardTitle>Organization View</CardTitle>
            </CardHeader>
            <CardContent className="p-12 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
               <div className="max-w-4xl mx-auto space-y-8">
                  {/* Manager Level */}
                  <div className="flex justify-center">
                    <div className="p-4 bg-white border border-blue-200 rounded-lg shadow-sm min-w-[200px] text-center">
                      <p className="text-xs font-bold text-blue-600 uppercase">Sales Manager</p>
                      <p className="font-medium text-sm">{users.find(u => u.role === "Sales Manager")?.email}</p>
                    </div>
                  </div>

                  <div className="flex justify-center gap-16 relative">
                    <div className="absolute top-[-32px] left-1/2 w-px h-8 bg-slate-300"></div>
                    
                    {/* Team Leader / Sales Lead Level */}
                    <div className="flex flex-col items-center">
                      <div className="p-4 bg-white border border-emerald-200 rounded-lg shadow-sm min-w-[180px] text-center">
                        <p className="text-xs font-bold text-emerald-600 uppercase">Team Leader</p>
                        <p className="font-medium text-sm">{users.find(u => u.role === "Team Leader")?.email}</p>
                      </div>
                      <div className="w-px h-8 bg-slate-300"></div>
                      <div className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm min-w-[180px] text-center">
                        <p className="text-xs font-bold text-slate-500 uppercase">Sales Executive</p>
                        <p className="font-medium text-sm">{users.find(u => u.role === "Sales Executive")?.email}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="p-4 bg-white border border-amber-200 rounded-lg shadow-sm min-w-[180px] text-center">
                        <p className="text-xs font-bold text-amber-600 uppercase">Sales Lead</p>
                        <p className="font-medium text-sm">{users.find(u => u.role === "Sales Lead")?.email || "Unassigned"}</p>
                      </div>
                    </div>
                  </div>
               </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {showCreateUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg animate-in zoom-in-95">
            <CardHeader>
              <CardTitle>Create New System User</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email ID (Username)</Label>
                  <Input 
                    placeholder="name@nbfc.com" 
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Mobile Number</Label>
                  <Input 
                    placeholder="91XXXXXXXX" 
                    onChange={(e) => setNewUser({...newUser, mobile: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select onValueChange={(v) => setNewUser({...newUser, role: v as UserRole})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sales Executive">Sales Executive</SelectItem>
                      <SelectItem value="Sales Lead">Sales Lead</SelectItem>
                      <SelectItem value="Team Leader">Team Leader</SelectItem>
                      <SelectItem value="Sales Manager">Sales Manager</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Reporting Manager</Label>
                  <Select onValueChange={(v) => setNewUser({...newUser, reportingTo: v})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Manager" />
                    </SelectTrigger>
                    <SelectContent>
                      {getReportingManagers(newUser.role || "").map(m => (
                        <SelectItem key={m.id} value={m.id}>{m.email}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowCreateUser(false)}>Cancel</Button>
                <Button onClick={handleCreateUser} className="bg-[#004499]">Create User</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
