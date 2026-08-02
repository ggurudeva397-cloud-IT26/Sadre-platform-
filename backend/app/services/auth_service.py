from typing import Optional, Dict, Any
from fastapi import HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.auth_schema import UserRegister, UserLogin, Token, UserResponse
from app.core.security import get_password_hash, verify_password, create_access_token, create_refresh_token

class AuthService:
    def __init__(self, session: AsyncSession):
        self.user_repo = UserRepository(session)

    async def register_user(self, payload: UserRegister) -> UserResponse:
        existing_user = await self.user_repo.get_by_email(payload.email)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="A user with this email address already exists.",
            )

        hashed_pwd = get_password_hash(payload.password)
        new_user = User(
            email=payload.email,
            hashed_password=hashed_pwd,
            full_name=payload.full_name,
            is_active=True,
            is_verified=False,
        )
        saved_user = await self.user_repo.create(new_user)
        return UserResponse(
            id=saved_user.id,
            email=saved_user.email,
            full_name=saved_user.full_name,
            avatar_url=saved_user.avatar_url,
            is_active=saved_user.is_active,
            roles=["student"],
        )

    async def authenticate_user(self, payload: UserLogin) -> Token:
        user = await self.user_repo.get_by_email(payload.email)
        if not user or not verify_password(payload.password, user.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )

        roles = [r.name for r in user.roles] if user.roles else ["student"]
        token_data = {"sub": str(user.id), "email": user.email, "roles": roles}
        
        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token(token_data)

        return Token(
            access_token=access_token,
            token_type="bearer",
            refresh_token=refresh_token
        )
