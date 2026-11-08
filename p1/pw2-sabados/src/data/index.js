import indexPageData from './pages/indexPage.js';
import getSprites from './pages/pokeApi.js';
const getPageContext = async (pagePath)=>{
    console.log("getPageContext Invoked:", pagePath);
    let context = {};
    switch (pagePath){
        case "/index.html":
            const sprites = await getSprites('pikachu');
            context = {
                ...context,
                ...indexPageData,
                pokeSprites: sprites
            };
            break;
    }

    console.log("getPageContext Context:", JSON.stringify(context, null, 2));
    return context;
}

export default getPageContext;