import type { Newuser } from "../../db/schema/users";
import * as userRepository from "./users.repository";

export const getAllUsers = () => {
	return userRepository.findAll();
};

export const getUserById = (id: number) => {
	return userRepository.findById(id);
};

export const createUsers = async (payload: Newuser) => {
	const user = await userRepository.createUser(payload);
	if (!user) {
		return { ok: false as const, error: "user creation faild" };
	}
	return { ok: true as const, data: user };
};

export const updateUsers = (id: number, payload: Newuser) => {
	return userRepository.updateUser(id, payload);
};
