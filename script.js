// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 图片加载错误处理
    const hanliImage = document.getElementById('hanli-image');
    hanliImage.addEventListener('error', function() {
        this.src = 'https://picsum.photos/400/600';
    });
    
    // 卷轴展开动画
    const scrollContent = document.querySelector('.scroll-content');
    scrollContent.style.opacity = '0';
    scrollContent.style.transform = 'translateY(20px)';
    scrollContent.style.transition = 'opacity 1s ease, transform 1s ease';
    
    setTimeout(function() {
        scrollContent.style.opacity = '1';
        scrollContent.style.transform = 'translateY(0)';
    }, 300);
    
    // 功法卡片悬停效果增强
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
            this.style.borderLeftColor = '#8b4513';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
            this.style.borderLeftColor = '#d3b683';
        });
    });
    
    // 实现滚动监听，为元素添加进入视图时的动画
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 为各个区域添加初始状态和观察
    const sections = document.querySelectorAll('.info-section, .biography-section, .character-section, .skills-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
});