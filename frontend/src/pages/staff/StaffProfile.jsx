import { useOutletContext } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Briefcase,
  MapPin,
  Building2,
} from "lucide-react";

export default function StaffProfile() {
  const { pendingCount, distributedCount } = useOutletContext();

  // Demo profile details
  const staff = {
    name: "Traffic Staff",
    username: "staff",
    email: "staff@intellitraffic.ai",
    phone: "+91 98765 43210",
    role: "Traffic Staff",
    department: "Traffic Management",
    location: "Kochi, Kerala",
  };

  const profileItems = [
    { label: "Full Name", value: staff.name, icon: User },
    { label: "Username", value: staff.username, icon: User },
    { label: "Email Address", value: staff.email, icon: Mail },
    { label: "Phone Number", value: staff.phone, icon: Phone },
    { label: "Department", value: staff.department, icon: Building2 },
    { label: "Location", value: staff.location, icon: MapPin },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#061A40]">
          My Profile
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          View your traffic staff account information.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            <User size={43} />
          </div>

          <h3 className="mt-4 text-xl font-bold text-[#061A40]">
            {staff.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {staff.role}
          </p>

          <div className="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
            <ShieldCheck size={15} />
            Active Account
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5 text-left">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-slate-500">
                Pending Updates
              </span>
              <span className="font-bold text-[#061A40]">
                {pendingCount}
              </span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-slate-500">
                Distributed Updates
              </span>
              <span className="font-bold text-green-600">
                {distributedCount}
              </span>
            </div>
          </div>
        </div>

        {/* Account Information */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-700">
              <Briefcase size={20} />
            </div>

            <div>
              <h3 className="font-bold text-[#061A40]">
                Account Information
              </h3>
              <p className="text-xs text-slate-500">
                Your registered account details
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {profileItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="mb-2 flex items-center gap-2 text-slate-400">
                    <Icon size={16} />
                    <span className="text-xs font-medium">
                      {item.label}
                    </span>
                  </div>

                  <p className="break-words text-sm font-semibold text-[#061A40]">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={20}
                className="mt-0.5 shrink-0 text-blue-700"
              />

              <div>
                <h4 className="text-sm font-semibold text-blue-900">
                  Account Security
                </h4>
                <p className="mt-1 text-xs leading-5 text-blue-800">
                  Your account is managed by the Traffic Administration.
                  Contact your administrator if your account information
                  needs to be updated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}