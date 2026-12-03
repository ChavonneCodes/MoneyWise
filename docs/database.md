Field	Type	Rules	Why
_id	ObjectId	auto	Primary key, created by MongoDB
name	String	required, trimmed, 1-80 chars	Shown in the UI
email	String	required, unique, lowercase, trimmed, valid format	Login identity
passwordHash	String	required, select: false	bcrypt hash only, never the password
createdAt	Date	auto	Mongoose timestamps option
updatedAt	Date	auto	Mongoose timestamps option