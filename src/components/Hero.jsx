import { Box, Flex, useBreakpointValue } from '@chakra-ui/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Form from './Form';

import bg1 from '../assets/carrossel1.png';
import bg2 from '../assets/carrossel2.png';
import bg3 from '../assets/carrossel3.png';

const images = [bg1, bg2, bg3];

export default function Hero() {
  const showNavigation = useBreakpointValue({ base: false, md: true });

  return (
    <Box id="hero" position="relative" w="100%" h="100vh" overflow="hidden">
      {/* Carrossel */}
      <Swiper
        className="hero-swiper"
        modules={[Navigation, Pagination, Autoplay]}
        navigation={showNavigation}
        pagination={{ clickable: true }}
        loop
        autoplay={{ delay: 8000, disableOnInteraction: false }}
        slidesPerView={1}
        speed={1000}
        style={{
          width: '100%',
          height: '100%',
          '--swiper-navigation-color': '#ffffff',
          '--swiper-pagination-color': '#f68706',
          '--swiper-pagination-bullet-inactive-color': '#ffffff',
          '--swiper-navigation-size': '15px',
          '--swiper-pagination-bullet-size': '15px',
        }}
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <Box
              w="100%"
              h="100vh"
              bgImage={`url(${img})`}
              bgSize="cover"
              bgPos="center"
              position="relative"
            >
              <Box
                position="absolute"
                top={0}
                left={0}
                w="100%"
                h="100%"
                bg="blackAlpha.600"
                zIndex={1}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Form sobreposto */}
      <Flex
        position="absolute"
        top={0}
        left={0}
        w="100%"
        h="100%"
        zIndex={2}
        px={{ base: 4, md: 16 }}
        align="center"
        justify="center"
        overflow="hidden"
        pointerEvents="none" // deixa passar os cliques
      >
        <Box pointerEvents="auto">
          <Form />
        </Box>
      </Flex>
    </Box>
  );
}
