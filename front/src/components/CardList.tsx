import React from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { Card } from "../store/slice/cardSlice";
import { CardItem } from "./CardItem";

interface Props {
    className?: string;
    items: Card[];
}
export const CardList: React.FC<Props> = ({ className, items }) => {
    const [animate] = useAutoAnimate();

    return (
        <div ref={animate} className="grid grid-cols-4 gap-10">
            {items.map((item) => (
                <CardItem key={item.id} {...item} />
            ))}
        </div>
    );
};
