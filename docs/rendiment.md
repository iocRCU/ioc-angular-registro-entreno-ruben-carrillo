# Optimització i build de producció (RA4)

## Estratègies aplicades
- **OnPush** (`ChangeDetectionStrategy.OnPush`) explícit a tots els components:
  només es re-renderitza quan canvien les signals @Input implicades.
- **CDK Virtual Scroll** (`cdk-virtual-scroll-viewport` + `cdkVirtualFor`) al
  llistat: només es renderitzen al DOM els elements visibles (~10), sigui quants
  siguin els entrenaments del catàleg.
- **@defer** (`on interaction` + `prefetch on idle`) al panell de creació ràpida
  del catàleg: el contingut es genera sota demanda.
- **Lazy loading + preloading** de `/progres` (vegeu `docs/navegacio.md`).

## Build de producció (`ng build`)

| Bloc | Fitxer | Mida raw | Transfer |
|---|---|---|---|
| Inicial | main + chunk runtime + estils | 342.30 kB | 90.57 kB |
| Lazy | progres-routes | 3.53 kB | 1.30 kB |