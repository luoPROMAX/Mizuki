// Skill data configuration file
// Used to manage data for the skill display page

export interface Skill {
	id: string;
	name: string;
	description: string;
	icon: string; // Iconify icon name
	category: "frontend" | "backend" | "database" | "tools" | "other";
	level: "beginner" | "intermediate" | "advanced" | "expert";
	experience: {
		years: number;
		months: number;
	};
	projects?: string[]; // Related project IDs
	certifications?: string[];
	color?: string; // Skill card theme color
}

export const skillsData: Skill[] = [
	// Frontend Skills
	{
		id: "Adobe After Effects",
		name: "Adobe After Effects",
		description: "视频剪辑，特效合成，MG动画",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "advanced",
		experience: { years: 2, months: 1 },
		//projects: ["e2e-testing"],
		color: "#17202C",
	},
	{
		id: "Unreal Engine",
		name: "Unreal Engine",
		description: "游戏开发，场景搭建",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 4 },
		//projects: ["e2e-testing"],
		color: "#15202C",
	},
	{
		id: "C#",
		name: "C#",
		description: "辅助游戏开发",
		icon: "logos:cypress-icon",
		category: "backend",
		level: "beginner",
		experience: { years: 0, months: 3 },
		//projects: ["e2e-testing"],
		color: "#11202C",
	},
	{
		id: "Linux",
		name: "Linux",
		description: "部署网站",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 2 },
		//projects: ["e2e-testing"],
		color: "#11202C",
	},
	{
		id: "Visual Studio",
		name: "Visual Studio",
		description: "微软出品集成开发工具",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 6 },
		//projects: ["e2e-testing"],
		color: "#16502C",
	},
	{
		id: "C",
		name: "C",
		description: "一种低级系统编程语言，是作系统和嵌入式系统开发的基础。",
		icon: "logos:cypress-icon",
		category: "backend",
		level: "beginner",
		experience: { years: 1, months: 3 },
		//projects: ["e2e-testing"],
		color: "#59702C",
	},
	{
		id: "JavaScript",
		name: "JavaScript",
		description: "现代JavaScript开发，包括ES6+语法、异步编程和模块化开发。",
		icon: "logos:cypress-icon",
		category: "frontend",
		level: "beginner",
		experience: { years: 0, months: 3 },
		//projects: ["e2e-testing"],
		color: "#59702C",
	},
	{
		id: "Adobe Photoshop",
		name: "Adobe Photoshop",
		description: "专图像编辑与设计软件。",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "intermediate",
		experience: { years: 1, months: 1 },
		//projects: ["e2e-testing"],
		color: "#59702C",
	},
	{
		id: "Blender",
		name: "Blender",
		description: "免费的3D软件",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "intermediate",
		experience: { years: 1, months: 6 },
		//projects: ["e2e-testing"],
		color: "#59702C",
	},
	{
		id: "DnSpy",
		name: "DnSpy",
		description: "游戏解包逆向软件",
		icon: "logos:cypress-icon",
		category: "other",
		level: "beginner",
		experience: { years:0 , months: 4 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "VRoidStudio",
		name: "VRoidStudio",
		description: "一款十分简单上手的二次元角色建模软件",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "intermediate",
		experience: { years:0 , months: 5 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "Unity",
		name: "Unity",
		description: "游戏开发",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years:0 , months: 4 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "Cursor",
		name: "Cursor",
		description: "一款AI编程软件",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "intermediate",
		experience: { years:0 , months: 3 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "电脑硬件",
		name: "电脑硬件",
		description: "装机，超频，刷BIOS，网络搭建",
		icon: "logos:cypress-icon",
		category: "other",
		level: "advanced",
		experience: { years:2 , months: 0 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "RPG Maker MV",
		name: "RPG Maker MV",
		description: "一款易上手的2D游戏开发软件",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years:0 , months: 2 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "MMD",
		name: "MMD",
		description: "二次元人物动画制作",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years:0 , months: 3 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "Godot",
		name: "Godot",
		description: "免费的游戏引擎",
		icon: "logos:cypress-icon",
		category: "tools",
		level: "beginner",
		experience: { years:0 , months: 3 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "C++",
		name: "C++",
		description: "一种高性能系统编程语言，广泛应用于游戏开发、系统软件和嵌入式开发。",
		icon: "logos:cypress-icon",
		category: "backend",
		level: "beginner",
		experience: { years:0 , months: 4 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "Html",
		name: "Html",
		description: "文本标记语言",
		icon: "logos:cypress-icon",
		category: "frontend",
		level: "beginner",
		experience: { years:0 , months: 4 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
	{
		id: "杂七杂八",
		name: "杂七杂八",
		description: "我一时也不知道写什么，就这些吧",
		icon: "logos:cypress-icon",
		category: "other",
		level: "beginner",
		experience: { years:100 , months: 0 },
		//projects: ["e2e-testing"],
		color: "#59702C", 
	},
];

// Get skill statistics
export const getSkillStats = () => {
	const total = skillsData.length;
	const byLevel = {
		beginner: skillsData.filter((s) => s.level === "beginner").length,
		intermediate: skillsData.filter((s) => s.level === "intermediate").length,
		advanced: skillsData.filter((s) => s.level === "advanced").length,
		expert: skillsData.filter((s) => s.level === "expert").length,
	};
	const byCategory = {
		frontend: skillsData.filter((s) => s.category === "frontend").length,
		backend: skillsData.filter((s) => s.category === "backend").length,
		database: skillsData.filter((s) => s.category === "database").length,
		tools: skillsData.filter((s) => s.category === "tools").length,
		other: skillsData.filter((s) => s.category === "other").length,
	};

	return { total, byLevel, byCategory };
};

// Get skills by category
export const getSkillsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return skillsData;
	}
	return skillsData.filter((s) => s.category === category);
};

// Get advanced skills
export const getAdvancedSkills = () => {
	return skillsData.filter(
		(s) => s.level === "advanced" || s.level === "expert",
	);
};

// Calculate total years of experience
export const getTotalExperience = () => {
	const totalMonths = skillsData.reduce((total, skill) => {
		return total + skill.experience.years * 12 + skill.experience.months;
	}, 0);
	return {
		years: Math.floor(totalMonths / 12),
		months: totalMonths % 12,
	};
};
