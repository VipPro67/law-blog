import {
  Lora,
  Playfair_Display,
  Merriweather,
  Be_Vietnam_Pro,
  Inter,
  Roboto,
} from "next/font/google";
import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { buildThemeCssVars } from "@/lib/siteConfig";
import { getSiteConfig } from "@/lib/getSiteConfig";
import "./globals.css";
import { unstable_cache } from "next/cache";

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-merriweather",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const siteConfig = await getSiteConfig();
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} | ${siteConfig.tagline}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [
      "luật sư tư vấn",
      "văn phòng luật sư",
      siteConfig.name,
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
}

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
  let siteConfig;

  try {
    [categories, siteConfig] = await Promise.all([
      getLayoutCategories(),
      getSiteConfig(),
    ]);
  } catch (error) {
    console.error("Failed to fetch layout data:", error);
    siteConfig = await getSiteConfig();
  }

  const fontClasses = [
    beVietnamPro.variable,
    lora.variable,
    playfair.variable,
    merriweather.variable,
    inter.variable,
    roboto.variable,
  ].join(" ");

  const themeVars = buildThemeCssVars(siteConfig);
  const pageBgImage = siteConfig.theme?.pageBgImage;
  const pageBgOverlay = Number(siteConfig.theme?.pageBgOverlay ?? 0.94);
  const bodyStyle = pageBgImage
    ? {
        backgroundImage: `linear-gradient(rgba(248, 250, 252, ${pageBgOverlay}), rgba(248, 250, 252, ${pageBgOverlay})), url("${pageBgImage}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }
    : undefined;

  return (
    <html lang="vi" className={fontClasses} style={themeVars}>
      <body style={bodyStyle}>
        <Navbar categories={categories} siteConfig={siteConfig} />
        <main style={{ minHeight: "60vh" }}>{children}</main>
        <Footer categories={categories} siteConfig={siteConfig} />
        <FloatingContact siteConfig={siteConfig} />
      </body>
    </html>
  );
}
