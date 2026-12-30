/* ==========================================================
 * 第二部分：新闻列表数据的 JSON 结构描述（作业要求 2）
 * 文件：js/news.js
 * ----------------------------------------------------------
 * 一、新闻列表 JSON 结构说明（仿照西北大学官网“西大要闻”）
 *
 * 整个新闻列表是一个对象，包含：
 *   code    状态码：200 表示请求成功
 *   message 提示信息
 *   total   新闻总条数
 *   data    新闻数组，每一项是一条新闻对象，字段如下：
 *
 *   {
 *     "id":      新闻编号（数字，唯一标识）
 *     "title":   新闻标题（字符串）
 *     "summary": 新闻摘要（字符串，首页列表里展示的一段简介）
 *     "date":    发布日期（字符串，格式 YYYY-MM-DD）
 *     "url":     新闻详情链接（字符串，点击标题跳转的地址）
 *   }
 *
 * 二、对应的 JSON 示例：
 *
 * {
 *   "code": 200,
 *   "message": "success",
 *   "total": 6,
 *   "data": [
 *     {
 *       "id": 1,
 *       "title": "西北大学第八届丝绸之路青年学者论坛举行",
 *       "summary": "12月21日至23日，西北大学第八届丝绸之路青年学者论坛举行，来自全球18个国家和地区的优秀青年学者参加论坛系列活动。",
 *       "date": "2026-12-24",
 *       "url": "https://www.nwu.edu.cn/info/1197/23410.htm"
 *     },
 *     {
 *       "id": 2,
 *       "title": "我校牵头的彭桓武高能基础理论研究中心项目再获国家基金委资助",
 *       "summary": "由我校联合中国科学技术大学共同申报的项目获国家自然科学基金委延续资助，直接经费900万元。",
 *       "date": "2026-12-29",
 *       "url": "https://www.nwu.edu.cn/info/1197/23460.htm"
 *     }
 *   ]
 * }
 * ========================================================== */

/* ==========================================================
 * 第三部分：新闻列表实现代码（作业要求 3）
 * 使用 XHR（XMLHttpRequest）方式查询新闻数据，并对主要功能写注释
 * ========================================================== */

(function () {
    /* ---------- 1. 本地模拟新闻 JSON 数据 ----------
     * 真实项目中这一段数据由后端接口返回；这里用本地数组模拟，
     * 后面通过 XHR 读取本地 news.json 文件，保持 XHR 调用方式不变。
     * 字段含义见文件开头的 JSON 结构描述。
     */
    var mockNews = {
        code: 200,
        message: "success",
        total: 6,
        data: [
            {
                id: 1,
                title: "西北大学第八届丝绸之路青年学者论坛举行",
                summary: "12月21日至23日，西北大学第八届丝绸之路青年学者论坛举行。校长孙庆伟出席开幕式并讲话，来自全球18个国家和地区的优秀青年学者参加论坛系列活动。",
                date: "2026-12-24",
                url: "https://www.nwu.edu.cn/info/1197/23410.htm"
            },
            {
                id: 2,
                title: "我校牵头的彭桓武高能基础理论研究中心项目再获国家基金委资助",
                summary: "由我校联合中国科学技术大学共同申报的“彭桓武高能基础理论研究中心项目”获国家自然科学基金委延续资助，直接经费900万元。",
                date: "2026-12-29",
                url: "https://www.nwu.edu.cn/info/1197/23460.htm"
            },
            {
                id: 3,
                title: "美术服务文化强国建设主题研讨会暨《美术》杂志首届学术年会在我校举行",
                summary: "12月25日，由中国美术家协会、陕西省文联指导，《美术》杂志社和我校主办的主题研讨会在我校长安校区开幕。",
                date: "2026-12-27",
                url: "https://www.nwu.edu.cn/info/1197/23439.htm"
            },
            {
                id: 4,
                title: "陕西省第八届丝绸之路青年学者论坛在我校开幕",
                summary: "12月22日，陕西省第八届丝绸之路青年学者论坛在西北大学开幕，与会专家学者围绕人才培养、学科建设等展开交流。",
                date: "2026-12-23",
                url: "https://www.nwu.edu.cn/info/1197/23399.htm"
            },
            {
                id: 5,
                title: "学校举行2025-2026学年优秀学生表彰暨颁奖典礼",
                summary: "学校举行2025-2026学年优秀学生表彰暨颁奖典礼，表彰一批在学业、科研、社会实践等方面表现突出的先进个人与集体。",
                date: "2026-12-21",
                url: "https://www.nwu.edu.cn/info/1197/23364.htm"
            },
            {
                id: 6,
                title: "我校主办地球与行星科学前沿及学科发展战略论坛",
                summary: "我校主办地球与行星科学前沿及学科发展战略论坛，与会专家围绕地球科学前沿问题与学科发展战略进行研讨。",
                date: "2026-12-19",
                url: "https://www.nwu.edu.cn/info/1197/23339.htm"
            }
        ]
    };

    /* ---------- 2. 获取新闻列表容器 ---------- */
    var newsListBox = document.getElementById("newsList");

    /* ---------- 3. 渲染新闻列表到页面 ----------
     * 接收后端返回的新闻数组，逐条创建 <li> 条目插入列表。
     */
    function renderNews(list) {
        newsListBox.innerHTML = ""; // 先清空“加载中”提示

        list.forEach(function (news) {
            var li = document.createElement("li");

            // 标题：包一层 <a>，点击跳转到新闻详情页
            var a = document.createElement("a");
            a.className = "news-item-title";
            a.href = news.url;
            a.target = "_blank";
            a.innerText = news.title;

            // 日期：单独放在右侧展示
            var span = document.createElement("span");
            span.className = "news-item-date";
            span.innerText = news.date;

            li.appendChild(a);
            li.appendChild(span);
            newsListBox.appendChild(li);
        });
    }

    /* ---------- 4. 用 XHR 方式查询新闻数据 ----------
     * 步骤：创建 XMLHttpRequest 对象 → 打开请求地址 →
     *       监听 onreadystatechange → 发送请求 → 解析 JSON 渲染。
     */
    function loadNewsByXHR() {
        // 4.1 创建 XHR 对象
        var xhr = new XMLHttpRequest();

        // 4.2 配置请求：GET 方式读取本地 news.json，true 表示异步请求
        xhr.open("GET", "js/news.json", true);

        // 4.3 监听请求状态变化
        xhr.onreadystatechange = function () {
            // readyState === 4 表示请求已完成；status === 200 表示成功
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    // 解析后端返回的 JSON 字符串为对象
                    var res = JSON.parse(xhr.responseText);

                    // code 为 200 表示数据正常，渲染列表
                    if (res.code === 200) {
                        renderNews(res.data);
                    } else {
                        newsListBox.innerText = "新闻数据返回异常：" + res.message;
                    }
                } else {
                    renderFallback(); // 失败兜底：使用内置数据渲染
                }
            }
        };

        // 4.3.1 监听网络异常（file:// 协议下 XHR 被浏览器拦截时触发）
        xhr.onerror = function () {
            renderFallback();
        };

        // 4.4 发送请求
        xhr.send();
    }

    /* ---------- 5. 兜底：若本地 news.json 读取失败（如直接双击打开 HTML），
     *             则直接使用内置 mockNews 渲染，保证页面可正常演示。
     * 真实环境中可删除本段，只保留 XHR 请求后端接口即可。
     */
    function renderFallback() {
        renderNews(mockNews.data);
    }

    /* ---------- 6. 初始化：发起 XHR 请求 ---------- */
    // 说明：通过本地服务器（http:// 开头）打开页面时，XHR 可正常读取 js/news.json；
    //       若直接双击 HTML（file:// 协议）浏览器会拦截本地 XHR，
    //       此时 XHR 的 onerror/失败分支会自动使用内置 mockNews 兜底渲染，页面仍可演示。
    loadNewsByXHR();
})();
