import {Pool} from "pg"

const database:Pool = new Pool({
	    user: "postgres",
	    host: "localhost",
	    database: "livraria",
	    password: "TesteDeBancoDeDados47",
	    port: 5432
	})
	
export default database