import SearchX from "lucide-solid/icons/search-x";
import { useApp } from "../app-state";
import { AppLink } from "../components/link";
import { TopBar } from "../components/top-bar";

export function Missing() {
  const app = useApp();
  return (
    <>
      <TopBar brand={app.catalog.title} sub="" />
      <main class="mx-auto flex w-full max-w-2xl flex-col p-4 md:p-8">
        <div class="card card--default min-h-48 items-center justify-center text-center">
          <span class="text-muted">
            <SearchX class="size-8" aria-hidden="true" />
          </span>
          <div class="card__header items-center">
            <h1 class="card__title text-xl">Không tìm thấy mục này</h1>
            <p class="card__description">Đường dẫn không khớp bài nào trong thư viện.</p>
          </div>
          <AppLink class="button button--primary" href="/">
            Về kệ sách
          </AppLink>
        </div>
      </main>
    </>
  );
}
