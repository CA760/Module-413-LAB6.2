import { NetworkError, DataError } from "./errors.js";

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface Review {
  productId: number;
  rating: number;
  comment: string;
}

export interface SalesReport {
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}

export const fetchProductCatalog = (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const chance = Math.random();
      if (chance < 0.7) {
        resolve([
          { id: 1, name: "Laptop", price: 1200 },
          { id: 2, name: "Headphones", price: 200 },
        ]);
      } else if (chance < 0.85) {
        reject(new NetworkError("Failed to fetch product catalog: Network timeout"));
      } else {
        reject(new DataError("Failed to fetch product catalog: Missing product price field"));
      }
    }, 1000);
  });
};

export const fetchProductReviews = (productId: number): Promise<Review[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const chance = Math.random();
      if (chance < 0.7) {
        resolve([
          { productId, rating: 5, comment: "Excellent quality and fast performance!" },
          { productId, rating: 4, comment: "Great value for the price." },
        ]);
      } else if (chance < 0.85) {
        reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}: Connection lost`));
      } else {
        reject(new DataError(`Failed to fetch reviews for product ID ${productId}: Corrupted review payload`));
      }
    }, 1500);
  });
};

export const fetchSalesReport = (): Promise<SalesReport> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const chance = Math.random();
      if (chance < 0.7) {
        resolve({
          totalSales: 48000,
          unitsSold: 120,
          averagePrice: 400,
        });
      } else if (chance < 0.85) {
        reject(new NetworkError("Failed to fetch sales report: Server unreachable"));
      } else {
        reject(new DataError("Failed to fetch sales report: Missing totalSales field"));
      }
    }, 1500);
  });
};
