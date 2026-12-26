import type { Request, Response } from "express";
import * as userService from "./users.service";

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers();
	res.status(200).json({
		success: true,
		message: "users retrieved successfully",
		data: users,
	});
};

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const user = await userService.getUserById(id);
	if (!user) {
		res.status(404).json({
			success: false,
			message: "user not found",
		});
		return;
	}
	res.status(200).json({
		success: true,
		message: "users retrieved successfully",
		data: user,
	});
};

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUsers(req.body);
	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		});
		return;
	}
	res.status(201).json({
		success: true,
		message: "user created successfully",
		data: result.data,
	});
};
