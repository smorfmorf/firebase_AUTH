import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import React, { FormEvent } from "react";
import { authFirebase } from "../firebase";
import { useNavigate } from "react-router-dom";

interface Props {
    className?: string;
}

const signAccount = {
    email: "",
    password: "",
    copyPassword: "",
    error: false,
};

export const Register: React.FC<Props> = ({ className }) => {
    const [sign, setSign] = React.useState(signAccount);
    const navigate = useNavigate();

    async function register(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sign.password !== sign.copyPassword) {
            return setSign({ ...sign, error: true });
        }
        try {
            const userCreate = await createUserWithEmailAndPassword(authFirebase, sign.email, sign.password);
            console.log("userCreate: ", userCreate);
            setSign(signAccount);
            navigate("/login");
        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div className={className}>
            <form onSubmit={register}>
                <h2>Create account</h2>
                <input
                    value={sign.email}
                    onChange={(event) => setSign({ ...sign, email: event.target.value })}
                    type="email"
                    placeholder="Введите Email"
                />
                <input
                    value={sign.password}
                    onChange={(event) => setSign({ ...sign, password: event.target.value })}
                    type="password"
                    placeholder="Введите пароль"
                />
                <input
                    value={sign.copyPassword}
                    onChange={(event) => setSign({ ...sign, copyPassword: event.target.value })}
                    type="password"
                    placeholder="Повторите пароль"
                />

                <button type="submit">Зарегистрироваться</button>

                {sign.error && <p style={{ color: "red" }}>Пароли не совпадают</p>}
            </form>
        </div>
    );
};

export const Login: React.FC<Props> = ({ className }) => {
    const [sign, setSign] = React.useState(signAccount);
    const navigate = useNavigate();

    async function login(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const userCreate = await signInWithEmailAndPassword(authFirebase, sign.email, sign.password);
            console.log("userCreate: ", userCreate);
            setSign(signAccount);
            navigate("/");
        } catch (err) {
            console.log("Акаунт не найден");
        }
    }

    return (
        <div className={className}>
            <form onSubmit={login}>
                <h2>Login in account</h2>
                <input
                    value={sign.email}
                    onChange={(event) => setSign({ ...sign, email: event.target.value })}
                    type="email"
                    placeholder="Введите Email"
                />
                <input
                    value={sign.password}
                    onChange={(event) => setSign({ ...sign, password: event.target.value })}
                    type="password"
                    placeholder="Введите пароль"
                />
                <button type="submit">Войти</button>
                {sign.error && <p style={{ color: "red" }}>Ошибка авторизации</p>}
            </form>
        </div>
    );
};
