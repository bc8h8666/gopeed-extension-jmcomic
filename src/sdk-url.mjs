// Gopeed 2.0's Goja URL.href does not always pick up searchParams.set().
// This adapter is scoped to the bundled metadata client. Its only URL builders
// use HTTPS origins and append query fields to fixed paths.
export class URL {
    constructor(source, base) {
        const raw = base === undefined ? new globalThis.URL(source) : new globalThis.URL(source,base);
        this.origin = raw.origin;
        this.username = raw.username;
        this.password = raw.password;
        this.protocol = raw.protocol;
        this.pathname = raw.pathname;
        this.hash = raw.hash || "";
        this.searchParams = new URLSearchParams(raw.search || "");
    }
    get href() {
        const query = this.searchParams.toString();
        return this.origin + this.pathname + (query ? "?" + query : "") + this.hash;
    }
}
