import Link from "next/link";
import { buttonVariants } from "../ui/button";

export function Navbar() {
  return (
    <nav className="w-full py-5 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/">
          <h1 className="text-3xl font-bold">
            Next<span className="text-blue-500">Pro</span>
          </h1>
        </Link>
        <ul className="flex items-center gap-2">
          <li>
            <Link className={buttonVariants({ variant: "ghost" })} href="/">
              Home
            </Link>
          </li>
          <li>
            <Link className={buttonVariants({ variant: "ghost" })} href="/blog">
              Blog
            </Link>
          </li>
          <li>
            <Link
              className={buttonVariants({ variant: "ghost" })}
              href="/create"
            >
              Create
            </Link>
          </li>
        </ul>
      </div>
      <div className="flex items-center gap-2">
        <Link className={buttonVariants()} href="/auth/sign-up">
          Sign Up
        </Link>
        <Link
          className={buttonVariants({ variant: "outline" })}
          href="/auth/login"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
