import { User } from "@/types/auth.types";
import { cookies } from "next/headers";
class UserService {
    async getMe() {
        const response = await fetch(`${process.env.BASE_URL}/api/users/me`, {
            method: 'GET',
            headers: { Cookie: (await cookies()).toString() },
            next: {
                revalidate: 3600
            }
        })
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch products');
        }
        return await response.json() as User;
    }
}

export const userService = new UserService();