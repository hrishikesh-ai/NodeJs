import expressAsyncHandler from "express-async-handler";

export const httpLogger = expressAsyncHandler(async (req, res, next) => {
    console.log(`[INFO] ${req.method} ${req.url} ${new Date(Date.now())} ${req.statusCode}`)
    next();
})