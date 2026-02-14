import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";

// 数据库文件放在项目根目录的 data 里
const dbPath = path.join(process.cwd(), "data");
const dbFile = path.join(dbPath, "messages.db");

// 添加调试信息
console.log("[DB] 数据库路径:", dbFile);
console.log("[DB] 当前工作目录:", process.cwd());

// 确保目录存在
try {
	if (!fs.existsSync(dbPath)) {
		fs.mkdirSync(dbPath, { recursive: true });
		console.log("[DB] 已创建数据库目录:", dbPath);
	}
} catch (error) {
	console.error("[DB] 创建数据库目录失败:", error);
	throw error;
}

// 初始化数据库连接
let db: Database.Database;
try {
	db = new Database(dbFile);
	console.log("[DB] 数据库连接成功");
} catch (error) {
	console.error("[DB] 数据库连接失败:", error);
	throw error;
}

// 初始化表
try {
	db.exec(`
		CREATE TABLE IF NOT EXISTS messages (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			type TEXT NOT NULL,          -- 'public' | 'private'
			name TEXT,
			content TEXT NOT NULL,
			ip_address TEXT,             -- 用户IP地址，用于限制每日留言次数
			created_at DATETIME DEFAULT CURRENT_TIMESTAMP
		);
		
		CREATE INDEX IF NOT EXISTS idx_messages_ip_date ON messages(ip_address, DATE(created_at));
	`);
	console.log("[DB] 数据表初始化成功");
} catch (error) {
	console.error("[DB] 数据表初始化失败:", error);
	throw error;
}

export function insertMessage(
	type: "public" | "private",
	name: string,
	content: string,
	ipAddress?: string,
) {
	try {
		const stmt = db.prepare(
			"INSERT INTO messages (type, name, content, ip_address) VALUES (?, ?, ?, ?)",
		);
		const info = stmt.run(type, name, content, ipAddress || null);
		console.log("[DB] 插入留言成功, ID:", info.lastInsertRowid);
		return info.lastInsertRowid;
	} catch (error) {
		console.error("[DB] 插入留言失败:", error);
		throw error;
	}
}

// 获取指定IP在今天的留言次数
export function getTodayMessageCount(ipAddress: string): number {
	try {
		const stmt = db.prepare(
			`SELECT COUNT(*) as count 
			 FROM messages 
			 WHERE ip_address = ? 
			 AND DATE(created_at) = DATE('now', 'localtime')`,
		);
		const result = stmt.get(ipAddress) as { count: number } | undefined;
		return result?.count || 0;
	} catch (error) {
		console.error("[DB] 获取今日留言次数失败:", error);
		return 0; // 出错时返回0，避免阻塞
	}
}

export function getPublicMessages(limit = 50) {
	try {
		const stmt = db.prepare(
			"SELECT id, name, content, created_at FROM messages WHERE type = 'public' ORDER BY id DESC LIMIT ?",
		);
		return stmt.all(limit);
	} catch (error) {
		console.error("[DB] 获取公开留言失败:", error);
		return []; // 出错时返回空数组
	}
}
