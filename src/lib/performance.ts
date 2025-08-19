// Performance optimization utilities

// Debounce function to limit function calls
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle function to limit function execution frequency
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Intersection Observer utility for lazy loading
export function createIntersectionObserver(
  callback: IntersectionObserverCallback,
  options: IntersectionObserverInit = {}
): IntersectionObserver {
  const defaultOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  };
  
  return new IntersectionObserver(callback, defaultOptions);
}

// Performance monitoring utility
export function measurePerformance(name: string, fn: () => void): void {
  if (process.env.NODE_ENV === 'development') {
    const start = performance.now();
    fn();
    const end = performance.now();
    console.log(`${name} took ${end - start} milliseconds`);
  } else {
    fn();
  }
}

// Memory cleanup utility
export function cleanupGSAPAnimations(): void {
  // Kill all GSAP animations
  gsap.killTweensOf("*");
  
  // Kill all ScrollTriggers
  ScrollTrigger.killAll();
  
  // Clear all GSAP contexts
  gsap.context.clear();
}

// Optimized scroll handler
export function createOptimizedScrollHandler(
  handler: (event: Event) => void,
  throttleMs: number = 16 // ~60fps
): (event: Event) => void {
  return throttle(handler, throttleMs);
}

// Image lazy loading utility
export function lazyLoadImage(img: HTMLImageElement, src: string): void {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        img.src = src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });
  
  observer.observe(img);
}

// Component preloading utility
export function preloadComponent(componentPath: string): Promise<any> {
  return import(componentPath);
}

// Performance budget checker
export function checkPerformanceBudget(metric: string, value: number, budget: number): boolean {
  const isWithinBudget = value <= budget;
  
  if (!isWithinBudget && process.env.NODE_ENV === 'development') {
    console.warn(`Performance budget exceeded for ${metric}: ${value}ms (budget: ${budget}ms)`);
  }
  
  return isWithinBudget;
}
