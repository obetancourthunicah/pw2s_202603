const getPokemonApi = async (nameOrId) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
    if (!response.ok) {
        throw new Error(`PokéAPI request for "${nameOrId}" failed: ${response.status} ${response.statusText}`);
    }
    return response.json();
}

const getPokemonSprites = ( data ) => {
    let sprites = data.sprites;

    let finalSprites = [];
    sprites["front_default"] ? finalSprites.push(sprites["front_default"]): ()=>{};
    sprites["back_default"] ? finalSprites.push(sprites["back_default"]): ()=>{};
    sprites["front_female"] ? finalSprites.push(sprites["front_female"]): ()=>{};
    sprites["back_female"] ? finalSprites.push(sprites["back_female"]): ()=>{};
    sprites["front_shiny"] ? finalSprites.push(sprites["front_shiny"]): ()=>{};
    sprites["back_shiny"] ? finalSprites.push(sprites["back_shiny"]): ()=>{};
    return finalSprites
}

const getSprites = async (name = "ditto")=>{
    let apiData = await getPokemonApi(name);
    return getPokemonSprites(apiData);
}

export default getSprites;