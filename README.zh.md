# 🌸 Mizuki  
![Node.js >= 20](https://img.shields.io/badge/node.js-%3E%3D20-brightgreen) 
![pnpm >= 9](https://img.shields.io/badge/pnpm-%3E%3D9-blue) 
![Astro](https://img.shields.io/badge/Astro-5.15.3-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)


# 🎨 修改
-此项目基于(https://github.com/matsuzaka-yuki/Mizuki)瑞希大佬的项目，我修改了部分界面。动画界面：我新增了一个删选动能，comment?: boolean;是否有评论，如果为true，点击评论按钮后可筛选出有评论的动画，还有commentSlug?: string;这是动画评论的路径，你可以为动画写一篇评论的markdown文章，放在Mizuki\src\content\posts\anime路径下，并在数据文件.ts。中引用文章文件夹commentSlug: "attack-on-titan",文章中的文字会计入总的字数和文章数，也就是把博客的文章逻辑搬到了动画页面，你可以给你喜欢的动漫写评价！！！

<table>
  <tr>
    <td><img alt="" src="docs/image/1.webp"></td>
    <td><img alt="" src="docs/image/2.webp"></td>
    <td><img alt="" src="docs/image/3.webp"></td>
  <tr>
  </table>