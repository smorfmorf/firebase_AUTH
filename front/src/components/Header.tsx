import { onAuthStateChanged, signOut } from "firebase/auth";
import React from "react";
import { authFirebase } from "../firebase";
import { Link } from "react-router-dom";
import { User } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { setSearchValue } from "../store/slice/cardSlice";
import { css } from "@emotion/react";

interface Props {
    className?: string;
}
const Header: React.FC<Props> = () => {
    const [user, setUser] = React.useState<User | null>(null);
    const [focused, setFocused] = React.useState(false);

    React.useEffect(() => {
        onAuthStateChanged(authFirebase, (user) => {
            if (user) {
                setUser(user);
            } else {
                setUser(null);
            }
        });
    }, []);
    function leave() {
        signOut(authFirebase);
    }

    const dispatch = useDispatch();
    const [value, setValue] = React.useState("");
    // Сохраняем ссылку на функцию чтобы функция не пересоздавалась каждый раз.
    const updateSearchValueDebounce = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        let timeOut;

        clearTimeout(timeOut);
        timeOut = setTimeout(() => {
            dispatch(setSearchValue(event.target.value));
        }, 300);
    }, []);

    function onChangeInput(event: React.ChangeEvent<HTMLInputElement>) {
        setValue(event.target.value);
        updateSearchValueDebounce(event);
    }

    return (
        <header
            css={css`
                color: green;
            `}
            className="sticky top-0 z-30 bg-white border-b border-b-slate-300 p-10 flex items-center justify-between gap-6">
            <Link to={"/"} className="flex items-center gap-4">
                <img src="/narko.svg" width={40} height={40} className="hover:opacity-80 transition hover:scale-105" />
                <div>
                    <h2 className="text-3xl font-bold uppercase">NarkoMaga</h2>
                    <p className="text-slate-400">Магазин наркотиков в СНГ</p>
                </div>
            </Link>

            {focused && <div className="fixed z-30 left-0 top-0 w-full h-full bg-black/50" />}
            <input
                type="text"
                className="relative z-30 flex-1 rounded-full px-4 py-2 bg-gray-200 outline-none"
                value={value}
                onChange={onChangeInput}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />

            <nav>
                <ul className="flex items-center gap-10">
                    <li className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black transition">
                        <img src="/cart.svg" />
                        <b>1205 руб.</b>
                    </li>
                    <li className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black transition">
                        <img src="/heart.svg" />
                        <span>Закладки</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-500 cursor-pointer hover:text-black transition">
                        <img src="/profile.svg" />
                        <Link to={user?.email ? "/profile" : "/login"}>{user?.email ? user.email : "Войти"}</Link>
                        <img onClick={leave} src="/close.svg" alt="" />
                    </li>
                </ul>
            </nav>
        </header>
    );
};
export default Header;
