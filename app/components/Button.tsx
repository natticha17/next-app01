"use client";
import Link from 'next/link';


type ButtonProps = {
    text: string;
    url: string;
};

function Button({ text, url }: ButtonProps) {
    return (
        <Link
            href={url}
            className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 mt-2"
        >
            {text}
        </Link>
    );
}

export default Button