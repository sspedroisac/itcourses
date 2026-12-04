# IT Courses

![IT Courses — Open-source technology courses with a preview of software engineering lessons](docs/readme-cover.svg)

Open-source courses for learning information technology at your own pace. Each course is organized into modules and lessons you can read in the browser or download as PDFs.

[Browse courses in English](https://itcourses.pedroisac.dev/en/courses) · [Ver cursos em português](https://itcourses.pedroisac.dev/pt-BR/cursos)

## Study on IT Courses

- Search the catalog and save courses as favorites.
- Mark lessons as complete and navigate through the course index. On smaller screens, open the index when you need it.
- Switch between light and dark themes. Progress, favorites, and theme preference are stored in the browser.

## Run locally

### With Docker Compose

From the repository root, run:

```bash
docker compose up
```

Open [localhost:3000](http://localhost:3000) once Next.js reports that it is ready. The service installs dependencies at startup and uses the local source directory for live updates.

### With Node.js

Use Node.js 22 and Yarn Classic, as in the production Dockerfile.

```bash
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000). Run `yarn lint` to check the code or `yarn build` to create a production build.

## Edit a course

Courses live under [content](content), organized by language. Each course directory contains a `course.json` that defines the modules and lesson order, plus an `index.md` and the individual Markdown lessons.

- To correct a lesson, edit its Markdown file. The **Edit** action on a lesson page opens the corresponding file on GitHub.
- To add a lesson, create a Markdown file and reference its filename without `.md` as the lesson slug in the relevant module in `course.json`.
- Interface translations live in [i18n/messages](i18n/messages).

## Tech stack

Next.js, React, TypeScript, Tailwind CSS, and next-intl.

## License

IT Courses is available under the [MIT License](LICENSE).
