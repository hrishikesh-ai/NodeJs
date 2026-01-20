import expressAsyncHandler from "express-async-handler";

const bookController = expressAsyncHandler(async (req, res) => {
    return res.send("This is Book Page");
});

const getBookDetailsController = expressAsyncHandler(async (req, res) => {
    return res.json({
        books: [
            {
                "id": 1,
                "title": "To Kill a Mockingbird",
                "author": "Harper Lee"
            },
            {
                "id": 2,
                "title": "1984",
                "author": "George Orwell"
            },
            {
                "id": 3,
                "title": "The Great Gatsby",
                "author": "F. Scott Fitzgerald"
            },
            {
                "id": 4,
                "title": "Pride and Prejudice",
                "author": "Jane Austen"
            },
            {
                "id": 5,
                "title": "The Catcher in the Rye",
                "author": "J.D. Salinger"
            }
        ]
    })
});

const libraryController = expressAsyncHandler(async (req, res) => {
    return res.send("This is Library Page");
});

const getLibraryDetailsController = expressAsyncHandler(async (req, res) => {
    try{
        const response = await fetch("http://localhost:5000/book/get-book-details");
        const data = await response.json();

        if (!response.ok) throw new Error(data.message || "Network Response was not ok");

        return res.json({ 
            libraryName: "Nalanda Library",
            bookDetails: data.books
        });
    }
    catch(err){
        return res.json({ err });
    }
});

export {
    getBookDetailsController,
    getLibraryDetailsController,
    libraryController,
    bookController
}