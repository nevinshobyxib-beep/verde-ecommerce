
import { redirect } from "next/navigation";

import Navbar from "@/components/Navbar";

import AccountOrders from "@/components/AccountOrders";

import AccountWishlist from "@/components/AccountWishlist";

import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const AccountPage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#B7B89A] text-[#183C2B]">
      <Navbar />

      <section className="px-4 pb-24 pt-32 sm:px-6 sm:pb-32 sm:pt-40">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#183C2B]/50">
              Your Account
            </p>

            <h1 className="mt-5 text-5xl font-medium tracking-[-0.05em] sm:text-7xl">
              Welcome back,
              <br />
              {user.name}.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#183C2B]/60">
              Manage your VERDE account, orders, and saved
              objects from one place.
            </p>
          </div>

          {/* Account Card */}
          <div className="mt-12 rounded-[2rem] bg-[#F3F0DF]/40 p-6 sm:p-8">

            <div className="border-b border-[#183C2B]/10 pb-6">
              <p className="text-xs uppercase tracking-[0.25em] text-[#183C2B]/45">
                Profile
              </p>

              <h2 className="mt-3 text-2xl font-medium">
                Account details
              </h2>
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">

              {/* Name */}
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                  Name
                </p>

                <p className="mt-2 text-base">
                  {user.name}
                </p>
              </div>

              {/* Email */}
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                  Email
                </p>

                <p className="mt-2 break-all text-base">
                  {user.email}
                </p>
              </div>

              {/* Member Since */}
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                  Member since
                </p>

                <p className="mt-2 text-base">
                  {new Date(
                    user.createdAt
                  ).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </p>
              </div>

              {/* Account ID */}
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#183C2B]/40">
                  Account ID
                </p>

                <p className="mt-2 text-base">
                  #{user.id}
                </p>
              </div>

            </div>
          </div>

          {/* Sign Out */}
          <form
            action="/api/auth/logout"
            method="POST"
            className="mt-6"
          >
            <button
              type="submit"
              className="rounded-full border border-[#183C2B]/15 bg-[#F3F0DF]/30 px-6 py-3 text-sm text-[#183C2B] transition duration-300 hover:bg-[#F3F0DF]/60"
            >
              Sign out
            </button>
          </form>

          {/* Orders */}
          <div className="mt-8">
            <AccountOrders />
          </div>

          {/* Wishlist */}
          <div className="mt-8">
            <AccountWishlist />
          </div>

        </div>
      </section>
    </main>
  );
};

export default AccountPage;
