// Baza manzilini alohida qismlardan yig'adi (paroldagi maxsus belgilar to'g'ri kodlanadi).
const host = process.env.DB_HOST ?? "db";
const port = process.env.DB_PORT ?? "5432";
const name = process.env.DB_NAME ?? "tmarkaz";
const url = new URL("postgresql://" + host + ":" + port + "/" + name);
url.username = process.env.DB_USER ?? "tmarkaz";
url.password = process.env.DB_PASSWORD ?? "";
url.searchParams.set("schema", "public");
process.stdout.write(url.toString());
