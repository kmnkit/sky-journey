import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// Mock Firebase
vi.mock("@/lib/firebase", () => ({
  auth: {},
  googleProvider: {},
  db: {},
}));
