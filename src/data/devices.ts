// 设备数据配置文件

export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link?: string;
}

// 设备类别类型，支持品牌和自定义类别
export type DeviceCategory = {
	[categoryName: string]: Device[];
} & {
	自定义?: Device[];
};

export const devicesData: DeviceCategory = {
	Phone: [
		{
			name: "Redmi K70E",
			image: "/images/device/RedmiK70E.png",
			specs: "黑色 / 16G + 1TB",
			description: "平平无奇",
			link: "https://www.mi.com/redmi-k70e",
		},
	],
	Laptop: [
		{
			name: "ShenZhouZhanShen T8D94",
			image: "/images/device/ZhanShenT8.png",
			specs: "i9-14900hx/64GB RAM/3TB SSD/RTX4060 ",
			description:"还是神州便宜",
			link: "http://www.hasee.com/goods",
			
		},
		
	],
	Server: [
		{
			name: "X99",
			image: "/images/device/E52683V3.png",
			specs: "E5-2683V3/16GB RAM/512GB HDD/AMD HD7750",
			description:
				"洋垃圾真好用",
			link:"https://www.intel.cn/content/www/cn/zh/products/sku/81055/intel-xeon-processor-e52683-v3-35m-cache-2-00-ghz/specifications.html"
		},
		
	],
};
