import { httpClient } from "../http/httpClient"
import type { UserResponseDto } from "../http/types/response/user-response"
import type { UpdateProfileDto } from "../http/types/update-user"

class UserApi {
  private static instance: UserApi
  private constructor() {}

  static getInstance() {
    if(!UserApi.instance) {
      UserApi.instance = new UserApi()
    }

    return UserApi.instance
  }

  async getUserById(userId: string): Promise<UserResponseDto> {
    const resp = await httpClient.get<UserResponseDto>(`/users/${userId}`)
    return resp.data
  }

  async getMyProfile(): Promise<UserResponseDto> {
    const resp = await httpClient.get<UserResponseDto>(`/users/profile/me`)
    return resp.data
  }

  async updateMyProfile(payload: UpdateProfileDto): Promise<UserResponseDto> {
    const resp = await httpClient.patch<UserResponseDto>(`/users/profile/me`, payload)
    return resp.data
  }
}

export default UserApi.getInstance()