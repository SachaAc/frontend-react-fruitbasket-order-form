import React from "react";
import './App.css';
import {useForm} from 'react-hook-form';


function App() {

    const [strawberry, setStrawberry] = React.useState(0);
    const [banana, setBanana] = React.useState(0);
    const [apple, setApple] = React.useState(0);
    const [kiwi, setKiwi] = React.useState(0);

    const {register, handleSubmit} = useForm();

    function handleFormSubmit(data) {
        console.log(data);
    }


    return (
        <>
        <h1>Fruitmand bezorgservice</h1>
        <p>Bananen 🍌
            <button type="button" onClick={() => setBanana(banana - 1)}></button>
            {banana}
            <button type="button" onClick={() => setBanana(banana + 1)}></button>
        </p>
        <p>Aardbeien 🍓
            <button type="button" onClick={() => setStrawberry(strawberry - 1)}></button>
            {strawberry}
            <button type="button" onClick={() => setStrawberry(strawberry + 1)}></button>
        </p>
        <p>Appels 🍏
            <button type="button" onClick={() => setApple(apple - 1)}></button>
            {apple}
            <button type="button" onClick={() => setApple(apple + 1)}></button>
        </p>
        <p>Kiwis 🥝
            <button type="button" onClick={() => setKiwi(kiwi - 1)}></button>
            {kiwi}
            <button type="button" onClick={() => setKiwi(kiwi + 1)}></button>
        </p>
        <button type="button" onClick={() => {
            setKiwi(0);
            setApple(0);
            setStrawberry(0);
            setBanana(0)
        }}>
            Reset
        </button>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
            <label htmlFor="firstname">Voornaam
                <input type="text" id="firstname" {...register("firstname")} /></label>

            <label htmlFor="lastname">Achternaam
                <input type="text" id="lastname" {...register("lastname")} /></label>

            <label htmlFor="age">Leeftijd
                <input type="number" id="age" {...register("age")} /></label>

            <label htmlFor="postcode">Postcode
                <input type="number" id="postcode" {...register("postcode")} /> </label>

            <label htmlFor="deliveryfrequency">Bezorgfrequentie
                <select type="text" id="deliveryfrequency" {...register("deliveryfrequency")}>
                    <option type="text">Iedere week</option>
                    <option type="text">Om de week</option>
                <option type="text">Iedere maand</option>
        </select>
        </label>

    <label htmlFor="deliveryoptions">
        <input type="radio" id="deliveryoptions" {...register("deliveryoptions")} checked/> Overdag
        <input type="radio" id="deliveryoptions" {...register("deliveryoptions")} /> 's Avonds</label>

    <label htmlFor="remarks">Opmerking
        <textarea rows="4" cols="40" id="remarks" {...register("remarks")}> </textarea> </label>

    <label htmlFor="conditions">
        <input id="conditions" {...register("conditions")} type="checkbox"/>Ik ga akkoord met de voorwaarden
    </label>

    <button type="submit">Verzend</button>
</form>
</>
)
    ;
}

export default App
