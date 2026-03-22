import type {ServerResponse} from "@/shared/types/server-response.type.ts";

export type AuthResponse = ServerResponse<{ login: true }>
