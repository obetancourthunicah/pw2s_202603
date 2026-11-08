import { test } from 'node:test';
import assert from 'node:assert/strict';
import getPageContext from '../src/data/index.js';
import getSprites from '../src/data/pages/pokeApi.js';

const spriteData = {
    sprites: {
        front_default: 'front.png',
        back_default: 'back.png',
        front_female: null,
        back_female: null,
        front_shiny: 'front-shiny.png',
        back_shiny: 'back-shiny.png',
    },
};

test('loads and filters sprite URLs into the index page context', async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', async () => ({
        ok: true,
        json: async () => spriteData,
    }));

    const context = await getPageContext('/index.html');

    assert.equal(fetch.mock.calls[0].arguments[0], 'https://pokeapi.co/api/v2/pokemon/pikachu');
    assert.deepEqual(context.pokeSprites, ['front.png', 'back.png', 'front-shiny.png', 'back-shiny.png']);
    assert.ok(context.pricingCards.length > 0);
});

test('uses ditto by default', async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', async () => ({
        ok: true,
        json: async () => spriteData,
    }));

    await getSprites();
    assert.equal(fetch.mock.calls[0].arguments[0], 'https://pokeapi.co/api/v2/pokemon/ditto');
});

test('does not fetch sprites for other pages', async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch');

    assert.deepEqual(await getPageContext('/prod1.html'), {});
    assert.equal(fetch.mock.callCount(), 0);
});

test('propagates HTTP and network errors', async (t) => {
    const fetch = t.mock.method(globalThis, 'fetch', async () => ({
        ok: false,
        status: 404,
        statusText: 'Not Found',
    }));
    await assert.rejects(getPageContext('/index.html'), /pikachu.*404 Not Found/);

    fetch.mock.mockImplementation(async () => {
        throw new Error('network unavailable');
    });
    await assert.rejects(getPageContext('/index.html'), /network unavailable/);
});
