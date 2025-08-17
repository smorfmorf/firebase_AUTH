import Header from "./components/Header";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "./store/store";
import styled from "@emotion/styled";

const Wrapper = styled.div<{ items?: any }>`
    background-color: white;
    max-width: 1280px;
    margin: 0 auto;
    margin-top: 56px;
    border-radius: 12px;
    box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
    height: ${(props) => (props.items.length > 0 ? "auto" : "90vh")};
`;
function App() {
    const { items } = useSelector((state: RootState) => state.cardSlice);

    return (
        <Wrapper items={items}>
            <Header />
            <main className="p-10">
                <Outlet />
            </main>
        </Wrapper>
    );
}

export default App;

//
