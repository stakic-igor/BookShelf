# Naming Guide

Proposed renames for the Bookshelf project. None of these changes have been made yet.

## Conventions

| Item | Convention | Example |
|---|---|---|
| Project name (UI and `<title>`) | One word | `Bookshelf` |
| `package.json` name | Lowercase | `bookshelf` |
| Folders | lowercase | `components/layout/` |
| Vue components | PascalCase, at least two words | `BookCard.vue` |
| Reusable UI components | `Base` prefix | `BasePagination.vue` |
| Icons | `Icon` prefix plus what the icon shows | `IconChevronLeft.vue` |
| Views | `*View` suffix | `HomeView.vue` |
| Composables | `use*` prefix | `useBookSearch.ts` |
| Service functions | Verb first | `searchBooks()` |
| Types | PascalCase; API types start with the API name | `OpenLibrarySubjectWork` |
| Assets | kebab-case | `open-book-logo.png` |
| Tests | `<name>.spec.ts` next to the code, in `__tests__/` | `composables/__tests__/useBookSearch.spec.ts` |

## Project name

The name is spelled three ways right now. Make them match:

| Location | Current | Suggested |
|---|---|---|
| `index.html` `<title>` | `Book Shelf` | `Bookshelf` |
| `package.json` | `bookshelf` | `bookshelf` (keep) |

## Components

Group components by what they're about instead of giving each one its own folder.

| Current | Suggested | Reason |
|---|---|---|
| `components/App/Header/AppHeader.vue` | `components/layout/AppHeader.vue` | Flatter structure |
| `components/App/Footer/AppFooter.vue` | `components/layout/AppFooter.vue` | Flatter structure |
| `components/App/Navigation/AppNavigation.vue` | `components/layout/AppNavigation.vue` | Flatter structure |
| `components/App/Pagination/AppPagination.vue` | `components/ui/BasePagination.vue` | Reusable control, not part of the layout |
| `components/Card/BookCard.vue` | `components/book/BookCard.vue` | Grouped with other book components |
| `components/Card/BookCardSkeleton.vue` | `components/book/BookCardSkeleton.vue` | Grouped with other book components |
| `components/FeaturedBooks/FeaturedBooks.vue` | `components/home/FeaturedBooks.vue` | Only used on the home page |
| `components/Hero/HeroSection.vue` | `components/home/HomeHero.vue` | Only used on the home page |
| `components/Search/SearchNoResult.vue` | `components/search/SearchEmptyState.vue` | Common name for an "empty results" state |
| `components/Icons/IconLeft.vue` | `components/icons/IconChevronLeft.vue` | Says what the icon shows |
| `components/Icons/IconRight.vue` | `components/icons/IconChevronRight.vue` | Says what the icon shows |
| `components/Icons/IconSearch.vue` | `components/icons/IconSearch.vue` | Folder name only |
| `components/Icons/IconSearchCross.vue` | `components/icons/IconClear.vue` | Says what the icon does |

## Types

Keep the app's own types separate from the raw Open Library response types.

| Current | Suggested | Reason |
|---|---|---|
| `types/BookSearchResult.ts` | `types/Book.ts` (`Book`) | It has become the app's general book model |
| `types/BookServiceResponse.ts` | `types/BookSearchPage.ts` (`BookSearchPage`) | Describes the data, not the service |
| `types/OpenLibrarySearchResponse.ts` | keep | Already clear |
| `types/FeaturedBookResponse.ts` | `types/OpenLibrarySubjectResponse.ts` | It's the response from the Open Library subjects API |
| `types/FeaturedBook.ts` | `types/OpenLibrarySubjectWork.ts` | Matches the API's `works` items |
| `types/FeaturedBookAuthor.ts` | `types/OpenLibrarySubjectAuthor.ts` | Matches the API's author items |

Optionally, combine them into two files: `types/book.ts` for the app's own types and `types/openLibrary.ts` for the API types.

## Services

| Current | Suggested | Reason |
|---|---|---|
| `services/bookService.ts`: `bookService()` | `services/openLibrary.ts`: `searchBooks()` | Functions should be named with a verb |
| `services/featuredBookService.ts`: `featuredBookService()` | `services/openLibrary.ts`: `getBooksBySubject()` | Same API, so one file |

## Composables and tests

| Current | Suggested | Reason |
|---|---|---|
| `composables/useBooks.ts` | `composables/useBookSearch.ts` | Says what it does |
| `composables/useFeaturedBooks.ts` | keep | Already clear |
| `tests/useBooks.spec.ts` | `composables/__tests__/useBookSearch.spec.ts` | Next to the code it tests, same name |

## Router

| Current | Suggested | Reason |
|---|---|---|
| `router/router.ts` | `router/index.ts` | Lets you import it as `@/router` |
| `router/routes.ts` | keep | Already clear |

## Assets

| Current | Suggested | Reason |
|---|---|---|
| `assets/font/` | `assets/fonts/` | Plural folder name |
| `assets/images/Open_Book_logo.png` | `assets/images/open-book-logo.png` | kebab-case |
| `assets/images/books.jpg` | `assets/images/hero-books.jpg` | Says where it's used |

## Code-level fixes

In `components/FeaturedBooks/FeaturedBooks.vue`:

- Rename `featureBooksSubjects` to `featuredSubjects` (it currently says "feature" instead of "featured").
- Change relative imports like `../Card/BookCard.vue` to the `@/` alias, e.g. `@/components/book/BookCard.vue`.
