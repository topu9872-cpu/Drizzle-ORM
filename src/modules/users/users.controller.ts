import type { Request, Response } from "express";
import { globalResponse } from "../../global/globalresponse";
import * as userService from "./users.service";

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers();
	globalResponse(res, 200, true, "users retrieved successfully", users);
};

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const user = await userService.getUserById(id);
	if (!user) {
		globalResponse(res, 404, false, "user not found");
		return;
	}
	globalResponse(res, 200, true, "users retrieved successfully", user);
};

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createUsers(req.body);
	if (!result.ok) {
		globalResponse(res, 409, false, result.error);

		return;
	}
	globalResponse(res, 201, true, "user created successfully", result.data);
};
