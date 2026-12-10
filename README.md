## Critical Thinking Questions (Promises and Error Handling Challenge)

### 1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?
* **Stops one failure from breaking everything:** If you only handle errors at the very end, one failed request stops the entire app from finishing. Handling errors for each call separately lets the rest of the app keep working—for example, still showing the product catalog and sales report even if reviews fail to load.
* **Pinpoints what went wrong:** Catching errors on each individual step makes it clear which exact request failed (such as reviews for a specific product) instead of giving a vague general error.

### 2. How does using custom error classes improve debugging and error identification?
* **Labels the problem clearly:** Custom error classes like `NetworkError` and `DataError` act like clear warning labels. Instead of seeing a generic error, you immediately know whether the problem is a bad internet connection or missing/broken data.
* **Makes fixing and handling easier:** Because each error has its own name and type, your code can react differently depending on the problem, and developers can find and fix the root cause much faster.

### 3. When might a retry mechanism be more effective than an immediate failure response?
* **Temporary glitches:** Retrying works best when a failure is short-lived—like a brief Wi-Fi drop, a slow server, or temporary heavy traffic. Waiting a second and trying again often succeeds without bothering the user.
* **When not to retry:** Retrying does not help when the problem is permanent—such as missing data, a broken link, or a wrong password—because trying again will just produce the exact same failure.
