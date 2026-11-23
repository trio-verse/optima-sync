import "server-only";
import { cookies } from "next/headers";
import { ApiResponse } from './api-response';


const API_BASE = process.env.API_URL ?? "https://trioverse.runasp.net";
export const TOKEN_COOKIE = "tv_token";

type Options = Omit<RequestInit, "body" | "headers"> & {
  body?: unknown;
  headers?: Record<string, string>;
  auth?: boolean;
};

function messageFrom(input: unknown): string | undefined {
  if (typeof input === "string" && input) return input;
  if (input && typeof input === "object") {
    const o = input as Record<string, unknown>;
    for (const k of ["message", "detail", "title"]) {
      if (typeof o[k] === "string") return o[k] as string;
    }
  }
}


export async function http<T>(
  path: string,
  opts: Options = {},
): Promise<ApiResponse<T>> {
  const { body, headers, auth = true, ...init } = opts;
  const header = new Headers(headers);
  header.set("Accept", "application/json");
  if (body !== undefined) header.set("Content-Type", "application/json");

  try {
    if (auth) {
      const token = (await cookies()).get(TOKEN_COOKIE)?.value;
      if (token) header.set("Authorization", `Bearer ${token}`);
    }

    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: header,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });

    const text = await res.text();
    const parsed: unknown = text ? JSON.parse(text) : undefined;

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        error: messageFrom(parsed) ?? `HTTP ${res.status}`,
        details: parsed,
      };
    }
    return { success: true, status: res.status, data: parsed as T };
  } catch {
    return {
      success: false,
      status: 0,
      error: "تعذّر الاتصال بالخادم أو أن الاستجابة غير صالحة",
    };
  }
}