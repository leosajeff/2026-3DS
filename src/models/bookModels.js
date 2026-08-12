const books = require ("../data/books")

const findAll = () => {
return books
}

const create = (books) => {
    books.push(user)

    return books
}

const findById = (id) => {
    return books.find( books => books.id === id)
}

const update =  (id, data) => {
    const books = books.find ( books => books.id === id )
    
    if ( !books ) return null

    if (data.title){
        books.title = data.title
    }


    if (data.Author){
        books.Author = data.Author
    }

    return books
}
    // const remove = (id) => {
    //     const index = books.findIndex( user => user.id === id )

    //     if ( index === -1 ) return null

    //     const deleted = books [index]

    //     books.splice(index, 1)

    //     return deleted
    // }


module.exports = {
    findAll,
    create,
    findById,
    update,
    // remove
    
}
