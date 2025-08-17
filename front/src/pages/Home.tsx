import React, { useEffect } from "react";
import { RootState, useAppDispatch } from "../store/store";
import { fetchCard } from "../store/slice/cardSlice";
import { MySwiper } from "../components/MySwiper";
import { Link } from "react-router-dom";
import { Categories } from "../components/Categories";
import { useSelector } from "react-redux";
import { CardList } from "../components/CardList";

interface Props {
    className?: string;
}
interface SortItem {
    name: string;
    sortProperty: string;
}
export const Home: React.FC<Props> = ({ className }) => {
    const { items, loading, categoryId, searchValue } = useSelector((state: RootState) => state.cardSlice);
    const dispatch = useAppDispatch();

    // если нету категории то пустая строка передается и получается все товары
    const category = categoryId > 0 ? `&category=${categoryId}` : "";
    const search = searchValue ? `*${searchValue}*` : "*";

    const list: SortItem[] = [
        { name: "По названию", sortProperty: "title" },
        { name: "По цене (дешевые)", sortProperty: "price" },
        { name: "По цене (дорогие)", sortProperty: "-price" },
    ];

    const [sortType, setSortType] = React.useState<SortItem>({
        name: "По названию",
        sortProperty: "name",
    });

    useEffect(() => {
        dispatch(
            fetchCard({
                sortBy: sortType.sortProperty,
                category: category,
                title: search,
            }),
        );
    }, [sortType, category, searchValue]);

    if (items.length === 0)
        return (
            <div className="grid justify-items-center gap-10  ">
                <h1 className="font-bold text-3xl ">Ничего не найдено</h1>
                <img src="/package-icon.png" className="cursor-pointer hover:-translate-y-2" />
            </div>
        );

    return (
        <div>
            <MySwiper />

            <div className="my-5 flex items-center justify-between">
                <Link to="observer">
                    <h2 className="text-3xl font-bold">Все товары (Observer)</h2>
                </Link>

                <div className="flex items-center gap-4">
                    <Categories />

                    <select
                        className="border py-2 px-3 rounded-t-2xl outline-none "
                        value={sortType.sortProperty}
                        onChange={(e) =>
                            setSortType(list.find((item) => item.sortProperty === e.target.value) || sortType)
                        }>
                        {list.map((item) => (
                            <option key={item.name} value={item.sortProperty}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <CardList items={items} />
        </div>
    );
};
