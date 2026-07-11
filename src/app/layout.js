import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import { unstable_cache } from "next/cache";

export const metadata = {
  title: "Luật Ngọc An | Điểm Tựa Pháp Lý Vững Chắc",
  description: "Văn phòng Luật Ngọc An chuyên cung cấp các dịch vụ luật sư tư vấn đất đai, hôn nhân gia đình, thừa kế, dân sự, hình sự và doanh nghiệp tại TP. Hồ Chí Minh.",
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
  ['layout-categories'],
  { revalidate: 3600, tags: ['categories-list'] }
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
      </body>
    </html>
  );
}
