export const validation = (schema) => async (req, res, next) =>{
    const body = req.body;
    try{
        //{ abortEarly: false} -> continua o código mesmo após o erro
        await schema.validate(body, { abortEarly: false}); 
        next();
        return next();        
    }catch(error){
        return res.status(400).json({ERROR : error.errors });
    }
}