import { Component, AfterViewInit } from '@angular/core';
import AOS from 'aos';
import 'aos/dist/aos.css';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements AfterViewInit {

  ngAfterViewInit(): void {
    // ✅ Initialize Animate On Scroll
    AOS.init({
      duration: 800,
      once: true
    });

    // ✅ Counter animation
    const counters = document.querySelectorAll('.counter');

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target as HTMLElement;
          const target = +counter.getAttribute('data-target')!;
          let count = 0;
          const step = Math.max(1, target / 100); // smoother animation

          const updateCount = () => {
            count += step;
            if (count < target) {
              counter.innerText = Math.ceil(count).toString();
              requestAnimationFrame(updateCount);
            } else {
              counter.innerText = target.toLocaleString();
            }
          };

          updateCount();
          obs.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }
}
