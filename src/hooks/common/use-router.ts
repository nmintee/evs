import { useRouter as useNextRouter } from "next/navigation";

/**
 * Custom hook wrapper for Next.js router.
 * Use this hook instead of next/navigation's useRouter directly.
 */
export const useRouter = () => {
  const router = useNextRouter();

  // You can add additional routing logic, interceptors or tracking here if needed.
  return router;
};
