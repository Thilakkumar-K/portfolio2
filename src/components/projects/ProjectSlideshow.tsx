'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';

interface ProjectSlideshowProps {
  images: string[];
  dataAiHint: string;
}

export default function ProjectSlideshow({ images, dataAiHint }: ProjectSlideshowProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  React.useEffect(() => {
    if (!emblaApi) return;

    const autoplay = () => {
      if (emblaApi) {
        emblaApi.scrollNext();
      }
    };

    const timer = setInterval(autoplay, 5000);

    // Stop on interaction
    emblaApi.on('pointerDown', () => clearInterval(timer));
    emblaApi.on('select', () => {
       clearInterval(timer);
       const newTimer = setInterval(autoplay, 5000);
       // Clear the new timer when component unmounts
       return () => clearInterval(newTimer);
    });

    return () => clearInterval(timer);
  }, [emblaApi]);

  return (
    <Carousel className="w-full" opts={{ loop: true }}>
      <CarouselContent>
        {images.map((src, index) => (
          <CarouselItem key={index}>
            <div className="aspect-video relative rounded-lg overflow-hidden border border-border/50">
              <Image
                src={src}
                alt={`Project image ${index + 1}`}
                fill
                className="object-cover"
                data-ai-hint={dataAiHint}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
    </Carousel>
  );
}
