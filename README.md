# Viktoriin: Statistikaamet

Lühike React + Vite põhine valikvastustega viktoriin, mis testib teadmisi Statistikaameti kohta.

Projekt on tehtud proovitöö formaadis ning keskendub järgmistele punktidele:
- selge ja loetav komponentloogika
- korrektne seisuhaldus React hookidega
- kohene tagasiside vastuse õigsuse kohta
- lõpus kokkuvõte koos tulemuste tabeliga

## Kasutatud tehnoloogiad

- React 19
- Vite 5
- JavaScript (ESM)
- CSS

## Käivitamine lokaalselt

1. Paigalda sõltuvused:
	 npm install
2. Käivita arendusserver:
	 npm run dev
3. Ava brauseris aadress, mida Vite terminalis kuvab (tavaliselt http://localhost:5173)

## Build ja eelvaade

- Tootmisbuild:
	npm run build
- Buildi eelvaade lokaalselt:
	npm run preview

## Lintimine

- Käivita lint:
	npm run lint

## E2E testid (Playwright)

Projektis on lisatud Playwrighti E2E testid failis [tests/e2e/quiz.spec.cjs](tests/e2e/quiz.spec.cjs).

Testid katavad järgmised vood:
- rakenduse avamine ja esimese küsimuse kuvamine
- küsimusele vastamine ning õige vastuse tagasiside
- vale vastuse käitumine
- lõpptulemuse kuvamine
- punktisumma muutus vastuste põhjal (nt 1/5 ja 5/5 stsenaarium)

Playwrighti esmane seadistus:
1. Paigalda sõltuvused:
	npm install
2. Paigalda brauserid (esmane kord):
	npx playwright install

Testide käivitamine:
- kõik E2E testid:
	npm run test:e2e
- UI reziimis:
	npm run test:e2e:ui

## Funktsionaalsus

- 5 valikvastustega küsimust
- iga küsimuse järel kontrolli nupp
- õige/vale tagasiside enne järgmisele küsimusele liikumist
- lõppvaade skoori, personaalse sõnumi ja detailse tabeliga
- viktoriini taaskäivitamise võimalus

## Tehniliste valikute põhjendus

- React: sobib hästi interaktiivse UI ja seisupõhise loogika jaoks.
- useState: küsimuse, valiku ja vastuste olek on lihtne ja arusaadav hallata.
- useMemo: skoor arvutatakse tulemustest efektiivselt ning loetavalt.
- Vite: kiire arendusserver ja lihtne buildiprotsess.
- Üks põhiline komponent: väikese proovitöö puhul hoiab lahenduse kompaktse ja kergesti jälgitava.

## Võimalikud edasiarendused

- küsimuste ja vastuste laadimine eraldi JSON failist või API-st
- juhuslik küsimuste järjekord
- taimer küsimuste jaoks
- tulemuste salvestamine localStorage-s
- lihtne testikomplekt (näiteks Vitest + React Testing Library)

## Autor

Koostaja: Mario Brokans
