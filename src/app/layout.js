import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { siteConfig } from "@/lib/siteConfig";
import "./globals.css";
import { unstable_cache } from "next/cache";

export const dynamic = "force-dynamic";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "luật sư tư vấn",
    "văn phòng luật sư",
    "Luật Ngọc An",
    "luật sư đất đai",
    "luật sư hôn nhân gia đình",
    "luật sư thừa kế",
    "luật sư hình sự",
    "luật sư doanh nghiệp",
    "tư vấn pháp luật TP.HCM",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: siteConfig.fullName,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

const getLayoutCategories = unstable_cache(
  async () => {
    return db.category.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
      },
      orderBy: { name: "asc" },
    });
  },
  ["layout-categories"],
  { revalidate: 3600, tags: ["categories-list"] }
);

export default async function RootLayout({ children }) {
  let categories = [];
  try {
    categories = await getLayoutCategories();
  } catch (error) {
    console.error("Failed to fetch categories for layout:", error);
  }

  return (
    <html lang="vi">
      <body>
        <Navbar categories={categories} />
        <main style={{ minHeight: "60vh" }}>{children}</main>
        <Footer categories={categories} />
        <FloatingContact />
      </body>
    </html>
  );
}
