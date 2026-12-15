# Public academy API

The API serves published academy records as JSON. Both routes are available without authentication. Browser requests from the configured web origin use the API's existing CORS policy.

## List academies

`GET /api/academies` returns HTTP 200 with a bare array of summaries. An empty gallery returns `[]`. Results sort by ascending `displayOrder`, then by internal UUID for ties. Each summary contains `name`, `shortName`, `slug`, `location`, `services`, `shortDescription`, `displayOrder`, and `coverMedia`.

```sh
curl http://localhost:4000/api/academies
```

One item from the development gallery follows.

```json
{
  "name": "Air Force Academy",
  "shortName": "AFA",
  "slug": "air-force-academy",
  "location": "Dundigal, near Hyderabad, Telangana",
  "services": ["AIR_FORCE"],
  "shortDescription": "Future Indian Air Force officers train for flying and ground-duty roles at Dundigal.",
  "displayOrder": 3,
  "coverMedia": null
}
```

## Get an academy

`GET /api/academies/:slug` returns HTTP 200 with one object. It contains the summary's identity fields and adds `establishedYear`, `description`, `history`, `trainingOverview`, `officialUrl`, `media`, `sources`, and `lastVerifiedAt`. The detail object uses the `media` array for images. A valid slug has 1–100 ASCII characters and consists of lowercase letters or digits separated into groups by single hyphens.

```sh
curl http://localhost:4000/api/academies/national-defence-academy
```

`services` can contain `ARMY`, `NAVY`, and `AIR_FORCE`. Each source contains `title`, `publisher`, `url`, `supportedFields`, and `lastVerifiedAt`. Sources sort by ascending title, then by internal UUID. Dates are UTC ISO 8601 strings. Missing establishment years, academy URLs, and academy verification dates are `null`. Media and source collections can be empty.

## Media

Each media object contains `assetPath`, `altText`, `caption`, `sourceUrl`, `attribution`, `license`, `licenseUrl`, and `displayOrder`. Captions and licence URLs can be `null`. Resolve `assetPath` against the web application's origin because the files live under its public image directory. The API accepts safe root-relative WebP paths under `/images/` with the associated credit, licence and source metadata. The gallery uses the first eligible image sorted by `displayOrder` and then internal UUID. If none qualifies, `coverMedia` is `null`. Detail media follows the same order and eligibility rules.

## Errors

| Status | Meaning                                       | Message              |
| ------ | --------------------------------------------- | -------------------- |
| 400    | The route parameter fails slug validation     | Invalid academy slug |
| 404    | The slug is unknown or the academy is private | Academy not found    |
| 503    | The database read failed                      | Database unavailable |

Errors use the existing NestJS object with `statusCode`, `error`, and `message`. For example, a missing academy returns `{"statusCode":404,"error":"Not Found","message":"Academy not found"}`. Database error details stay out of the public response.

## Module ownership

`apps/api/src/modules/academies/` owns the routes, slug pipe, service, and Prisma repository. The controller delegates to the service, which selects eligible images and maps the public response. The repository applies the publication filter and uses nested projections for media and sources, avoiding per-academy lookups. Framework-independent response contracts live in `packages/types/src/academies.ts`. The response excludes internal identifiers, publication flags, and audit timestamps.
