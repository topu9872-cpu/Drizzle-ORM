import type { Response } from "express";

export const globalResponse = <T>(
	res: Response,
	status: number,
	success: boolean,
	mes: string,
	data?: T,
) => {
	return res.status(status).json({
		success: success,
		message: mes,
		data: data,
	});
};
