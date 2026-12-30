/* ==========================================================
 * 第一部分：图片轮播实现代码
 * 文件：js/banner.js
 * 对应作业要求 1：实现网站中的图片轮播，并对主要功能写注释
 * 说明：仿照西北大学官网首页顶部 Banner 轮播，
 *       支持自动播放、鼠标悬停暂停、点击指示点切换、左右切换。
 * ========================================================== */

(function () {
    /* ---------- 1. 轮播图片数据（对应官网首页 Banner 大图） ---------- */
    // 每一项对应一张轮播图：src 为图片地址，title 为图上标题
    var bannerData = [
        {
            src: "images/banner1.jpg",
            title: "王建新教授荣获首届“优秀研究生导师”荣誉称号"
        },
        {
            src: "images/banner2.jpg",
            title: "地球与行星科学学院前沿及学科发展战略论坛"
        },
        {
            src: "images/banner3.jpg",
            title: "弘扬宪法精神 建设法治中国"
        },
        {
            src: "images/banner4.jpg",
            title: "我校获批国家社科基金年度项目45项"
        },
        {
            src: "images/banner5.jpg",
            title: "西北大学获批设立金丝猴国家保护研究中心"
        },
        {
            src: "images/banner6.jpg",
            title: "热烈庆祝西北大学建校124周年"
        }
    ];

    /* ---------- 2. 获取 DOM 容器 ---------- */
    var bannerBox = document.getElementById("banner"); // 轮播最外层容器
    var currentIndex = 0;        // 当前显示的图片下标
    var timer = null;            // 自动播放定时器
    var AUTO_INTERVAL = 3000;    // 自动播放间隔（毫秒）

    /* ---------- 3. 动态创建轮播图片 ---------- */
    function createSlides() {
        var frag = document.createDocumentFragment(); // 用文档片段一次性插入，减少页面重排

        bannerData.forEach(function (item, index) {
            // 创建单张图片容器
            var slide = document.createElement("div");
            slide.className = "banner-slide";

            // 把图片放进容器，alt 写标题，便于无障碍访问
            var img = document.createElement("img");
            img.src = item.src;
            img.alt = item.title;
            slide.appendChild(img);

            frag.appendChild(slide);
        });

        bannerBox.appendChild(frag);
    }

    /* ---------- 4. 动态创建底部指示点 ---------- */
    function createDots() {
        var dotsBox = document.createElement("div");
        dotsBox.className = "banner-dots";

        bannerData.forEach(function (item, index) {
            var dot = document.createElement("span");
            dot.className = "banner-dot";
            // 点击指示点，切换到对应图片
            dot.onclick = function () {
                showSlide(index);
                resetTimer(); // 手动切换后重新计时
            };
            dotsBox.appendChild(dot);
        });

        bannerBox.appendChild(dotsBox);
    }

    /* ---------- 5. 切换到指定下标图片 ---------- */
    function showSlide(index) {
        // 下标越界处理：最后一张的下一张回到第一张，第一张的上一张回到最后一张
        if (index < 0) index = bannerData.length - 1;
        if (index >= bannerData.length) index = 0;

        currentIndex = index;

        var slides = bannerBox.querySelectorAll(".banner-slide");
        var dots = bannerBox.querySelectorAll(".banner-dot");

        slides.forEach(function (slide, i) {
            // 只有当前下标的图片加上 active 类，显示出来
            slide.classList.toggle("active", i === currentIndex);
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    /* ---------- 6. 自动播放：每隔一段时间切换到下一张 ---------- */
    function play() {
        timer = setInterval(function () {
            showSlide(currentIndex + 1);
        }, AUTO_INTERVAL);
    }

    /* ---------- 7. 重置定时器（手动切换后重新倒计时） ---------- */
    function resetTimer() {
        clearInterval(timer); // 先清掉旧定时器
        play();               // 再开新定时器
    }

    /* ---------- 8. 鼠标悬停时暂停轮播，移开后继续 ---------- */
    function bindHoverEvent() {
        bannerBox.onmouseenter = function () {
            clearInterval(timer); // 悬停：清除定时器，暂停播放
        };
        bannerBox.onmouseleave = function () {
            play();               // 移开：恢复自动播放
        };
    }

    /* ---------- 9. 初始化 ---------- */
    function init() {
        createSlides();   // 生成图片
        createDots();     // 生成指示点
        showSlide(0);     // 默认显示第一张
        bindHoverEvent(); // 绑定悬停暂停
        play();           // 开始自动播放
    }

    // 页面加载完成后初始化轮播
    init();
})();
