import { httpClient } from "../http/httpClient";
import type { CreateUserDto } from "../http/types/create-user";
import type { LoginPayload } from "../http/types/login-payload.type";
import type { LoginResponse } from "../http/types/response/login-response";
import type { UserResponseDto } from "../http/types/response/user-response";

class AuthApi {
  private static instance: AuthApi
  private constructor() {}

  static getInstance() {
    if(!AuthApi.instance) {
      AuthApi.instance = new AuthApi()
    }

    return AuthApi.instance
  }

  async login(payload: LoginPayload) {
    const response = await httpClient.post<LoginResponse>("/auth/login", payload)
    return response.data
  }

  async logout() {
    await httpClient.post<void>("/auth/logout")
  }

  async register(payload: CreateUserDto) {
    const response = await httpClient.post<UserResponseDto>("/users", payload)
    return response.data
  }
}

export default AuthApi.getInstance()