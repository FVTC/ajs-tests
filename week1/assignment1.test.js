
const test = require('node:test')
const assert = require('node:assert')

let utils
test('student file "list-utils.js" exists and exports required functions', () => {
    try {
        utils = require('./list-utils') // this will run in the student repo
    } catch (err) {
        assert.fail(
            'Could not require "./list-utils".\n' +
            'Did you name the file exactly "list-utils.js" in the project root\n' +
            'and export your functions with module.exports?'
        )
    }

    const expectedFns = [
        'filterByCategory',
        'filterByMinRating',
        'getFeatured',
        'sortByRating',
        'getAverageRating',
        'searchByTitle'
    ]

    for (const name of expectedFns) {
        assert.strictEqual(
            typeof utils[name],
            'function',
            `Expected "${name}" to be a function exported from list-utils.js`
        )
    }
})

const nearlyEqual = (a, b, epsilon = 0.0001) => Math.abs(a - b) < epsilon

// After the first test, utils should be set:
test('filterByCategory returns only movies in the given category (case-insensitive)', () => {
    const movies = require('./movies.json')
    const sciFi = utils.filterByCategory(movies, 'sci-fi')
    const titles = sciFi.map(m => m.title)

    assert.ok(Array.isArray(sciFi))
    assert.ok(sciFi.length > 0)
    assert.ok(titles.includes('The Matrix'))
    assert.ok(titles.includes('Star Wars: A New Hope'))
})

test('filterByMinRating returns movies with rating >= minRating', () => {
    const movies = require('./movies.json')
    const highRated = utils.filterByMinRating(movies, 4.5)
    assert.ok(highRated.length > 0)
    assert.ok(highRated.every(m => m.rating >= 4.5))
})

test('getFeatured returns only featured movies', () => {
    const movies = require('./movies.json')
    const featured = utils.getFeatured(movies)
    const titles = featured.map(m => m.title)

    assert.ok(featured.length > 0)
    assert.ok(titles.includes('The Matrix'))
    assert.ok(titles.includes('Star Wars: A New Hope'))
    assert.ok(titles.includes('The Dark Knight'))
    assert.ok(featured.every(m => m.isFeatured === true))
})

test('sortByRating sorts correctly and does not mutate the original array', () => {
    const movies = require('./movies.json')
    const originalTitles = movies.map(m => m.title)

    const desc = utils.sortByRating(movies) // default 'desc'
    assert.ok(desc[0].rating >= desc[1].rating)
    assert.ok(
        desc[desc.length - 1].rating <= desc[desc.length - 2].rating
    )

    const asc = utils.sortByRating(movies, 'asc')
    assert.ok(asc[0].rating <= asc[1].rating)
    assert.ok(
        asc[asc.length - 1].rating >= asc[asc.length - 2].rating
    )

    const afterTitles = movies.map(m => m.title)
    assert.deepStrictEqual(afterTitles, originalTitles)
})

test('getAverageRating returns the correct average and handles empty arrays', () => {
    const movies = require('./movies.json')
    const avg = utils.getAverageRating(movies)
    assert.ok(nearlyEqual(avg, 3.83), `Expected avg ~3.83, got ${avg}`)

    const emptyAvg = utils.getAverageRating([])
    assert.strictEqual(emptyAvg, 0)
})

test('searchByTitle does a case-insensitive substring search', () => {
    const movies = require('./movies.json')

    const starResults = utils.searchByTitle(movies, 'star')
    const starTitles = starResults.map(m => m.title)
    assert.ok(starResults.length >= 1)
    assert.ok(starTitles.some(t => t.toLowerCase().includes('star')))

    const matrixResults = utils.searchByTitle(movies, 'matrix')
    assert.strictEqual(matrixResults.length, 1)
    assert.strictEqual(matrixResults[0].title, 'The Matrix')
})

test('movies.json has the expected shape', () => {
    const movies = require('./movies.json')

    assert.ok(Array.isArray(movies))
    assert.ok(movies.length > 0)

    const movie = movies[0]
    assert.strictEqual(typeof movie.id, 'number')
    assert.strictEqual(typeof movie.title, 'string')
    assert.strictEqual(typeof movie.category, 'string')
    assert.strictEqual(typeof movie.rating, 'number')
    assert.strictEqual(typeof movie.releaseYear, 'number')
    assert.strictEqual(typeof movie.isFeatured, 'boolean')
})
