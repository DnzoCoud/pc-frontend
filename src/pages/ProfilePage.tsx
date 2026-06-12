import { AppDialog } from "@/components/AppDialog";
import { UpdateProfileForm } from "@/components/profile/UpdateProfileForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProfile } from "@/hooks/useProfile";
import { useState } from "react";

export default function ProfilePage() {
  const { profile, isLoading, error, setProfile } = useProfile();
  const [open, setOpen] = useState(false);

  if (isLoading) {
    return <p>Loading profile...</p>;
  }

  if (error) {
    return (
      <p className="text-destructive">
        {error}
      </p>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <Button
            variant="outline"
            onClick={() => setOpen(true)}
          >
            Edit
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">
              Name
            </p>
            <p>{profile.name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Email
            </p>
            <p>{profile.email}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Phone Number
            </p>
            <p>{profile.phoneNumber}</p>
          </div>
        </CardContent>
      </Card>
      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title="Update Profile"
      >
        <UpdateProfileForm
          profile={profile}
          onSuccess={(updatedProfile) => {
            setProfile(updatedProfile);
            setOpen(false);
          }}
        />
      </AppDialog>
    </>
  );
}
