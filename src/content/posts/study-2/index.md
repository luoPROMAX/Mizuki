---
title: "部署项目全过程"
published: 2025-12-30
description: "补贴"
image: "./cover.png"
tags: ["运维"]
category: 技术
draft: false
---


**关于虚拟机乌班图部署Mizuk静态博客**  

1.安装乌班图系统，设置网络继承实体机，安装tools
安装Tool命令：sudo apt install open-vm-tools open-vm-tools-desktop
后面的操作均需要使用root权限，所以先设置root账户密码
命令：sudo passwd root 设置好后，转换成root账户：su root
使用的时候设置虚拟机配置，把3D加速关了
如果要复制虚拟机，复制完了，要把ICK文件删除，不然进不去系统  

2.安装宝塔
[宝塔](https://www.bt.cn/new/download)  

先去宝塔官网注册一个账号，账号要与管理面板进行绑定
安装完毕后，会给你一个管理地址，在游览器中输入地址，以及给你的账户和密码，后面更着走就是了，然后绑定账号。  
![0](/public/images/blog/study-2/12.webp)
 如果关闭了窗口，想找到宝塔面板，可以使用命令：bt  
 ![0](/public/images/blog/study-2/13.webp)
调出宝塔的命令服务
例如：bt default登录账号和管理地址
 
3.安装环境，安装顺序：  

3-1  
nodejs>=20，从官网下载下载 | Node.js 中文网到二进制文件，解压缩后，配置到系统环境。
例如：我的用户名是luo，我把解压缩的文件放到了公共文件夹
建立软链接：  

sudo ln -sfn /home/luo/公共/node/bin/node /usr/local/bin/node  
 ![0](/public/images/blog/study-2/14.webp)
sudo ln -sfn /home/luo/公共/node/bin/npm /usr/local/bin/npm  
 ![0](/public/images/blog/study-2/15.webp)
sudo ln -sfn /home/luo/公共/node/bin/npx /usr/local/bin/npx  

 
 
同理，替换你的用户名，以及文件夹名称即可
执行命令后，使用node -v，npm -v，npx-v来验证是否安装成功，安装成功会跳出版本号  
如果失败，就只有这几个原因：问价夹目录错误，命令少了空格。
注释：你要把解压后的文件放到公共文件夹内，把解压后的文件重命名为node  

3-2  

pnpm>=9（需要提前安装nodejs，具体操作：
官方提供两个安装方式：
1. npx pnpm@latest-10 dlx @pnpm/exe@latest-10 setup
2. npm install -g pnpm@latest-10
其中可能会安装失败  

安装成功后 
  ![0](/public/images/blog/study-2/16.webp)
 ![0](/public/images/blog/study-2/17.webp)
Pnpm就会在node文件夹内，配置道系统环境即可
 
3-3  

astro>=5.12.8（需要提前安装nodejs）
安装命令：npm install -g astro  
![0](/public/images/blog/study-2/19.webp)
安装过后，在node文件夹内会多一个astro文件，把它软连接到系统环境  

![0](/public/images/blog/study-2/18.webp)
验证astro版本：astro –version  
![0](/public/images/blog/study-2/19.webp)  
4.开始部署(可以参考MIzuk文档进行操作，这里只是简单赘述)
进入宝塔管理面板操作
4-1  
![0](/public/images/blog/study-2/20.webp)
安装默认LNMP
 
4-2  
参考配置文档
![0](/public/images/blog/study-2/1.webp)

5内网穿透实现  

5-1  
首先，你先去准备一个域名，把他托管在Cloudflare网站上面
  ![0](/public/images/blog/study-2/6.webp)  
5-2  配置零信任隧道 

  网站可能会不稳定，尝试切换游览器
    ![0](/public/images/blog/study-2/7.webp)
添加好隧道后，安装Cloudfare的隧道服务到虚拟机，乌班图使用debian 的命令
    ![0](/public/images/blog/study-2/9.webp)  
    激活命令
    ![0](/public/images/blog/study-2/8.webp)  
    启动服务  
     ![0](/public/images/blog/study-2/10.webp) 

安装好后，你可以选择服务器开机就自己运行，或者开机后手动运行，推荐手动，方便调试。选择相应的命令即可。 
红色不用管，只要隧道正常就可以 
![0](/public/images/blog/study-2/11.webp)
然后就可以上线了，大功告成<br>
**本篇文章可能不是那么的详细，有些地方我进行了简略，需要一定的部署经验，我就当做是一个个人参考笔记吧**
<br>
**说实话，我在进行踩坑的时候，心里面确实十分的浮躁，为什么就不能顺顺利利？在学习的时候，就是要放平心态，大佬是踩坑踩出来的！**
