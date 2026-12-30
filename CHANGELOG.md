# Changelog

## 1.1.0

- Stricter: a PAN with a non-English letter that turns into A-Z in capitals, such as the dotless i (`ı`), is now invalid. Before, `ı` was read as `I`.
- `isValidPan` now treats a `holderName` of only spaces like an empty one, and does not check it. Before, it returned `false`.
- `isValidPan` no longer throws a `TypeError` when `holderName` is not text or the options are `null`. A name that is not text returns `false`, and `null` options are ignored.
- The README now says to put the surname first in `holderName` for an individual.

## 1.0.9

- README follows the package standard: default badge style, License and Support sections.

## 1.0.8

- Set the npm `author` field to Vijay Misal (https://github.com/vjymisal0).
- Renamed the GitHub repository to `vjymisal0/pan-card-validator` to match the package name; the old URL redirects.

## 1.0.5

- Expanded API documentation and documented limitations.

## 1.0.4

- Added CommonJS compatibility while preserving the ESM API.

## 1.0.0

- Documented package metadata and release baseline.
