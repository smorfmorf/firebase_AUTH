import clsx from "clsx";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../store/slice/cardSlice";
import { RootState } from "../store/store";

interface Props {
    className?: string;
}

export const Categories: React.FC<Props> = ({ className }) => {
    const dispatch = useDispatch();

    const categories = ["Все", "Alpha", "Meff", "Гашиш"];
    const { categoryId } = useSelector((state: RootState) => state.cardSlice);

    function onChangeCategory(id: number) {
        dispatch(setCategory(id));
    }

    return (
        <ul className="flex gap-1 p-1 bg-gray-200 rounded-2xl ">
            {categories.map((el, idx) => (
                <li
                    key={idx}
                    onClick={() => onChangeCategory(idx)}
                    className={clsx(
                        "flex items-center h-11 font-bold px-5 cursor-pointer rounded-2xl",
                        categoryId === idx && "bg-gradient-to-r from-gray-200 to-gray-400  shadow-black shadow-md",
                    )}>
                    <button>{el}</button>
                </li>
            ))}
        </ul>
    );
};
