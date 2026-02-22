// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  console.log("博客页面加载完成！");

  // 1. 返回顶部按钮功能（优化版）
  const backToTopBtn = document.getElementById('backToTopBtn');
  
  // 监听滚动事件
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // 点击返回顶部（平滑滚动）
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // 2. 文章链接交互（增强提示）
  const articleLinks = document.querySelectorAll('.article-title a');
  articleLinks.forEach(link => {
    // 未发布文章提示
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href') === '#') {
        e.preventDefault(); // 阻止默认跳转
        // 更友好的提示（替代alert）
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.padding = '10px 20px';
        notification.style.backgroundColor = '#f87171';
        notification.style.color = 'white';
        notification.style.borderRadius = '4px';
        notification.style.zIndex = '9999';
        notification.innerText = '这篇文章还未发布，敬请期待！';
        document.body.appendChild(notification);
        
        // 3秒后移除提示
        setTimeout(() => {
          notification.remove();
        }, 3000);
      } else {
        // 控制台日志（方便调试）
        console.log(`正在打开文章：${this.innerText}`);
      }
    });

    // 鼠标悬停效果（可选）
    link.addEventListener('mouseenter', function() {
      this.style.textDecoration = 'underline';
      this.style.textDecorationColor = 'var(--primary-color)';
    });

    link.addEventListener('mouseleave', function() {
      this.style.textDecoration = 'none';
    });
  });

  // 3. 平滑滚动（所有锚点链接）
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // 排除文章链接的#
      if (this.getAttribute('href') !== '#') {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // 4. 页面加载动画（可选，增强体验）
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});