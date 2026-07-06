const databaseUrl = process.env.DATABASE_URL;

const blockedTerms = ["justchilldc", "chill-prodgit", "justchill", "cannabis"];
const requiredTerms = ["dana", "dana_cake", "dana-cake", "localhost", "127.0.0.1"];

function fail(message) {
  console.error(`[database-url-guard] ${message}`);
  process.exit(1);
}

if (!databaseUrl || !databaseUrl.trim()) {
  fail("DATABASE_URL is required before running db:push.");
}

const normalizedUrl = databaseUrl.toLowerCase();
const blockedTerm = blockedTerms.find((term) => normalizedUrl.includes(term));

if (blockedTerm) {
  fail(
    `DATABASE_URL contains blocked legacy database marker "${blockedTerm}". Refusing to run schema push.`
  );
}

const allowed = requiredTerms.some((term) => normalizedUrl.includes(term));

if (!allowed) {
  fail(
    `DATABASE_URL must contain one of: ${requiredTerms.join(", ")}. Refusing to run schema push.`
  );
}

console.log("[database-url-guard] DATABASE_URL passed Dana database safety checks.");
