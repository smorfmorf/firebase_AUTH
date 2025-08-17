import React from "react";
import styled from "@emotion/styled";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

interface Props {
    className?: string;
}
const NavigatesContainer = styled.div`
    position: absolute;
    top: calc(50% - 30px);
    left: 0;
    right: 0;
    z-index: 10;

    display: flex;
    justify-content: space-between;
    width: 98%;
    margin: 0 auto;
`;

const Button = styled.button<{ direction?: string }>`
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;
    width: 60px;
    height: 60px;
    cursor: pointer;
    background: rgba(106, 114, 130, 0.5);
    transition: all 0.3s;

    &:hover {
        transform: translateX(${(props) => (props.direction === "next" ? "8px" : "-8px")});
        background: rgba(106, 114, 130, 0.7);
    }
    &:active {
        background: rgba(106, 114, 130, 0.9);
    }
`;

export const MySwiper: React.FC<Props> = ({ className }) => {
    return (
        <Swiper
            onSlideChange={() => {}}
            // loop={true}
            modules={[Navigation, Pagination, Autoplay, A11y, EffectFade]}
            effect="fade"
            allowTouchMove={false} // перелистывание мышкой
            navigation={{
                nextEl: ".swiper-next", // селектор кнопки "Далее"
                prevEl: ".swiper-prev", // селектор кнопки "Назад"
            }} // Включите навигацию (стрелки)
            // pagination={{ clickable: true }} // Включите пагинацию (точки)
            autoplay={{
                delay: 5000, // Время между слайдами в миллисекундах
                disableOnInteraction: false, // Продолжайте автовоспроизведение после взаимодействия с слайдером
            }}
            spaceBetween={20}
            slidesPerView={1}
            onSwiper={(swiper: any) => console.log("init: ", swiper)}>
            <SwiperSlide>
                <img className="w-full rounded-2xl shadow-sm shadow-black" src="link2.webp" />
            </SwiperSlide>

            <SwiperSlide>
                <img className="w-full rounded-2xl shadow-sm shadow-black" src="link.webp" />
            </SwiperSlide>

            <NavigatesContainer>
                <Button direction="prev" className="swiper-prev">
                    <img src="/arrowSwiper.svg" className="rotate-180 w-[20px] " />
                </Button>
                <Button direction="next" className="swiper-next ">
                    <img src="/arrowSwiper.svg" className="w-[20px] opacity-100" />
                </Button>
            </NavigatesContainer>
        </Swiper>
    );
};
