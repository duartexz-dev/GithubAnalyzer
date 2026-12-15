# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and JavaScript served as a browser application.

## Users

People who want to read the public GitHub profile, repositories and README of another GitHub user without signing in.

## Product Purpose

GithubAnalyzer presents public GitHub profile data in a readable interface. It lets a visitor enter a username or GitHub profile URL, load public account data, and inspect the profile's repositories and README.

## Operating Context

The application runs in a browser and retrieves public data from the GitHub API. The current workflow starts from the landing page, opens the profile page, and uses the existing search modal to analyze a public username.

## Capabilities and Constraints

- The existing JavaScript integration with the GitHub API and all current interactions must remain unchanged.
- `home.js` is explicitly protected and must remain byte-for-byte unchanged.
- Existing IDs, classes, selectors, `data-*` attributes and component contracts must remain intact.
- The application is static and has no authentication or private-data workflow.
- The redesign is frontend-only and should prioritize CSS plus visual-only markup changes.

## Brand Commitments

- Product name: GithubAnalyzer.
- Existing language: Brazilian Portuguese.
- Existing public-facing terminology: GitHub profile, public profiles, repositories and README.
- The requested visual direction is professional, modern and minimal, using black, white and gray with restrained monochrome accents.
- The requested redesign must avoid excessive gradients, neon effects and decorative clutter.

## Evidence on Hand

- Landing page: `index.html`
- Profile/dashboard page: `home.html`
- Shared visual stylesheet: `styles.css`
- Existing visual animation helper: `animations.js`
- Protected application logic: `home.js`

## Product Principles

- Preserve the existing behavior and data flow above all else.
- Make public GitHub data easy to scan and understand.
- Use restrained visual hierarchy instead of generic dashboard decoration.
- Keep the interface responsive and accessible across desktop and mobile.
- Prefer visual-only changes that do not alter component contracts.

## Accessibility & Inclusion

- Maintain keyboard-visible focus states.
- Preserve semantic labels and live regions already present in the markup.
- Maintain readable contrast and responsive touch targets.
