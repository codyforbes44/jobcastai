import { useState } from "react";
import { useAdminUsers } from "@/hooks/useAdminData";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { AlertCircle, Loader2, RefreshCw, Search, ShieldCheck, ShieldOff, Users } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useQueryClient } from "@tanstack/react-query";

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [toggling, setToggling] = useState<string | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ userId: string; name: string; isAdmin: boolean } | null>(null);
  const { toast } = useToast();
  const { user: currentUser } = useAuth();
  const queryClient = useQueryClient();

  const { data: users = [], isLoading, isError, refetch } = useAdminUsers({ search: debouncedSearch });

  const toggleAdmin = async (userId: string, currentlyAdmin: boolean) => {
    setConfirmDialog(null);
    setToggling(userId);
    if (currentlyAdmin) {
      await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", "admin");
    } else {
      await supabase.from("user_roles").insert({ user_id: userId, role: "admin" as any });
    }
    queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    setToggling(null);
    toast({ title: currentlyAdmin ? "Admin role removed" : "Admin role granted" });
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <AlertCircle className="w-10 h-10 text-destructive" />
        <p className="text-muted-foreground">Failed to load users.</p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          <RefreshCw className="w-4 h-4 mr-1" /> Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold">User Management</h2>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => refetch()} disabled={isLoading}>
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by name or company…" className="pl-8" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded" />
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
          <p>{debouncedSearch ? "No users match your search." : "No users registered yet."}</p>
        </div>
      ) : (
        <>
          {/* Mobile card view */}
          <div className="sm:hidden space-y-3">
            {users.map((u: any) => (
              <div key={u.id} className="glass-card p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{u.full_name || "—"}</span>
                  <Badge variant={u.isAdmin ? "default" : "secondary"}>
                    {u.isAdmin ? "Admin" : "User"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{u.company || "No company"}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{format(new Date(u.created_at), "MMM d, yyyy")}</span>
                  {u.id !== currentUser?.id && (
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={toggling === u.id}
                      onClick={() => setConfirmDialog({ userId: u.id, name: u.full_name || "this user", isAdmin: u.isAdmin })}
                    >
                      {toggling === u.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : u.isAdmin ? (
                        <><ShieldOff className="w-4 h-4 mr-1" /> Revoke</>
                      ) : (
                        <><ShieldCheck className="w-4 h-4 mr-1" /> Make Admin</>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden sm:block rounded-lg border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u: any) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.full_name || "—"}</TableCell>
                    <TableCell>{u.company || "—"}</TableCell>
                    <TableCell className="whitespace-nowrap">{format(new Date(u.created_at), "MMM d, yyyy")}</TableCell>
                    <TableCell>
                      <Badge variant={u.isAdmin ? "default" : "secondary"}>
                        {u.isAdmin ? "Admin" : "User"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {u.id !== currentUser?.id && (
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={toggling === u.id}
                          onClick={() => setConfirmDialog({ userId: u.id, name: u.full_name || "this user", isAdmin: u.isAdmin })}
                        >
                          {toggling === u.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : u.isAdmin ? (
                            <><ShieldOff className="w-4 h-4 mr-1" /> Revoke</>
                          ) : (
                            <><ShieldCheck className="w-4 h-4 mr-1" /> Make Admin</>
                          )}
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {/* Confirmation dialog */}
      <Dialog open={!!confirmDialog} onOpenChange={() => setConfirmDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {confirmDialog?.isAdmin ? "Revoke Admin Access" : "Grant Admin Access"}
            </DialogTitle>
            <DialogDescription>
              {confirmDialog?.isAdmin
                ? `Are you sure you want to remove admin privileges from ${confirmDialog.name}?`
                : `Are you sure you want to grant admin privileges to ${confirmDialog?.name}?`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDialog(null)}>Cancel</Button>
            <Button
              variant={confirmDialog?.isAdmin ? "destructive" : "default"}
              onClick={() => confirmDialog && toggleAdmin(confirmDialog.userId, confirmDialog.isAdmin)}
            >
              {confirmDialog?.isAdmin ? "Revoke Admin" : "Grant Admin"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminUsers;
