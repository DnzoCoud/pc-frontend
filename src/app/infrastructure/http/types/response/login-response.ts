import type { UserResponseDto } from "./user-response";

export interface LoginResponse {
  accessToken: string,
  user: UserResponseDto
}