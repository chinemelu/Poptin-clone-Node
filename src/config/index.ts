
import dotenv from 'dotenv'
dotenv.config();

const defaultValues = {
    PORT: 3000,
    HOST: '127.0.0.1'
}

const PORT: number = process.env.PORT ? Number(process.env.PORT) : defaultValues.PORT;
const HOST: string = process.env.HOST ? process.env.HOST : defaultValues.HOST;


export { PORT, HOST };