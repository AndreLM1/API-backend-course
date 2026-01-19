import * as yup from "yup"

export const movieSchemas = yup.object({
    name: yup.string().strict().required(),
    time: yup.number().strict().required()
})