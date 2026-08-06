# PsyConnect 🧠💬

ფსიქოლოგებსა და პაციენტებს დამაკავშირებელი თანამედროვე, mobile-first ვებ-აპლიკაციის **დემო MVP**. სრული ინტერფეისი ქართულ ენაზე.

> Demo MVP that connects psychologists with patients. The entire UI is in
> Georgian. Built to showcase a polished UX and clean architecture — mock data
> and the demo video integration are designed to be swapped for production
> services later.

---

## ✨ რას აკეთებს / Features

> ეს აღარ არის უბრალოდ ჯავშნის აპლიკაცია — ეს არის პირადი, მხარდამჭერი ფსიქიკური
> ჯანმრთელობის თანამგზავრი. პაციენტის მთავარი ეკრანი იწყება კითხვით
> „როგორ გრძნობ თავს დღეს?“, და არა „აირჩიე ფსიქოლოგი“.

**პაციენტისთვის (Patient)**
- 🧑‍⚕️ სპეციალისტების 4 კატეგორია — **ფსიქოლოგი** (მთავარი), ფსიქოთერაპევტი, ფიტნეს მწვრთნელი, ნუტრიციოლოგი — კატეგორიის ფილტრით
- 🏠 განწყობაზე ორიენტირებული მთავარი ეკრანი — „როგორ გრძნობ თავს დღეს?“
- 📊 განწყობის დღიური — 30-დღიანი გრაფიკი + optimistic UI
- 🎯 თერაპიის მიზნები — პრესეტები/საკუთარი, პროგრესის განახლებით
- 🧭 ჭკვიანი 5-ნაბიჯიანი კითხვარი (პრობლემა, სიმძიმე, მიზნები, პრეფერენციები, კეთილდღეობა) — არადიაგნოსტიკური
- 💯 შესაბამისობის ქულა (0–100) + „რატომ გირჩევთ“ ბარათი
- 🔎 ძებნა და ფილტრები (პრობლემა, მიდგომა, ფასი, ენა, გამოცდილება, მაღალი შესაბამისობა), ფავორიტები
- 👤 მდიდარი ფსიქოლოგის პროფილი (ჩემი მიდგომა, ვისთან ვმუშაობ, როგორ ტარდება სესიები, ვიდეო placeholder, შეფასებები)
- 📅 შეხვედრის დაჯავშნა + პირადი ვიდეო სესია აპლიკაციაში
- 📝 სესიის შემდგომი რეფლექსია (მხოლოდ პაციენტისთვის)
- 📱 ქვედა ნავიგაცია მობილურზე / გვერდითი პანელი დესკტოპზე

**ფსიქოლოგისთვის (Psychologist)**
- 📈 დაშბორდი: დღეს, პაციენტების მოთხოვნები, მომავალი შეხვედრები, ანალიტიკა (სესიები ამ თვეში, საშუალო შეფასება, განმეორებითი პაციენტები)
- 🗓️ ხელმისაწვდომობის გრიდი — 30/45/60 წთ სესიები, შესვენებები, „ორშაბათი ყველა დღეზე“
- 🧑‍⚕️ მდიდარი პროფილი (მიდგომები, ჩემი მიდგომა, ვისთან ვმუშაობ, სესიის ფორმატი) + შევსების პროგრესი
- ✅ ჯავშნების დადასტურება / უარყოფა / დასრულება

**საერთო**
- 🔒 დedicated კონფიდენციალურობის გვერდი (`/privacy`) — გულწრფელი დემო-დონის უსაფრთხოებაზე
- 🌙 ბნელი / ნათელი თემა · 📱 mobile-first · ⚡ loading skeletons · toast შეტყობინებები

---

## 🧱 ტექნოლოგიები / Tech stack

| Layer | Tech |
| --- | --- |
| Framework | **Next.js 15** (App Router) + TypeScript (strict) |
| Styling | **Tailwind CSS** + shadcn/ui-style components (Radix UI) |
| Forms | **React Hook Form** + **Zod** |
| Auth | **NextAuth (Auth.js v5)** — Credentials, JWT sessions, role-separated |
| ORM / DB | **Prisma** + **SQLite** (zero-config demo) |
| Video | **Jitsi Meet** (external iframe API, no key needed) |
| Icons / Toasts | lucide-react, sonner |

---

## 🚀 ლოკალურად გაშვება / Run locally

### წინაპირობა / Prerequisites
- Node.js **18+** (tested on Node 22)
- npm

### ნაბიჯები / Steps

```bash
# 1. დამოკიდებულებების დაყენება
npm install

# 2. გარემოს ცვლადები — დააკოპირეთ ნიმუში
cp .env.example .env
#   .env.example უკვე შეიცავს გონივრულ დემო მნიშვნელობებს (SQLite + Jitsi)

# 3. ბაზის შექმნა და დემო მონაცემების ჩატვირთვა
npm run db:push      # სქემის გადატანა SQLite-ში (ან npm run db:migrate)
npm run db:seed      # 2 პაციენტი + 12 ფსიქოლოგი + განწყობის ისტორია + მიზნები

# 4. დეველოპმენტ სერვერი
npm run dev
```

გახსენით **http://localhost:3000**.

> `npm run db:reset` — წაშლის და თავიდან ჩატვირთავს ბაზას.

### 🔑 დემო ანგარიშები / Demo credentials

ყველა ანგარიშის პაროლი: **`demo1234`**

| როლი | ელ. ფოსტა |
| --- | --- |
| 👤 პაციენტი | **`patient@demo.com`** (ან `nino.patient@demo.ge`) |
| 🧠 ფსიქოლოგი | **`doctor@demo.com`** (ან `mariam@demo.ge`, `giorgi@demo.ge` …) |

ლენდინგ გვერდიდან აირჩიეთ „ვეძებ ფსიქოლოგს" ან „მე ვარ ფსიქოლოგი".
Login გვერდზე ღილაკი „დემო მონაცემების შევსება" ავტომატურად ავსებს ველებს.

---

## 📁 პროექტის სტრუქტურა / Project structure

```
prisma/
  schema.prisma          # User, Patient, Psychologist, TherapyApproach,
                         # Availability, Booking, Questionnaire,
                         # QuestionnaireAnswer, Review, VideoSession,
                         # MoodEntry, TherapyGoal, GoalProgress,
                         # SessionReflection
  migrations/            # Prisma migration history
  seed.ts                # დემო მონაცემები (12 ფსიქოლოგი + example patient)
src/
  app/
    page.tsx                       # ლენდინგი (ორი როლის არჩევანი)
    patient/
      login/  register/            # პაციენტის ავთენტიფიკაცია
      (app)/                       # დაცული პაციენტის ზონა (layout = guard)
        onboarding/  psychologists/  psychologists/[id]/
        booking/[id]/  dashboard/  settings/
    psychologist/
      login/  register/
      (app)/                       # დაცული ფსიქოლოგის ზონა
        dashboard/  profile/  availability/  settings/
    session/[bookingId]/           # ვიდეო ზარის გვერდი (ორივე მხარე)
    api/auth/[...nextauth]/        # NextAuth handler
  components/
    ui/                  # shadcn-style primitives (Button, Card, Dialog…)
    auth/  patient/  psychologist/  video/   # ფიჩერ-კომპონენტები
  lib/
    actions/             # Server Actions (auth, booking, questionnaire, …)
    data/                # სერვერ-მხარის წაკითხვის ფუნქციები (queries + mapping)
    auth.ts? (src/auth.ts)  prisma.ts  session.ts
    matching.ts          # შესაბამისობის ძრავა (0–100, ექვსი წონიანი განზომილება)
    availability.ts  datetime.ts  validations.ts  constants.ts
  components/charts/     # dependency-free SVG mood chart
```

**არქიტექტურული პრინციპები**
- ბიზნეს-ლოგიკა (`lib/actions`, `lib/data`) გამოყოფილია UI-სგან.
- როლების მიხედვით დაცვა ხდება route-group layout-ებში (`requirePatient` / `requirePsychologist`).
- მონაცემთა ფენა typed; ვალიდაცია Zod-ით სერვერ აქშენებშიც და ფორმებშიც.
- ქართული ლეიბლები ცენტრალიზებულია `lib/constants.ts`-ში (keys ინგლისურად — queryable).

---

## 🎥 ვიდეო ინტეგრაცია / Video integration

დემო იყენებს **Jitsi Meet**-ის საჯარო ინსტანსს (`meet.jit.si`) external iframe
API-ით — API key არ სჭირდება. კონტროლები (მუნჯი/კამერა/დასრულება) მართავს Jitsi-ს
ბრძანებებს, ამიტომ პროვაიდერის შეცვლა (Daily.co / LiveKit) ნიშნავს მხოლოდ
`src/components/video/video-room.tsx`-ში embed-ისა და ბრძანებების შეცვლას —
გარშემო UI უცვლელი რჩება.

```env
NEXT_PUBLIC_VIDEO_PROVIDER="jitsi"
NEXT_PUBLIC_JITSI_DOMAIN="meet.jit.si"
```

> ⚠️ ეს დემოა. ჩატის გვერდითა პანელი ლოკალურია (არ გადაიცემა), ხოლო „დაცული
> კავშირი / კონფიდენციალური" ლეიბლები აღწერს განზრახვას — რეალური end-to-end
> დაშიფვრა პროდაქშენ ინტეგრაციის ნაწილი იქნება.

---

## 🔄 პროდაქშენზე გადასვლა / Moving to production

- **DB:** `prisma/schema.prisma`-ში `provider = "postgresql"`, multi-value
  ველები (`specialties`, `languages`) → ნამდვილი `String[]`, status/role → `enum`.
  SQLite-ის გამო ეს ველები ამჟამად JSON-string-ებია (იხ. `lib/serializers.ts`).
- **Auth:** დაამატეთ ძლიერი `AUTH_SECRET` (`openssl rand -base64 32`), email
  ვერიფიკაცია, rate-limiting.
- **Matching:** `lib/matching.ts` შესაცვლელია უფრო ჭკვიანი სერვისით — callers
  მხოლოდ რანჟირებაზე და `matchScore`-ზე არიან დამოკიდებული.
- **Video:** ჩაანაცვლეთ Jitsi საჯარო ინსტანსი თქვენი deployment-ით ან Daily/LiveKit-ით.

---

## 📜 npm სკრიპტები

| Script | აღწერა |
| --- | --- |
| `npm run dev` | დეველოპმენტ სერვერი |
| `npm run build` | `prisma generate` + პროდაქშენ build |
| `npm run start` | პროდაქშენ სერვერი |
| `npm run db:push` | სქემის გადატანა |
| `npm run db:seed` | დემო მონაცემები |
| `npm run db:reset` | ბაზის გასუფთავება + ხელახალი seed |
| `npm run typecheck` | TypeScript შემოწმება |
| `npm run lint` | ESLint |

---

> 🩺 ეს არის სადემონსტრაციო MVP და არ არის განკუთვნილი რეალური სამედიცინო/
> კლინიკური გამოყენებისთვის.
