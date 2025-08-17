import React from "react";

interface Props {
    className?: string;
    category: number;
    id: number;
    title: string;
    price: number;
    imageUrl: string;
}

export const CardItem: React.FC<Props> = ({ className, title, imageUrl, price, id, category }) => {
    return (
        <article className="flex flex-col justify-between p-6 border border-gray-300 bg-slate-200 shadow-lg shadow-black rounded- hover:-translate-y-2 transition cursor-pointer hover:shadow-red-500">
            <img src={`/narko/${imageUrl}`} alt="" />
            <p className="my-2">{title}</p>

            <div className="flex items-center justify-between ">
                <div>
                    <p className="text-gray-400">Цена:</p>
                    <b className="ml-auto">от {price} руб.</b>
                </div>

                <button className="p-2 bg-black text-white cursor-pointer active:scale-105">Купить</button>
            </div>
        </article>
    );
};
