import { eq } from "drizzle-orm";
import { db } from "./db"
import { usersTable } from "./db/schema/users"

const mainInsert = async () => {
    const [created] = 
    await db.insert(usersTable)
    .values({ name: "Sata", age: 26,
         email: "sara@gmail.com", phone: "2345678" })
         .returning()

    console.log('created', created);

    await db.$client.end()
}
mainInsert()

const mainRead = async () => {
    const users = await db.select().from(usersTable)
    console.log(users);

    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, 1))
    if (!user) {
        console.log('user is not found');
    } else {
        console.log(user);
    }
    await db.$client.end()
}
mainRead()


