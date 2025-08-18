# Discussion

## Topics

### Future Backend Improvements

- Implement filtering and pagination on the backend
  - As the table of advocates grows, it will be less performant to pull the full list of advocates and serve it to the frontend. Instead, we want the frontend to provide filters (pagination, search terms, etc).

- Separate specialties into a separate table. This would provide an opportunity to have metadata about the various specialties. Then the specialties column in the advocates table would be an array of specialty ids.

- In order to improve the searchability of advocates, introducing a `tag` system would be beneficial.
  - Tags could be tied to advocates, specialties, etc.
  - Tags would be a separate database table, those ids could be tied to various applicable entities.
  - When a user searches for a particular topic, the results would include advocates who's specialties match the provided topic (tag).
    - Example: A user searches "family"; with tags, we could return specialties like family medicine, primary care, pediatrics, etc.

### Future Frontend Improvements

- Add feature to click on a specific advocate to load a profile page with more info about that advocate.

- Add pagination, so the initial page load will load the first 10 advocates for example, then the user can page thru.
  - We also want the user to be able to choose from various page sizes.
