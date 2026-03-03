// src/app/(app)/settings/page.tsx
"use client";
import { currentUser, universities } from "@/lib/mock-data";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { useParams } from "next/navigation";

const SettingsPage = () => {
  return (
    <div className="space-y-8 pb-20 lg:pb-0 max-w-2xl">
      <h1 className="text-2xl font-display font-extrabold">Settings</h1>

      {/* Profile */}
      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display font-bold">Profile</h2>
        <div className="flex items-center gap-4 mb-4">
          <UserAvatar initials={currentUser.avatar} size="lg" />
          <button className="rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">Change Avatar</button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Full Name</label>
            <input defaultValue={currentUser.name} className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">University</label>
            <select defaultValue="1" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
              {universities.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Department</label>
            <input defaultValue={currentUser.department} className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Level</label>
            <select defaultValue={currentUser.level} className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
              {["100", "200", "300", "400", "500"].map((l) => <option key={l} value={l}>{l} Level</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* Account */}
      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display font-bold">Account</h2>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Email</label>
          <input defaultValue={currentUser.email} readOnly className="w-full rounded-xl border border-input bg-muted px-4 py-2.5 text-sm outline-none cursor-not-allowed" />
        </div>
        <h3 className="font-semibold text-sm pt-2">Change Password</h3>
        <div className="grid sm:grid-cols-3 gap-3">
          <input placeholder="Current password" type="password" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
          <input placeholder="New password" type="password" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
          <input placeholder="Confirm new" type="password" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h2 className="font-display font-bold">Notifications</h2>
        {[
          "Email me when my question gets answered",
          "Weekly digest of new resources in my courses",
        ].map((label) => (
          <label key={label} className="flex items-center justify-between cursor-pointer">
            <span className="text-sm">{label}</span>
            <div className="relative">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-10 h-6 rounded-full bg-muted peer-checked:bg-primary transition-colors" />
              <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-card shadow-sm transition-transform peer-checked:translate-x-4" />
            </div>
          </label>
        ))}
      </section>

      {/* Danger */}
      <section className="rounded-xl border-2 border-destructive/30 bg-card p-6">
        <h2 className="font-display font-bold text-destructive mb-2">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-4">Once you delete your account, there is no going back.</p>
        <button className="rounded-xl bg-destructive px-4 py-2 text-sm font-semibold text-destructive-foreground hover:bg-destructive/90 transition-colors">
          Delete Account
        </button>
      </section>
    </div>
  );
};

export default SettingsPage;
