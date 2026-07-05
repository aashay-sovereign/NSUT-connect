import { cookies } from "next/headers";
import { Profile } from "@/types";

export async function getServerUser(): Promise<Profile | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("mock_user")?.value;
    if (userCookie) {
      return JSON.parse(decodeURIComponent(userCookie)) as Profile;
    }
  } catch (e) {
    console.error("Error reading server-side user cookie", e);
  }
  return null;
}

export async function getServerRole(): Promise<Profile["role"] | null> {
  const user = await getServerUser();
  return user ? user.role : null;
}
