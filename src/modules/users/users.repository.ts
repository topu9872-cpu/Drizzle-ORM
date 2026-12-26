import { eq } from "drizzle-orm";
import { db } from "../../db";
import { type Newuser, usersTable } from "../../db/schema/users";

export const findAll = () => {
	return db.select().from(usersTable);
};

export const findById = async (id: number) => {
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.id, id));
	return user;
};

export const createUser = async (body: Newuser) => {
	const [user] = await db.insert(usersTable).values(body).returning();
	return user;
};

export const updateUser = async (id: number, data: Partial<Newuser>) => {
	const [user] = await db
		.update(usersTable)
		.set(data)
		.where(eq(usersTable.id, id))
		.returning();

	return user;
};

export const deleteUser = async (id: number) => {
	const [user] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning();
	return user;
};
