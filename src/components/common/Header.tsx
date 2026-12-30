import { BRAND } from 'shared/brand'
import { AccountSwitcher } from './AccountSwitcher'
import { PrismLogo, PrismSpectrum } from './PrismLogo'

export function Header() {
  return (
    <header className="w-full bg-white">
      <div className="px-6 flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <PrismLogo className="h-9 w-9 shadow-sm rounded-[10px]" />
          <div className="flex items-baseline gap-2">
            <h1 className="text-xl font-bold tracking-wide text-indigo-950">{BRAND.name}</h1>
            <span className="text-xs font-medium tracking-[0.2em] text-indigo-400 uppercase">
              {BRAND.englishName}
            </span>
            <span className="hidden sm:inline text-sm text-muted-foreground">· {BRAND.slogan}</span>
          </div>
        </div>

        <div className="flex items-center">
          <AccountSwitcher />
        </div>
      </div>
      <PrismSpectrum />
    </header>
  )
}
