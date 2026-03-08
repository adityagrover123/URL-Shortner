import { z} from 'zod'
export const tokenBodyValidator=z.object({
   token:z.string()
})