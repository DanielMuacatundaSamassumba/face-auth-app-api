import { db } from "../datasource/datasource";



export async function FindUserController(email: string) {
    try {
        const response = await db.users.findFirst(
            {
                where: {
                    email: email
                }
            }
        )
        return   response?.email
    } catch (error) {
        return false

    }


}