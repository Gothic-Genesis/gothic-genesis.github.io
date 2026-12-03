# gothic-genesis.github.io

Projekt Gothic Genesis korzysta z React, Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui (preset `bKGijbbU`) i next-intl.

## Praca lokalna

Użyj wersji Node.js wskazanej w `.nvmrc` i wersji pnpm z pola
`packageManager` w `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Otwórz [http://localhost:3000](http://localhost:3000). Strona główna kieruje na
`/pl/`. Angielska wersja jest pod `/en/`. Tłumaczenia są w katalogu
`messages/`, a obsługiwane języki w `i18n/routing.ts`.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm dlx serve out
```

`pnpm build` generuje statyczną stronę w katalogu `out/`.

## GitHub Pages

W ustawieniach repozytorium wybierz **Settings → Pages → Build and deployment → Source → GitHub Actions**. Workflow [pages.yml](.github/workflows/pages.yml) buduje i publikuje `out/` po każdym pushu do `main`. Można go też uruchomić ręcznie w zakładce **Actions**. [Dokumentacja GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow)

Docelowy adres to [gothic-genesis.github.io](https://gothic-genesis.github.io/).
