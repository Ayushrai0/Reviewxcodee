import { requireAuth } from "@/module/auth/utils/auth-utils";
import { getConnectedRepositories } from "@/module/settings/actions";
import { ProfileForm } from "@/components/settings/profile-form";
import { RepositoryList } from "@/components/settings/repository-list";
import { Separator } from "@/components/ui/separator";
import prisma from "@/lib/db";

export default async function SettingsPage() {
  const session = await requireAuth();
  const userId = session.user.id;

  // Fetch user profile data from DB
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    return null;
  }

  // Fetch connected repositories
  const connectedRepos = await getConnectedRepositories(userId);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-xs text-muted-foreground">
          Manage your account settings and connected repositories
        </p>
      </div>

      {/* Section 1: Profile Settings */}
      <div className="rounded-xl border border-border bg-card/80 backdrop-blur-md p-6 shadow-lg">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-foreground">Profile Settings</h2>
          <p className="text-xs text-muted-foreground">
            Update your profile information
          </p>
        </div>
        <ProfileForm
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
          }}
        />
      </div>

      <Separator className="bg-border" />

      {/* Section 2: Connected Repositories */}
      <div className="rounded-xl border border-border bg-card/80 backdrop-blur-md p-6 shadow-lg">
        <RepositoryList initialRepos={connectedRepos} userId={userId} />
      </div>
    </div>
  );
}
