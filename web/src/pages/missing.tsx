import { useApp } from "../app-state";
import { AppLink } from "../components/link";
import { TopBar } from "../components/top-bar";

export function Missing() {
  const app = useApp();
  return (
    <>
      <TopBar brand={app.catalog.title} sub="" />
      <main class="wrap mx-auto w-full max-w-3xl px-4 py-8 md:px-6">
        <h1 class="sr-only">Không tìm thấy mục này</h1>
        <p class="alert alert-warning justify-center py-6 text-center">
          Không tìm thấy mục này. <AppLink class="link link-primary font-semibold" href="/">Về kệ sách</AppLink>.
        </p>
      </main>
    </>
  );
}
