import SearchX from "lucide-solid/icons/search-x";
import { useApp } from "../app-state";
import { AppLink } from "../components/link";
import { TopBar } from "../components/top-bar";

export function Missing() {
  const app = useApp();
  return (
    <>
      <TopBar brand={app.catalog.title} sub="" />
      <main class="wrap hero min-h-[60dvh] px-4">
        <div class="hero-content flex-col gap-4 text-center">
          <SearchX class="size-12 text-base-content/70" aria-hidden="true" />
          <h1 class="font-serif text-2xl font-semibold">Không tìm thấy mục này</h1>
          <p class="text-base-content/70">Đường dẫn không khớp bài nào trong thư viện.</p>
          <AppLink class="btn btn-primary min-h-11" href="/">
            Về kệ sách
          </AppLink>
        </div>
      </main>
    </>
  );
}
