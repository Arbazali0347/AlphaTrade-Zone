import React from "react";
import { ArrowRight, Images, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useAdmin } from "../Context/useAdmin";

const Home = () => {
  const { gallery, branches, error } = useAdmin();

  const cards = [
    {
      title: "Trade Alpha Zone Gallery",
      description: "Upload and manage the photos shown in the Event Photos Viewer.",
      count: gallery.length,
      countLabel: "images",
      icon: Images,
      to: "/dashboard/gallery",
    },
    {
      title: "Branches",
      description: "Manage the branch details displayed on the client website.",
      count: branches.length,
      countLabel: "branches",
      icon: MapPin,
      to: "/dashboard/branches",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#93C5FD]">
          Trade Alpha Zone
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Manage your public gallery and branch locations.
        </p>
      </div>

      {error && (
        <p role="alert" className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {cards.map((card) => {
          const icon = React.createElement(card.icon, { size: 20 });
          return (
            <Link
              key={card.title}
              to={card.to}
              className="group rounded-2xl border border-[#93C5FD]/15 bg-[#0B1222] p-6 transition hover:border-[#93C5FD]/50"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#93C5FD]/20 bg-[#93C5FD]/10 text-[#93C5FD]">
                  {icon}
                </span>
                <ArrowRight
                  size={18}
                  className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-[#93C5FD]"
                />
              </div>
              <p className="mt-6 text-3xl font-bold text-white">{card.count}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
                {card.countLabel}
              </p>
              <h2 className="mt-4 text-lg font-semibold text-white">{card.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
