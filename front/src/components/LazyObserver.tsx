import axios from "axios";
import React from "react";

interface Props {
    className?: string;
}

interface UserItem {
    completed: boolean;
    id: number;
    title: string;
    userId: number;
}
const LazyObserver: React.FC<Props> = ({ className }) => {
    const [items, setItems] = React.useState<UserItem[]>([]);
    const [page, setPage] = React.useState(1);
    const [hasMore, setHasMore] = React.useState(false);
    const lastElement = React.useRef<HTMLDivElement>(null);
    const observer = React.useRef<IntersectionObserver | null>(null);

    React.useEffect(() => {
        const fetchItems = async () => {
            try {
                const { data } = await axios.get("https://jsonplaceholder.typicode.com/todos", {
                    params: {
                        _limit: 20,
                        _page: page,
                    },
                });

                setItems((prevItems) => [...prevItems, ...data]);

                setHasMore(data.length > 0);
            } catch (error) {
                console.error("Error fetching items:", error);
            }
        };

        fetchItems();
    }, [page]);

    React.useEffect(() => {
        // Если сервер уже вернул всё, перерендер и IntersectionObserver даже не создаётся.
        if (!hasMore) return;
        console.log("useEffect");

        //👇Это функция, которую вызывает IntersectionObserver, когда наблюдаемый элемент (например, последний в списке) попадает в зону видимости.
        function callback(entries: IntersectionObserverEntry[]) {
            if (entries[0].isIntersecting) {
                setPage((prev) => prev + 1);
            }
        }
        //🧹  отключаем старого наблюдателя, чтобы не следил за лишними элементами.
        if (observer.current) observer.current.disconnect();
        //🛠️ Создаём новый IntersectionObserver с нашим callback-ом.
        observer.current = new IntersectionObserver(callback);

        //👀 указываем за каким эл наблюдаем
        observer.current.observe(lastElement.current as Element);

        return () => {
            if (observer.current) observer.current.disconnect();
        };
    }, [hasMore]);

    if (items.length === 0) return <div>Загрузка...</div>;

    return (
        <section className="lazyLoading grid gap-2">
            {items.map((item) => (
                <div key={item.id + item.title} className="p-2 border ">
                    {item.id} {item.title}
                </div>
            ))}
            <div ref={lastElement}>последний элемент</div>
        </section>
    );
};
export default LazyObserver;
