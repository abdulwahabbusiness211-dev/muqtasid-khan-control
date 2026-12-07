import {Pool} from "pg";
declare global { var __portfolioPool: Pool | undefined }
export const db=global.__portfolioPool ?? new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:5});
if(process.env.NODE_ENV!=="production") global.__portfolioPool=db;
