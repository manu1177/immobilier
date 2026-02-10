import { Component, Input, ViewChild, ElementRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-slider-component',
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './slider-component.html',
  styleUrl: './slider-component.scss',
})
export class SliderComponent {

@Input() offres: any;
@ViewChild('swiperRef') swiperRef!: ElementRef;

slidePrev() {
  this.swiperRef.nativeElement.swiper.slidePrev();
}

slideNext() {
  this.swiperRef.nativeElement.swiper.slideNext();
}

// breakpoints pour le responsive de mon slider swiper
breakpoints = {
  0: {
    slidesPerView: 1,
  },
  768: {
    slidesPerView: 2,
  },
  1024: {
    slidesPerView: 3,
  },
};

}
