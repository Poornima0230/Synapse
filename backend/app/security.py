import base64, hashlib, hmac, json, time
from fastapi import Header, HTTPException
from .config import JWT_SECRET

def _b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()

def hash_password(password: str) -> str:
    salt = b"reunite-demo-salt"
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 180000).hex()

def issue_token(user_id: int, role: str, email: str) -> str:
    header = _b64(json.dumps({"alg":"HS256","typ":"JWT"}).encode())
    payload = _b64(json.dumps({"sub":user_id,"role":role,"email":email,"exp":int(time.time())+60*60*10}).encode())
    sig = _b64(hmac.new(JWT_SECRET.encode(), f"{header}.{payload}".encode(), hashlib.sha256).digest())
    return f"{header}.{payload}.{sig}"

def current_user(authorization: str = Header(default="")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(401, "Sign in required")
    token = authorization[7:]
    try:
        header, payload, signature = token.split(".")
        expected = _b64(hmac.new(JWT_SECRET.encode(), f"{header}.{payload}".encode(), hashlib.sha256).digest())
        if not hmac.compare_digest(signature, expected):
            raise ValueError()
        data = json.loads(base64.urlsafe_b64decode(payload + "=" * (-len(payload)%4)))
        if data["exp"] < time.time():
            raise ValueError()
        return {"id": int(data["sub"]), "role": data["role"], "email": data["email"]}
    except Exception:
        raise HTTPException(401, "Invalid or expired session")

def require_roles(*roles):
    def checker(user=__import__("fastapi").Depends(current_user)):
        if user["role"] not in roles:
            raise HTTPException(403, "Insufficient role")
        return user
    return checker
