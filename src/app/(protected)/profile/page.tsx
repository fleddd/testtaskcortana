import { userService } from "@/services/user.service";
import { getTranslations } from "next-intl/server";
import { LogoutButton } from "./LogoutButton";

export default async function Page() {
  const me = await userService.getMe()
  const t = await getTranslations("ProfilePage");

  return (
    <div className="w-full flex flex-col items-center mt-10 gap-5">
      <h1 className="text-xl font-semibold">{t("title")}</h1>
      <div className="space-y-2">
        <p>{t("name")}: {me.name}</p>
        <p>{t("email")}: {me.email}</p>
      </div>

      <LogoutButton />
    </div>
  );
}
