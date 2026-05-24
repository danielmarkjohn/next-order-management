import Link from "next/link"
import { headerStyles } from "./Header.styles"

type Props = {
  title: string
  subtitle?: string
}

export default function Header({
  title,
  subtitle,
}: Props) {
  return (
    <header className={headerStyles.wrapper}>
      <div className={headerStyles.container}>
        <div>
          <h1 className={headerStyles.title}>
            {title}
          </h1>

          {subtitle && (
            <p className={headerStyles.subtitle}>
              {subtitle}
            </p>
          )}
        </div>

        <nav className="flex items-center gap-5">
          <Link
            href="/"
            className="text-sm font-medium text-slate-700 hover:text-orange-500"
          >
            Catalogue
          </Link>

          <Link
            href="/orders"
            className="text-sm font-medium text-slate-700 hover:text-orange-500"
          >
            Orders
          </Link>
        </nav>
      </div>
    </header>
  )
}