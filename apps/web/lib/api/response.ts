import { NextResponse } from "next/server";

type SuccessResponse<T> = { success: true; data: T; meta?: object };
type ErrorResponse = { success: false; error: { code: string; message: string; details?: unknown } };

export const ApiResponse = {
  success: <T>(data: T, meta?: object, status = 200) =>
    NextResponse.json<SuccessResponse<T>>({ success: true, data, ...(meta ? { meta } : {}) }, { status }),
  created: <T>(data: T) =>
    NextResponse.json<SuccessResponse<T>>({ success: true, data }, { status: 201 }),
  noContent: () => new NextResponse(null, { status: 204 }),
  badRequest: (message = "Bad request") =>
    NextResponse.json<ErrorResponse>({ success: false, error: { code: "BAD_REQUEST", message } }, { status: 400 }),
  validationError: (details: unknown) =>
    NextResponse.json<ErrorResponse>({ success: false, error: { code: "VALIDATION_ERROR", message: "Validation failed", details } }, { status: 422 }),
  unauthorized: () =>
    NextResponse.json<ErrorResponse>({ success: false, error: { code: "UNAUTHORIZED", message: "Authentication required" } }, { status: 401 }),
  forbidden: () =>
    NextResponse.json<ErrorResponse>({ success: false, error: { code: "FORBIDDEN", message: "Insufficient permissions" } }, { status: 403 }),
  notFound: (resource = "Resource") =>
    NextResponse.json<ErrorResponse>({ success: false, error: { code: "NOT_FOUND", message: `${resource} not found` } }, { status: 404 }),
  serverError: (message = "Internal server error") =>
    NextResponse.json<ErrorResponse>({ success: false, error: { code: "SERVER_ERROR", message } }, { status: 500 }),
};
