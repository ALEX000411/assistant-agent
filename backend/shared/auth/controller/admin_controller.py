"""관리자 인증. 멤버십 JWT와 분리하며 Cloudflare Zero Trust로 구현할 예정이다."""

from fastapi import HTTPException


def require_admin() -> None:
    """관리자 인증이 연결되기 전까지 관리자 기능을 모두 거부한다."""
    raise HTTPException(status_code=503, detail="관리자 인증(Cloudflare Zero Trust)이 아직 설정되지 않았습니다.")
