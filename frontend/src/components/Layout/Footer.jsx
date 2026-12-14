import { useEffect, useState } from "react";

// A random quote from DummyJSON (https://dummyjson.com/docs/quotes).
// Free, no key, and it allows browser calls (CORS), so no backend needed.
// If the call fails, the footer just shows nothing.
const Footer = () => {
    const [quote, setQuote] = useState(null);

    useEffect(() => {
        fetch("https://dummyjson.com/quotes/random")
            .then((response) => response.json())
            .then(setQuote)
            .catch(() => setQuote(null));
    }, []);

    if (!quote) return null;

    return (
        <footer className="border-t border-gray-200 bg-white">
            <p className="mx-auto max-w-6xl px-6 py-4 text-center text-sm text-gray-600">
                “{quote.quote}” <span className="text-gray-400">— {quote.author}</span>
            </p>
        </footer>
    );
};

export default Footer;
