import {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport,
} from "./apiSimulator.js";
import { NetworkError, DataError } from "./errors.js";

const handleError = (context: string, error: unknown) => {
  if (error instanceof NetworkError) {
    console.error(`[${context}] Network Issue -> ${error.message}`);
  } else if (error instanceof DataError) {
    console.error(`[${context}] Data Validation Issue -> ${error.message}`);
  } else {
    console.error(`[${context}] Unexpected Error ->`, error);
  }
};

const runApp = () => {
  console.log("Fetching product catalog...\n");

  fetchProductCatalog()
    .then((products) => {
      console.log("Product Catalog:", products);

      const reviewPromises = products.map((product) =>
        fetchProductReviews(product.id)
          .then((reviews) => {
            console.log(`\nReviews for ${product.name} (ID: ${product.id}):`, reviews);
          })
          .catch((error) => {
            handleError(`Reviews for Product ${product.id}`, error);
          })
      );

      return Promise.all(reviewPromises);
    })
    .then(() => {
      console.log("\nFetching sales report...");
      return fetchSalesReport();
    })
    .then((report) => {
      console.log("Sales Report:", report);
    })
    .catch((error) => {
      handleError("Main Application", error);
    })
    .finally(() => {
      console.log("\nAll API operations finished.");
    });
};

runApp();
