import uuid
from typing import List, Optional, Any
from sqlalchemy import String, Integer, Numeric, ForeignKey, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import MappedBase, TimestampMixin

class StudentProfile(MappedBase, TimestampMixin):
    __tablename__ = "student_profiles"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    department: Mapped[str] = mapped_column(String(100), index=True, nullable=False)
    current_semester: Mapped[int] = mapped_column(Integer, nullable=False)
    cgpa: Mapped[float] = mapped_column(Numeric(4, 2), index=True, nullable=False)
    preferred_industries: Mapped[Any] = mapped_column(JSON, default=list, nullable=False)
    target_roles: Mapped[Any] = mapped_column(JSON, default=list, nullable=False)

    user: Mapped["User"] = relationship("User", back_populates="profile")
    skills: Mapped[List["StudentSkill"]] = relationship("StudentSkill", back_populates="student", cascade="all, delete-orphan", lazy="selectin")
    projects: Mapped[List["StudentProject"]] = relationship("StudentProject", back_populates="student", cascade="all, delete-orphan", lazy="selectin")
    certifications: Mapped[List["StudentCertification"]] = relationship("StudentCertification", back_populates="student", cascade="all, delete-orphan", lazy="selectin")

class SkillCategory(MappedBase):
    __tablename__ = "skill_categories"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)

class Skill(MappedBase):
    __tablename__ = "skills"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    category_id: Mapped[int] = mapped_column(Integer, ForeignKey("skill_categories.id", ondelete="CASCADE"), nullable=False)
    name: Mapped[str] = mapped_column(String(150), unique=True, index=True, nullable=False)
    vector_embedding: Mapped[Optional[Any]] = mapped_column(JSON, nullable=True)

class StudentSkill(MappedBase):
    __tablename__ = "student_skills"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("student_profiles.id", ondelete="CASCADE"), nullable=False)
    skill_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("skills.id", ondelete="CASCADE"), nullable=False)
    proficiency_level: Mapped[str] = mapped_column(String(20), nullable=False)
    years_experience: Mapped[float] = mapped_column(Numeric(3, 1), default=0.5, nullable=False)

    student: Mapped["StudentProfile"] = relationship("StudentProfile", back_populates="skills")
    skill: Mapped["Skill"] = relationship("Skill", lazy="selectin")

class StudentProject(MappedBase):
    __tablename__ = "student_projects"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("student_profiles.id", ondelete="CASCADE"), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(String, nullable=False)
    tech_stack: Mapped[Any] = mapped_column(JSON, default=list, nullable=False)
    github_url: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    complexity: Mapped[str] = mapped_column(String(20), default="Intermediate", nullable=False)

    student: Mapped["StudentProfile"] = relationship("StudentProfile", back_populates="projects")

class StudentCertification(MappedBase):
    __tablename__ = "student_certifications"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("student_profiles.id", ondelete="CASCADE"), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    issuer: Mapped[str] = mapped_column(String(150), nullable=False)
    issue_year: Mapped[int] = mapped_column(Integer, nullable=False)
    credential_url: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)

    student: Mapped["StudentProfile"] = relationship("StudentProfile", back_populates="certifications")
