
import { useRouter } from "next/navigation";
import { canAccessRoute } from "@/utils/roleBasedRoutes";
import { useAppSelector } from "@/lib/hooks";

const useRoleAccess = () => {
  const router = useRouter();
  const role = useAppSelector((state) => state.user.role);
  const { token, isLoggedIn } = useAppSelector((state) => state.session);

  const checkAccess = (path: string) => {
    if (!token || !isLoggedIn) {
      router.replace("/signin");
      return false;
    }

    if (canAccessRoute(role, path)) {
      return true;
    } else {
      router.replace("/");
      return false;
    }
  };

  return { checkAccess };
};

export default useRoleAccess;
