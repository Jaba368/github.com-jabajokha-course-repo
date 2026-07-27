/**
 * Seed script — demo data.
 * Creates one demo patient and nine psychologists with full profiles,
 * availability schedules, dummy ratings and a couple of sample bookings.
 *
 * Run: npm run db:seed   (or npm run db:reset to wipe + reseed)
 *
 * Demo credentials (password for everyone: `demo1234`):
 *   patient:        nino.patient@demo.ge
 *   psychologists:  see PSYCHOLOGISTS below (e.g. mariam@demo.ge)
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DEMO_PASSWORD = "demo1234";

const serialize = (arr: string[]) => JSON.stringify(arr);

type PsychSeed = {
  email: string;
  name: string;
  title: string;
  gender: "MALE" | "FEMALE";
  photoUrl: string;
  shortIntro: string;
  about: string;
  education: string;
  specialties: string[];
  languages: string[];
  yearsExperience: number;
  sessionPrice: number;
  rating: number;
  reviewsCount: number;
  // [dayOfWeek, start, end]
  schedule: [number, string, string][];
};

const WEEKDAYS_9_18: [number, string, string][] = [
  [1, "10:00", "18:00"],
  [2, "10:00", "18:00"],
  [3, "10:00", "18:00"],
  [4, "10:00", "18:00"],
  [5, "10:00", "16:00"],
];

const PSYCHOLOGISTS: PsychSeed[] = [
  {
    email: "mariam@demo.ge",
    name: "მარიამ ბერიძე",
    title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE",
    photoUrl: "https://i.pravatar.cc/400?img=47",
    shortIntro: "ვეხმარები შფოთვისა და სტრესის დაძლევაში თბილ, უსაფრთხო სივრცეში.",
    about:
      "10 წელია ვმუშაობ მოზრდილებთან, რომლებიც განიცდიან შფოთვას, სტრესს და ემოციურ დაღლილობას. ვიყენებ კოგნიტურ-ბიჰევიორალურ თერაპიას (CBT) და მიდგომას ვამყარებ თითოეული ადამიანის ინდივიდუალურ საჭიროებებზე. ჩემთან სესია არის კონფიდენციალური და უსაფრთხო.",
    education: "თბილისის სახელმწიფო უნივერსიტეტი, ფსიქოლოგიის მაგისტრი",
    specialties: ["anxiety", "stress", "selfEsteem", "sleep"],
    languages: ["ka", "en"],
    yearsExperience: 10,
    sessionPrice: 90,
    rating: 4.9,
    reviewsCount: 128,
    schedule: WEEKDAYS_9_18,
  },
  {
    email: "giorgi@demo.ge",
    name: "გიორგი კაპანაძე",
    title: "ფსიქოთერაპევტი",
    gender: "MALE",
    photoUrl: "https://i.pravatar.cc/400?img=12",
    shortIntro: "დეპრესიასთან და ემოციურ სირთულეებთან მუშაობის სპეციალისტი.",
    about:
      "ვეხმარები ადამიანებს დეპრესიის, მარტოობისა და ცხოვრებისეული კრიზისების გადალახვაში. ვმუშაობ ემპათიურ და არაგამკიცხავ გარემოში, სადაც თქვენ შეგიძლიათ თავი თავისუფლად იგრძნოთ.",
    education: "ილიას სახელმწიფო უნივერსიტეტი, კლინიკური ფსიქოლოგია",
    specialties: ["depression", "stress", "selfEsteem", "trauma"],
    languages: ["ka", "ru"],
    yearsExperience: 8,
    sessionPrice: 80,
    rating: 4.7,
    reviewsCount: 86,
    schedule: [
      [1, "12:00", "20:00"],
      [3, "12:00", "20:00"],
      [5, "12:00", "20:00"],
      [6, "11:00", "15:00"],
    ],
  },
  {
    email: "ana@demo.ge",
    name: "ანა ცქარაძე",
    title: "ოჯახური თერაპევტი",
    gender: "FEMALE",
    photoUrl: "https://i.pravatar.cc/400?img=45",
    shortIntro: "წყვილებსა და ოჯახებს ვეხმარები ჯანსაღი ურთიერთობების აშენებაში.",
    about:
      "სპეციალიზირებული ვარ ურთიერთობებსა და ოჯახურ თერაპიაში. ვეხმარები წყვილებს კომუნიკაციის გაუმჯობესებაში, კონფლიქტების მოგვარებასა და ნდობის აღდგენაში.",
    education: "თბილისის სახელმწიფო უნივერსიტეტი, ოჯახური ფსიქოთერაპია",
    specialties: ["relationship", "family", "anxiety"],
    languages: ["ka", "en"],
    yearsExperience: 12,
    sessionPrice: 110,
    rating: 4.8,
    reviewsCount: 154,
    schedule: WEEKDAYS_9_18,
  },
  {
    email: "luka@demo.ge",
    name: "ლუკა მაისურაძე",
    title: "ფსიქოლოგი-კონსულტანტი",
    gender: "MALE",
    photoUrl: "https://i.pravatar.cc/400?img=33",
    shortIntro: "კარიერული გადაწვა და თვითშეფასების საკითხები ჩემი ფოკუსია.",
    about:
      "ვეხმარები ახალგაზრდა პროფესიონალებს კარიერული სტრესის, გადაწვისა (burnout) და თვითშეფასების საკითხების მართვაში. ერთად ვიპოვით ბალანსს სამსახურსა და პირად ცხოვრებას შორის.",
    education: "კავკასიის უნივერსიტეტი, ფსიქოლოგია",
    specialties: ["career", "stress", "selfEsteem", "anxiety"],
    languages: ["ka", "en", "ru"],
    yearsExperience: 6,
    sessionPrice: 70,
    rating: 4.6,
    reviewsCount: 52,
    schedule: [
      [2, "09:00", "17:00"],
      [4, "09:00", "17:00"],
      [5, "09:00", "17:00"],
    ],
  },
  {
    email: "tamar@demo.ge",
    name: "თამარ ჩხეიძე",
    title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE",
    photoUrl: "https://i.pravatar.cc/400?img=44",
    shortIntro: "ტრავმასა და PTSD-სთან მუშაობის სერტიფიცირებული სპეციალისტი.",
    about:
      "ვმუშაობ ადამიანებთან, რომლებმაც გადაიტანეს ფსიქოლოგიური ტრავმა. ვიყენებ მტკიცებულებებზე დაფუძნებულ მეთოდებს და ვქმნი უსაფრთხო, კონფიდენციალურ გარემოს გამოჯანმრთელებისთვის.",
    education: "თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
    specialties: ["trauma", "anxiety", "depression", "sleep"],
    languages: ["ka"],
    yearsExperience: 14,
    sessionPrice: 120,
    rating: 5.0,
    reviewsCount: 201,
    schedule: WEEKDAYS_9_18,
  },
  {
    email: "nika@demo.ge",
    name: "ნიკა გელაშვილი",
    title: "ფსიქოთერაპევტი",
    gender: "MALE",
    photoUrl: "https://i.pravatar.cc/400?img=53",
    shortIntro: "ძილის დარღვევები და ქრონიკული სტრესი — ჩემი სამუშაო სფერო.",
    about:
      "ვეხმარები ადამიანებს ძილის პრობლემების, ქრონიკული სტრესისა და შფოთვის მართვაში. ვიყენებ რელაქსაციისა და ცნობიერების (mindfulness) ტექნიკებს.",
    education: "ილიას სახელმწიფო უნივერსიტეტი, ჯანმრთელობის ფსიქოლოგია",
    specialties: ["sleep", "stress", "anxiety"],
    languages: ["ka", "ru"],
    yearsExperience: 7,
    sessionPrice: 75,
    rating: 4.5,
    reviewsCount: 41,
    schedule: [
      [1, "14:00", "21:00"],
      [2, "14:00", "21:00"],
      [4, "14:00", "21:00"],
    ],
  },
  {
    email: "salome@demo.ge",
    name: "სალომე ჯაფარიძე",
    title: "ბავშვთა და მოზარდთა ფსიქოლოგი",
    gender: "FEMALE",
    photoUrl: "https://i.pravatar.cc/400?img=49",
    shortIntro: "მოზარდებს ვეხმარები თვითშეფასებისა და ემოციების მართვაში.",
    about:
      "სპეციალიზირებული ვარ მოზარდებთან მუშაობაში. ვეხმარები მათ თვითშეფასების ამაღლებაში, ემოციების მართვასა და სოციალური ურთიერთობების გაუმჯობესებაში.",
    education: "თბილისის სახელმწიფო უნივერსიტეტი, განვითარების ფსიქოლოგია",
    specialties: ["selfEsteem", "anxiety", "family", "relationship"],
    languages: ["ka", "en"],
    yearsExperience: 9,
    sessionPrice: 85,
    rating: 4.8,
    reviewsCount: 97,
    schedule: WEEKDAYS_9_18,
  },
  {
    email: "davit@demo.ge",
    name: "დავით წერეთელი",
    title: "ფსიქოლოგი-კონსულტანტი",
    gender: "MALE",
    photoUrl: "https://i.pravatar.cc/400?img=68",
    shortIntro: "დეპრესიისა და მარტოობის გრძნობასთან მუშაობა.",
    about:
      "ვეხმარები ადამიანებს, რომლებიც გრძნობენ სევდას, მარტოობასა და მოტივაციის დაკარგვას. ერთად ვიპოვით გზებს ცხოვრების ხელახლა შეყვარებისკენ.",
    education: "კავკასიის უნივერსიტეტი, ფსიქოლოგია",
    specialties: ["depression", "selfEsteem", "stress"],
    languages: ["ka", "en"],
    yearsExperience: 5,
    sessionPrice: 65,
    rating: 4.4,
    reviewsCount: 33,
    schedule: [
      [2, "10:00", "18:00"],
      [3, "10:00", "18:00"],
      [4, "10:00", "18:00"],
    ],
  },
  {
    email: "elene@demo.ge",
    name: "ელენე ხარაძე",
    title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE",
    photoUrl: "https://i.pravatar.cc/400?img=31",
    shortIntro: "შფოთვითი აშლილობებისა და პანიკის შეტევების სპეციალისტი.",
    about:
      "10+ წელია ვეხმარები ადამიანებს შფოთვითი აშლილობებისა და პანიკის შეტევების მართვაში. CBT და მიღების ტერაპიის (ACT) კომბინაციით ვაღწევთ მდგრად შედეგებს.",
    education: "თბილისის სახელმწიფო უნივერსიტეტი, კლინიკური ფსიქოლოგია",
    specialties: ["anxiety", "stress", "depression", "selfEsteem"],
    languages: ["ka", "en", "ru"],
    yearsExperience: 11,
    sessionPrice: 100,
    rating: 4.9,
    reviewsCount: 142,
    schedule: WEEKDAYS_9_18,
  },
  {
    // Easy-to-type example psychologist account: doctor@demo.com / demo1234
    email: "doctor@demo.com",
    name: "ნატალია ღვინიაშვილი",
    title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE",
    photoUrl: "https://i.pravatar.cc/400?img=41",
    shortIntro: "მოგესალმებით — ვეხმარები შფოთვის, სტრესისა და ურთიერთობების საკითხებში.",
    about:
      "ეს არის სადემონსტრაციო ფსიქოლოგის ანგარიში. ვმუშაობ მოზრდილებთან შფოთვის, სტრესის, თვითშეფასებისა და ურთიერთობების საკითხებზე. ჩემი მიდგომა თბილი, არაგამკიცხავი და კონფიდენციალურია.",
    education: "თბილისის სახელმწიფო უნივერსიტეტი, კლინიკური ფსიქოლოგია",
    specialties: ["anxiety", "stress", "relationship", "selfEsteem"],
    languages: ["ka", "en"],
    yearsExperience: 9,
    sessionPrice: 90,
    rating: 4.8,
    reviewsCount: 76,
    schedule: WEEKDAYS_9_18,
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clean slate (order matters for FKs).
  await prisma.review.deleteMany();
  await prisma.videoSession.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.questionnaireAnswer.deleteMany();
  await prisma.questionnaire.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.psychologist.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  // Demo patient
  const patientUser = await prisma.user.create({
    data: {
      email: "nino.patient@demo.ge",
      name: "ნინო მგელაძე",
      passwordHash,
      role: "PATIENT",
      patient: { create: { avatarUrl: "https://i.pravatar.cc/200?img=24" } },
    },
    include: { patient: true },
  });

  // Easy-to-type example patient account: patient@demo.com / demo1234
  // Ships with a completed questionnaire so recommendations look personalized.
  const exampleStruggles = ["anxiety", "stress", "selfEsteem"];
  const examplePatient = await prisma.user.create({
    data: {
      email: "patient@demo.com",
      name: "დემო მომხმარებელი",
      passwordHash,
      role: "PATIENT",
      patient: {
        create: {
          avatarUrl: "https://i.pravatar.cc/200?img=15",
          questionnaires: {
            create: {
              struggles: serialize(exampleStruggles),
              frequency: "OFTEN",
              preferredGender: "ANY",
              preferredLanguage: "ka",
              ageGroup: "adult",
              attendedBefore: false,
              answers: {
                create: [
                  { questionKey: "struggles", value: JSON.stringify(exampleStruggles) },
                  { questionKey: "frequency", value: JSON.stringify("OFTEN") },
                  { questionKey: "preferredGender", value: JSON.stringify("ANY") },
                  { questionKey: "preferredLanguage", value: JSON.stringify("ka") },
                  { questionKey: "ageGroup", value: JSON.stringify("adult") },
                  { questionKey: "attendedBefore", value: JSON.stringify(false) },
                ],
              },
            },
          },
        },
      },
    },
    include: { patient: true },
  });

  // Psychologists
  const createdPsychs = [];
  for (const p of PSYCHOLOGISTS) {
    const user = await prisma.user.create({
      data: {
        email: p.email,
        name: p.name,
        passwordHash,
        role: "PSYCHOLOGIST",
        psychologist: {
          create: {
            title: p.title,
            gender: p.gender,
            photoUrl: p.photoUrl,
            shortIntro: p.shortIntro,
            about: p.about,
            education: p.education,
            specialties: serialize(p.specialties),
            languages: serialize(p.languages),
            yearsExperience: p.yearsExperience,
            sessionPrice: p.sessionPrice,
            rating: p.rating,
            reviewsCount: p.reviewsCount,
            onlineOnly: true,
            isProfileComplete: true,
            availabilities: {
              create: p.schedule.map(([dayOfWeek, startTime, endTime]) => ({
                dayOfWeek,
                startTime,
                endTime,
              })),
            },
          },
        },
      },
      include: { psychologist: true },
    });
    createdPsychs.push(user.psychologist!);
  }

  // A couple of sample upcoming bookings so dashboards aren't empty.
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  tomorrow.setHours(0, 0, 0, 0);

  const sampleBookings = [
    { patientId: patientUser.patient!.id, psychId: createdPsychs[0].id, time: "11:00" },
    { patientId: examplePatient.patient!.id, psychId: createdPsychs[0].id, time: "12:00" },
  ];

  for (const [i, b] of sampleBookings.entries()) {
    const room = `psyconnect-demo-${Date.now().toString(36)}-${i}`;
    await prisma.booking.create({
      data: {
        patientId: b.patientId,
        psychologistId: b.psychId,
        date: tomorrow,
        startTime: b.time,
        endTime: `${b.time.split(":")[0]}:50`,
        status: "CONFIRMED",
        roomName: room,
        videoSession: { create: { roomName: room, provider: "jitsi" } },
      },
    });
  }

  console.log(
    `✅ Seeded: 2 patients, ${createdPsychs.length} psychologists, ${sampleBookings.length} sample bookings.`,
  );
  console.log(`   Demo password for all accounts: ${DEMO_PASSWORD}`);
  console.log(`   Example logins:`);
  console.log(`     patient  → patient@demo.com / ${DEMO_PASSWORD}`);
  console.log(`     doctor   → doctor@demo.com  / ${DEMO_PASSWORD}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
