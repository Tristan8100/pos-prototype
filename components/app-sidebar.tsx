"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import {
  StoreIcon,
  TagIcon,
  UserCogIcon,
  UsersIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  SettingsIcon,
  BoxesIcon,
  ScanBarcodeIcon,
  LayoutDashboardIcon,
  BarChart3Icon,
} from "lucide-react"

export const data = {
  user: {
    name: "Admin",
    email: "admin@store.com",
    avatar: "/avatars/admin.jpg",
  },
  teams: [
    {
      name: "VEENPOS",
      logo: <StoreIcon />,
      plan: "POS",
    },
  ],
  navMain: [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <LayoutDashboardIcon />,
      items: [
        {
          title: "Admin Dashboard",
          url: "/dashboard",
        },
      ],
    },
    {
      title: "Analytics",
      url: "/dashboard/analytics",
      icon: <BarChart3Icon />,
      items: [
        {
          title: "Sales Overview",
          url: "/dashboard/analytics/sales",
        },
        {
          title: "Revenue",
          url: "/dashboard/analytics/revenue",
        },
        {
          title: "Staff Performance",
          url: "/dashboard/analytics/staffs",
        },
      ],
    },
    {
      title: "POS",
      url: "/dashboard/pos",
      icon: <ScanBarcodeIcon />,
      items: [
        {
          title: "New Transaction",
          url: "/dashboard/pos",
        },
        {
          title: "Cash-drawer",
          url: "/dashboard/pos/cash-drawer",
        },
        {
          title: "All Transactions",
          url: "/dashboard/transactions",
        },
      ],
    },
    {
      title: "Products",
      url: "/dashboard/products",
      icon: <TagIcon />,
      items: [
        {
          title: "All Products",
          url: "/dashboard/products",
        },
        {
          title: "Categories",
          url: "/dashboard/products/categories",
        },
      ],
    },
    {
      title: "Inventory",
      url: "/dashboard/inventory",
      icon: <BoxesIcon />,
      items: [
        {
          title: "Stock Levels",
          url: "/dashboard/inventory",
        },
      ],
    },
    {
      title: "Customers",
      url: "/dashboard/customers",
      icon: <UsersIcon />,
      items: [
        {
          title: "All Customers",
          url: "/dashboard/customers",
        },
      ],
    },
    {
      title: "Staff",
      url: "/dashboard/staff",
      icon: <UserCogIcon />,
      items: [
        {
          title: "All Staff",
          url: "/dashboard/staffs",
        },
        {
          title: "Attendance",
          url: "/dashboard/staffs/attendance",
        },
        {
          title: "My Shift",
          url: "/dashboard/staffs/shift",
        }
      ],
    },
    {
      title: "Roles & Permissions",
      url: "/dashboard/roles",
      icon: <ShieldCheckIcon />,
      items: [
        {
          title: "Roles",
          url: "/dashboard/roles-permissions",
        },
      ],
    },
    {
      title: "Space Settings",
      url: "/dashboard/settings",
      icon: <SettingsIcon />,
      items: [
        {
          title: "General",
          url: "/dashboard/settings/general",
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}