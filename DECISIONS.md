# DECISIONS.md

## Overview

The goal of this assignment was to build a reliable application. I focused on getting the data flow correct, handling inconsistent backend responses, and keeping the code simple enough to explain and maintain.

---

## State Management

I used Redux Toolkit with `createEntityAdapter` to manage tasks. Since tasks are frequently updated through WebSocket events, storing them by ID makes updates straightforward without searching through arrays.

I considered RTK Query, but I chose standard Redux Toolkit because it gave me more control over fetching, normalization, caching, and real-time updates. It is also the approach I am more comfortable working with.

---

## Data Normalization

The mock API returns inconsistent data, such as different status formats, mixed timestamp formats, string/number annotation counts, unknown task types, and nullable assignees.

Before storing data, I normalize every task into a consistent structure so the UI only works with clean data.

---

## Real-Time Updates

WebSocket events update only the affected task instead of reloading the entire list. Different event types update status, assignee, or annotation count. If an update arrives for a task that is not currently loaded, it is ignored safely.

---

## Streaming Summary

Task summaries are streamed using Server-Sent Events (SSE). Each incoming chunk is appended to the existing content so the summary appears progressively.

Markdown is rendered using `react-markdown`, and untrusted HTML is sanitized with `rehype-sanitize` before rendering to prevent unsafe content from executing.

---

## IndexedDB Cache

 Used `localforage` to cache task data in IndexedDB.

On startup, priority of getting data is from cached if its there if its not, then fetches the latest data from the API and updates both Redux and the cache. This provides faster initial loading while keeping the cache up to date.

---

## Handling Edge Cases

The application handles:

- Unknown task types and statuses
- Mixed timestamp formats
- Mixed annotation count types
- Unassigned tasks
- Live WebSocket updates
- Streaming summaries
- Unsafe HTML in markdown

---

## Future Improvements
 
 I would add in Future:

- Better retry and reconnect logic
- Cache expiration strategy
- Virtualized tables for large datasets
- More unit and integration tests
- Improved loading states and accessibility

---

## AI Usage

I used AI as a learning and review tool to discuss implementation approaches and clarify concepts while building the project.

I verified all suggested code by implementing it locally, debugging issues, and making changes where necessary. I made sure I understood every part of the final implementation before keeping it.


## Buggy TaskTicker.tsx component

I identified and fixed several React issues:

- There is a Stalec closure inside `setInterval` so I it with a functional state update (`setTick(prev => prev + 1)`), allowing the timer to update correctly.
- An unnecessary API request was there, so improvise it fetch when `selectedId` is `null`.
- Replaced mutable state updates (`push`) with immutable updates to ensure React detects state changes correctly.
- Prevented duplicate tasks by replacing an existing task with the same ID before adding the updated one.
- We can avoid mutating State of arrays by sorting a copied arrays instead sorting the original state array.
- Preserved stable rendering by using task IDs as React keys instead of array indices.
