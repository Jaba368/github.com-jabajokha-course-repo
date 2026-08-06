/**
 * Seed script — demo data for the PsyConnect mental-health platform.
 *
 * Creates the therapy-approach lookup, 12 psychologists with rich profiles and
 * schedules, and two patients — including an example patient with a completed
 * questionnaire, 30 days of mood history, therapy goals and an upcoming session.
 *
 * Run: npm run db:seed   (or npm run db:reset to wipe + reseed)
 *
 * Demo credentials (password for everyone: `demo1234`):
 *   patient:       patient@demo.com   (also nino.patient@demo.ge)
 *   psychologist:  doctor@demo.com    (also mariam@demo.ge, giorgi@demo.ge …)
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const DEMO_PASSWORD = "demo1234";
const serialize = (arr: string[]) => JSON.stringify(arr);

const APPROACH_SEED = [
  { key: "CBT", nameKa: "კოგნიტურ-ბიჰევიორალური (CBT)", description: "აზროვნებისა და ქცევის შაბლონებთან მუშაობა." },
  { key: "ACT", nameKa: "მიღებისა და ვალდებულების თერაპია (ACT)", description: "ღირებულებებზე დაფუძნებული ცვლილება." },
  { key: "psychodynamic", nameKa: "ფსიქოდინამიკური", description: "წარსული გამოცდილების გავლენის გააზრება." },
  { key: "humanistic", nameKa: "ჰუმანისტური", description: "თანაგრძნობასა და ზრდაზე ფოკუსი." },
  { key: "systemic", nameKa: "სისტემური / ოჯახური", description: "ურთიერთობათა სისტემებთან მუშაობა." },
  { key: "emdr", nameKa: "EMDR", description: "ტრავმის გადამუშავების მეთოდი." },
  { key: "mindfulness", nameKa: "მაინდფულნესი", description: "ცნობიერების და დამშვიდების პრაქტიკები." },
];

const CATEGORY_SEED = [
  { key: "PSYCHOLOGIST", nameKa: "ფსიქოლოგი", description: "ფსიქიკური კეთილდღეობა, შფოთვა, სტრესი, თვითშეფასება.", sortOrder: 0 },
  { key: "PSYCHOTHERAPIST", nameKa: "ფსიქოთერაპევტი", description: "გრძელვადიანი თერაპია და ღრმა ემოციური მუშაობა.", sortOrder: 1 },
  { key: "FITNESS", nameKa: "ფიტნეს მწვრთნელი", description: "ფიზიკური აქტივობა, ვარჯიში, ენერგია.", sortOrder: 2 },
  { key: "NUTRITION", nameKa: "ნუტრიციოლოგი", description: "კვება, წონის მართვა, ჯანსაღი ჩვევები.", sortOrder: 3 },
];

type PsychSeed = {
  email: string;
  name: string;
  title: string;
  category?: "PSYCHOLOGIST" | "PSYCHOTHERAPIST" | "FITNESS" | "NUTRITION";
  specialization?: string;
  serviceTags?: string[];
  gender: "MALE" | "FEMALE";
  sessionMode: "ONLINE" | "OFFLINE" | "BOTH";
  photoUrl: string;
  shortIntro: string;
  about: string;
  myApproach: string;
  whoIWorkWith: string;
  howSessions: string;
  education: string;
  specialties: string[];
  approaches: string[];
  languages: string[];
  yearsExperience: number;
  sessionPrice: number;
  sessionLength: number;
  rating: number;
  reviewsCount: number;
  schedule: [number, string, string, string?, string?][]; // day,start,end,breakStart?,breakEnd?
};

const WD: [number, string, string, string?, string?][] = [
  [1, "10:00", "18:00", "13:00", "14:00"],
  [2, "10:00", "18:00", "13:00", "14:00"],
  [3, "10:00", "18:00", "13:00", "14:00"],
  [4, "10:00", "18:00", "13:00", "14:00"],
  [5, "10:00", "16:00"],
];
const EVENING: [number, string, string, string?, string?][] = [
  [1, "14:00", "21:00"],
  [3, "14:00", "21:00"],
  [4, "14:00", "21:00"],
  [6, "11:00", "15:00"],
];

const A_MY = "ვქმნი უსაფრთხო და არაგამკიცხავ სივრცეს, სადაც ერთად ვმუშაობთ თქვენს ტემპში.";
const A_WHO = "ვმუშაობ მოზრდილებთან, რომლებიც ეძებენ მხარდაჭერას და ცვლილებას.";
const A_HOW = "სესია გრძელდება ~50 წუთი, ტარდება ონლაინ, კონფიდენციალურ ვიდეო ოთახში.";

const PSYCHOLOGISTS: PsychSeed[] = [
  {
    email: "doctor@demo.com", name: "ნატალია ღვინიაშვილი", title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=41",
    shortIntro: "ვეხმარები შფოთვის, სტრესისა და ურთიერთობების საკითხებში.",
    about: "ეს არის სადემონსტრაციო ფსიქოლოგის ანგარიში. 9 წელია ვმუშაობ მოზრდილებთან შფოთვის, სტრესის, თვითშეფასებისა და ურთიერთობების საკითხებზე.",
    myApproach: "ვიყენებ CBT-ს პრაქტიკულ ხელსაწყოებს, მორგებულს თითოეული ადამიანის საჭიროებაზე.",
    whoIWorkWith: "მოზრდილები, რომლებსაც აწუხებთ შფოთვა, სამუშაო სტრესი ან თვითშეფასება.",
    howSessions: "სესია ~50 წუთია, ონლაინ ან პირისპირ. პირველი შეხვედრა გაცნობითია.",
    education: "თბილისის სახელმწიფო უნივერსიტეტი, კლინიკური ფსიქოლოგია",
    specialties: ["anxiety", "workStress", "relationship", "selfEsteem"],
    approaches: ["CBT", "mindfulness"], languages: ["ka", "en"],
    yearsExperience: 9, sessionPrice: 90, sessionLength: 50, rating: 4.8, reviewsCount: 76, schedule: WD,
  },
  {
    email: "mariam@demo.ge", name: "მარიამ ბერიძე", title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=47",
    shortIntro: "ვეხმარები შფოთვისა და სტრესის დაძლევაში თბილ, უსაფრთხო სივრცეში.",
    about: "10 წელია ვმუშაობ მოზრდილებთან, რომლებიც განიცდიან შფოთვას, სტრესს და ემოციურ დაღლილობას.",
    myApproach: "კოგნიტურ-ბიჰევიორალური მიდგომა შერწყმული მაინდფულნესთან.",
    whoIWorkWith: "მოზრდილები შფოთვით, პანიკითა და ძილის პრობლემებით.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო უნივერსიტეტი, ფსიქოლოგიის მაგისტრი",
    specialties: ["anxiety", "workStress", "selfEsteem", "sleep"], approaches: ["CBT", "ACT"],
    languages: ["ka", "en"], yearsExperience: 10, sessionPrice: 90, sessionLength: 50, rating: 4.9, reviewsCount: 128, schedule: WD,
  },
  {
    email: "giorgi@demo.ge", name: "გიორგი კაპანაძე", title: "ფსიქოთერაპევტი",
    gender: "MALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=12",
    shortIntro: "დეპრესიასთან და ემოციურ სირთულეებთან მუშაობის სპეციალისტი.",
    about: "ვეხმარები ადამიანებს დეპრესიის, მარტოობისა და ცხოვრებისეული კრიზისების გადალახვაში.",
    myApproach: "ფსიქოდინამიკური მიდგომა — ვიკვლევთ განცდების ფესვებს.",
    whoIWorkWith: "მოზრდილები დეპრესიული განწყობითა და დანაკარგის გამოცდილებით.",
    howSessions: A_HOW, education: "ილიას სახელმწიფო უნივერსიტეტი, კლინიკური ფსიქოლოგია",
    specialties: ["depression", "workStress", "selfEsteem", "grief"], approaches: ["psychodynamic", "humanistic"],
    languages: ["ka", "ru"], yearsExperience: 8, sessionPrice: 80, sessionLength: 50, rating: 4.7, reviewsCount: 86, schedule: EVENING,
  },
  {
    email: "ana@demo.ge", name: "ანა ცქარაძე", title: "ოჯახური თერაპევტი",
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=45",
    shortIntro: "წყვილებსა და ოჯახებს ვეხმარები ჯანსაღი ურთიერთობების აშენებაში.",
    about: "სპეციალიზირებული ვარ ურთიერთობებსა და ოჯახურ თერაპიაში.",
    myApproach: "სისტემური მიდგომა — ვმუშაობთ ურთიერთობის დინამიკაზე.",
    whoIWorkWith: "წყვილები და ოჯახები, რომლებსაც სურთ კომუნიკაციის გაუმჯობესება.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო უნივერსიტეტი, ოჯახური ფსიქოთერაპია",
    specialties: ["relationship", "family", "anxiety"], approaches: ["systemic", "humanistic"],
    languages: ["ka", "en"], yearsExperience: 12, sessionPrice: 110, sessionLength: 60, rating: 4.8, reviewsCount: 154, schedule: WD,
  },
  {
    email: "luka@demo.ge", name: "ლუკა მაისურაძე", title: "ფსიქოლოგი-კონსულტანტი",
    gender: "MALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=33",
    shortIntro: "კარიერული გადაწვა და თვითშეფასების საკითხები ჩემი ფოკუსია.",
    about: "ვეხმარები ახალგაზრდა პროფესიონალებს კარიერული სტრესისა და გადაწვის მართვაში.",
    myApproach: "ACT — ვმუშაობთ ღირებულებებზე და ცხოვრების ბალანსზე.",
    whoIWorkWith: "ახალგაზრდა პროფესიონალები სამუშაო სტრესითა და გადაწვით.",
    howSessions: A_HOW, education: "კავკასიის უნივერსიტეტი, ფსიქოლოგია",
    specialties: ["workStress", "selfEsteem", "anxiety", "growth"], approaches: ["ACT", "CBT"],
    languages: ["ka", "en", "ru"], yearsExperience: 6, sessionPrice: 70, sessionLength: 45, rating: 4.6, reviewsCount: 52,
    schedule: [[2, "09:00", "17:00"], [4, "09:00", "17:00"], [5, "09:00", "17:00"]],
  },
  {
    email: "tamar@demo.ge", name: "თამარ ჩხეიძე", title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=44",
    shortIntro: "ტრავმასა და PTSD-სთან მუშაობის სერტიფიცირებული სპეციალისტი.",
    about: "ვმუშაობ ადამიანებთან, რომლებმაც გადაიტანეს ფსიქოლოგიური ტრავმა.",
    myApproach: "EMDR და მტკიცებულებებზე დაფუძნებული მეთოდები.",
    whoIWorkWith: "ტრავმის, შფოთვისა და დეპრესიის მქონე მოზრდილები.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
    specialties: ["trauma", "anxiety", "depression", "sleep"], approaches: ["emdr", "CBT"],
    languages: ["ka"], yearsExperience: 14, sessionPrice: 120, sessionLength: 60, rating: 5.0, reviewsCount: 201, schedule: WD,
  },
  {
    email: "nika@demo.ge", name: "ნიკა გელაშვილი", title: "ფსიქოთერაპევტი",
    gender: "MALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=53",
    shortIntro: "ძილის დარღვევები და ქრონიკული სტრესი — ჩემი სამუშაო სფერო.",
    about: "ვეხმარები ადამიანებს ძილის პრობლემების, ქრონიკული სტრესისა და შფოთვის მართვაში.",
    myApproach: "მაინდფულნესი და რელაქსაციის ტექნიკები.",
    whoIWorkWith: "მოზრდილები ძილის პრობლემებითა და ქრონიკული სტრესით.",
    howSessions: A_HOW, education: "ილიას სახელმწიფო უნივერსიტეტი, ჯანმრთელობის ფსიქოლოგია",
    specialties: ["sleep", "workStress", "anxiety"], approaches: ["mindfulness", "CBT"],
    languages: ["ka", "ru"], yearsExperience: 7, sessionPrice: 75, sessionLength: 50, rating: 4.5, reviewsCount: 41, schedule: EVENING,
  },
  {
    email: "salome@demo.ge", name: "სალომე ჯაფარიძე", title: "მოზარდთა ფსიქოლოგი",
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=49",
    shortIntro: "მოზარდებს ვეხმარები თვითშეფასებისა და ემოციების მართვაში.",
    about: "სპეციალიზირებული ვარ მოზარდებთან მუშაობაში.",
    myApproach: "ჰუმანისტური მიდგომა — თანაგრძნობა და მიღება.",
    whoIWorkWith: "მოზარდები და ახალგაზრდები თვითშეფასების საკითხებით.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო უნივერსიტეტი, განვითარების ფსიქოლოგია",
    specialties: ["selfEsteem", "anxiety", "family", "relationship"], approaches: ["humanistic", "ACT"],
    languages: ["ka", "en"], yearsExperience: 9, sessionPrice: 85, sessionLength: 50, rating: 4.8, reviewsCount: 97, schedule: WD,
  },
  {
    email: "davit@demo.ge", name: "დავით წერეთელი", title: "ფსიქოლოგი-კონსულტანტი",
    gender: "MALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=68",
    shortIntro: "დეპრესიისა და მარტოობის გრძნობასთან მუშაობა.",
    about: "ვეხმარები ადამიანებს, რომლებიც გრძნობენ სევდას, მარტოობასა და მოტივაციის დაკარგვას.",
    myApproach: "CBT — პრაქტიკული ნაბიჯები ყოველდღიური ცვლილებისთვის.",
    whoIWorkWith: "მოზრდილები დეპრესიული განწყობითა და მარტოობით.",
    howSessions: A_HOW, education: "კავკასიის უნივერსიტეტი, ფსიქოლოგია",
    specialties: ["depression", "selfEsteem", "workStress"], approaches: ["CBT", "psychodynamic"],
    languages: ["ka", "en"], yearsExperience: 5, sessionPrice: 65, sessionLength: 45, rating: 4.4, reviewsCount: 33,
    schedule: [[2, "10:00", "18:00"], [3, "10:00", "18:00"], [4, "10:00", "18:00"]],
  },
  {
    email: "elene@demo.ge", name: "ელენე ხარაძე", title: "კლინიკური ფსიქოლოგი",
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=31",
    shortIntro: "შფოთვითი აშლილობებისა და პანიკის შეტევების სპეციალისტი.",
    about: "10+ წელია ვეხმარები ადამიანებს შფოთვითი აშლილობებისა და პანიკის შეტევების მართვაში.",
    myApproach: "CBT და ACT-ის კომბინაცია მდგრადი შედეგისთვის.",
    whoIWorkWith: "მოზრდილები შფოთვითა და პანიკური შეტევებით.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო უნივერსიტეტი, კლინიკური ფსიქოლოგია",
    specialties: ["anxiety", "panic", "depression", "selfEsteem"], approaches: ["CBT", "ACT"],
    languages: ["ka", "en", "ru"], yearsExperience: 11, sessionPrice: 100, sessionLength: 50, rating: 4.9, reviewsCount: 142, schedule: WD,
  },
  {
    email: "keti@demo.ge", name: "ქეთი ლომიძე", title: "ფსიქოთერაპევტი",
    gender: "FEMALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=32",
    shortIntro: "დანაკარგთან, სევდასა და პიროვნულ ზრდაზე მუშაობა.",
    about: "ვეხმარები ადამიანებს დანაკარგისა და ცხოვრებისეული ცვლილებების გადატანაში.",
    myApproach: "ჰუმანისტურ-ეგზისტენციალური მიდგომა.",
    whoIWorkWith: "მოზრდილები, რომლებიც გადიან სევდას ან განშორებას.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო უნივერსიტეტი, ფსიქოლოგია",
    specialties: ["grief", "depression", "growth", "relationship"], approaches: ["humanistic", "psychodynamic"],
    languages: ["ka", "en"], yearsExperience: 13, sessionPrice: 105, sessionLength: 60, rating: 4.9, reviewsCount: 118, schedule: EVENING,
  },
  {
    email: "sandro@demo.ge", name: "სანდრო ქავთარაძე", title: "ფსიქოლოგი-კონსულტანტი",
    gender: "MALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=15",
    shortIntro: "პიროვნული განვითარება, ბალანსი და მაინდფულნესი.",
    about: "ვეხმარები ადამიანებს იპოვონ ბალანსი და გააცნობიერონ საკუთარი ღირებულებები.",
    myApproach: "მაინდფულნესზე დაფუძნებული ACT.",
    whoIWorkWith: "მოზრდილები, რომლებსაც სურთ ზრდა და ცხოვრების ბალანსი.",
    howSessions: A_HOW, education: "კავკასიის უნივერსიტეტი, ფსიქოლოგია",
    specialties: ["growth", "workStress", "selfEsteem", "anxiety"], approaches: ["ACT", "mindfulness"],
    languages: ["ka", "en", "ru"], yearsExperience: 7, sessionPrice: 80, sessionLength: 50, rating: 4.6, reviewsCount: 64,
    schedule: [[1, "11:00", "19:00"], [2, "11:00", "19:00"], [4, "11:00", "19:00"], [5, "11:00", "17:00"]],
  },

  // ---- ფსიქოთერაპევტები (4) ----
  {
    email: "irakli.therapy@demo.ge", name: "ირაკლი ნადირაძე", title: "ფსიქოთერაპევტი", category: "PSYCHOTHERAPIST",
    gender: "MALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=59",
    shortIntro: "გრძელვადიანი ფსიქოთერაპია დეპრესიასა და ტრავმაზე.",
    about: "ვმუშაობ ღრმა, გრძელვადიან თერაპიაზე, სადაც ვიკვლევთ განცდების ფესვებს.",
    myApproach: "ფსიქოდინამიკური და ეგზისტენციალური მიდგომა.", whoIWorkWith: "მოზრდილები ხანგრძლივი ემოციური სირთულეებით.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო უნივერსიტეტი, ფსიქოთერაპია",
    specialties: ["depression", "trauma", "grief"], approaches: ["psychodynamic", "humanistic"],
    languages: ["ka", "en"], yearsExperience: 15, sessionPrice: 110, sessionLength: 60, rating: 4.9, reviewsCount: 133, schedule: WD,
  },
  {
    email: "maka.therapy@demo.ge", name: "მაკა კვარაცხელია", title: "ფსიქოთერაპევტი", category: "PSYCHOTHERAPIST",
    gender: "FEMALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=26",
    shortIntro: "ურთიერთობები, ტრავმა და თვითშემეცნება.",
    about: "ვეხმარები ადამიანებს გაიაზრონ საკუთარი თავი და ურთიერთობები.",
    myApproach: "ინტეგრაციული ფსიქოთერაპია.", whoIWorkWith: "მოზრდილები და წყვილები.",
    howSessions: A_HOW, education: "ილიას სახელმწიფო უნივერსიტეტი, ფსიქოთერაპია",
    specialties: ["relationship", "trauma", "selfEsteem"], approaches: ["psychodynamic", "systemic"],
    languages: ["ka", "ru"], yearsExperience: 12, sessionPrice: 100, sessionLength: 60, rating: 4.8, reviewsCount: 91, schedule: EVENING,
  },
  {
    email: "zura.therapy@demo.ge", name: "ზურაბ გაბუნია", title: "ფსიქოთერაპევტი", category: "PSYCHOTHERAPIST",
    gender: "MALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=51",
    shortIntro: "შფოთვა, პანიკა და ემოციური რეგულაცია.",
    about: "ვმუშაობ შფოთვასთან და პანიკურ შეტევებთან მტკიცებულებებზე დაფუძნებული მეთოდებით.",
    myApproach: "CBT და სქემა-თერაპია.", whoIWorkWith: "მოზრდილები შფოთვითი აშლილობებით.",
    howSessions: A_HOW, education: "თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი",
    specialties: ["anxiety", "panic", "workStress"], approaches: ["CBT", "ACT"],
    languages: ["ka", "en"], yearsExperience: 10, sessionPrice: 95, sessionLength: 50, rating: 4.7, reviewsCount: 74, schedule: WD,
  },
  {
    email: "lika.therapy@demo.ge", name: "ლიკა თავაძე", title: "ფსიქოთერაპევტი", category: "PSYCHOTHERAPIST",
    gender: "FEMALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=20",
    shortIntro: "დანაკარგი, სევდა და ცხოვრებისეული ცვლილებები.",
    about: "თბილ და უსაფრთხო სივრცეში ვმუშაობ სევდასა და დანაკარგზე.",
    myApproach: "ჰუმანისტურ-ეგზისტენციალური.", whoIWorkWith: "მოზრდილები ცხოვრებისეული ცვლილებების პერიოდში.",
    howSessions: A_HOW, education: "კავკასიის უნივერსიტეტი, ფსიქოთერაპია",
    specialties: ["grief", "depression", "growth"], approaches: ["humanistic", "psychodynamic"],
    languages: ["ka"], yearsExperience: 9, sessionPrice: 90, sessionLength: 60, rating: 4.8, reviewsCount: 58, schedule: EVENING,
  },

  // ---- ფიტნეს მწვრთნელები (4) ----
  {
    email: "beka.fit@demo.ge", name: "ბექა ჩუბინიძე", title: "ფიტნეს მწვრთნელი", category: "FITNESS",
    specialization: "ძალისმიერი ვარჯიში და წონის კლება", serviceTags: ["ონლაინ ვარჯიში", "ძალისმიერი ვარჯიში", "წონის კლება"],
    gender: "MALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=13",
    shortIntro: "დაგეხმარები ჯანსაღი ჩვევებისა და ფიზიკური ფორმის აშენებაში.",
    about: "სერტიფიცირებული მწვრთნელი. ვქმნი ინდივიდუალურ სავარჯიშო გეგმებს.",
    myApproach: "თანდათანობითი, უსაფრთხო პროგრესი.", whoIWorkWith: "დამწყები და საშუალო დონის ადამიანები.",
    howSessions: "ვარჯიში ტარდება ონლაინ ან დარბაზში, 45–60 წუთი.",
    education: "საქართველოს ფიზიკური აღზრდის აკადემია",
    specialties: [], approaches: [], languages: ["ka", "en"],
    yearsExperience: 6, sessionPrice: 50, sessionLength: 60, rating: 4.7, reviewsCount: 88,
    schedule: [[1, "08:00", "20:00"], [3, "08:00", "20:00"], [5, "08:00", "18:00"], [6, "10:00", "16:00"]],
  },
  {
    email: "nino.fit@demo.ge", name: "ნინო ლომთაძე", title: "ფიტნეს მწვრთნელი", category: "FITNESS",
    specialization: "იოგა, მოქნილობა და აღდგენა", serviceTags: ["ონლაინ ვარჯიში", "მოქნილობა", "იოგა"],
    gender: "FEMALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=48",
    shortIntro: "იოგა და მოქნილობა სხეულისა და გონების ბალანსისთვის.",
    about: "ვასწავლი იოგას და ვეხმარები სტრესის შემცირებაში მოძრაობით.",
    myApproach: "ცნობიერი მოძრაობა და სუნთქვა.", whoIWorkWith: "ყველა დონის მოსურნე.",
    howSessions: "ონლაინ სესიები 45 წუთი.", education: "იოგას საერთაშორისო სერტიფიკატი (RYT-200)",
    specialties: [], approaches: [], languages: ["ka", "en"],
    yearsExperience: 5, sessionPrice: 45, sessionLength: 45, rating: 4.9, reviewsCount: 102,
    schedule: [[2, "09:00", "19:00"], [4, "09:00", "19:00"], [6, "10:00", "15:00"]],
  },
  {
    email: "temo.fit@demo.ge", name: "თემო ხურცილავა", title: "ფიტნეს მწვრთნელი", category: "FITNESS",
    specialization: "კარდიო და გამძლეობა", serviceTags: ["კარდიო", "წონის კლება", "ონლაინ ვარჯიში"],
    gender: "MALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=52",
    shortIntro: "ენერგია და გამძლეობა ყოველდღიური აქტივობისთვის.",
    about: "ვეხმარები ადამიანებს გაზარდონ ენერგია და გააუმჯობესონ ფიზიკური მდგომარეობა.",
    myApproach: "ინტერვალური ვარჯიში, მდგრადი ჩვევები.", whoIWorkWith: "დაკავებული პროფესიონალები.",
    howSessions: "ონლაინ ან პირისპირ, 45–60 წუთი.", education: "პერსონალური მწვრთნელის სერტიფიკატი",
    specialties: [], approaches: [], languages: ["ka"],
    yearsExperience: 8, sessionPrice: 55, sessionLength: 60, rating: 4.6, reviewsCount: 61,
    schedule: [[1, "07:00", "15:00"], [2, "07:00", "15:00"], [4, "07:00", "15:00"], [5, "07:00", "13:00"]],
  },
  {
    email: "mari.fit@demo.ge", name: "მარი გოგია", title: "ფიტნეს მწვრთნელი", category: "FITNESS",
    specialization: "მშობიარობის შემდგომი აღდგენა", serviceTags: ["ონლაინ ვარჯიში", "აღდგენა", "მოქნილობა"],
    gender: "FEMALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=16",
    shortIntro: "ნაზი, უსაფრთხო ვარჯიში სხეულის აღდგენისთვის.",
    about: "სპეციალიზდები ქალების აღდგენით ვარჯიშებში.",
    myApproach: "ინდივიდუალური და თანდათანობითი.", whoIWorkWith: "ქალები აღდგენის პერიოდში.",
    howSessions: "ონლაინ სესიები 45 წუთი.", education: "ფიზიკური რეაბილიტაციის კურსი",
    specialties: [], approaches: [], languages: ["ka", "en"],
    yearsExperience: 4, sessionPrice: 50, sessionLength: 45, rating: 4.8, reviewsCount: 47,
    schedule: [[2, "10:00", "18:00"], [3, "10:00", "18:00"], [5, "10:00", "16:00"]],
  },

  // ---- ნუტრიციოლოგები (4) ----
  {
    email: "eka.nutri@demo.ge", name: "ეკა ცინცაძე", title: "ნუტრიციოლოგი", category: "NUTRITION",
    specialization: "წონის მართვა და ჯანსაღი კვება", serviceTags: ["კვების გეგმა", "წონის მართვა", "ჯანსაღი კვება"],
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=25",
    shortIntro: "ჯანსაღი კვების მდგრადი ჩვევები ულტიმატუმების გარეშე.",
    about: "ვქმნი ინდივიდუალურ კვების გეგმებს რეალურ ცხოვრებაზე მორგებით.",
    myApproach: "მდგრადი ცვლილება, დიეტების გარეშე.", whoIWorkWith: "მოზრდილები, ვისაც სურს ჯანსაღი კვება.",
    howSessions: "კონსულტაცია ონლაინ ან პირისპირ, 45 წუთი.", education: "თბილისის სახელმწიფო სამედიცინო უნივერსიტეტი, დიეტოლოგია",
    specialties: [], approaches: [], languages: ["ka", "en"],
    yearsExperience: 9, sessionPrice: 60, sessionLength: 45, rating: 4.8, reviewsCount: 79,
    schedule: [[1, "10:00", "18:00"], [3, "10:00", "18:00"], [5, "10:00", "16:00"]],
  },
  {
    email: "dato.nutri@demo.ge", name: "დათო კობახიძე", title: "ნუტრიციოლოგი", category: "NUTRITION",
    specialization: "სპორტული კვება", serviceTags: ["სპორტული კვება", "კვების გეგმა", "წონის მართვა"],
    gender: "MALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=60",
    shortIntro: "კვება ვარჯიშისა და მაქსიმალური ენერგიისთვის.",
    about: "ვეხმარები აქტიურ ადამიანებს კვების ოპტიმიზაციაში.",
    myApproach: "მეცნიერებაზე დაფუძნებული, პრაქტიკული.", whoIWorkWith: "აქტიური ადამიანები და სპორტსმენები.",
    howSessions: "ონლაინ კონსულტაცია 45 წუთი.", education: "სპორტული კვების სერტიფიკატი",
    specialties: [], approaches: [], languages: ["ka", "en", "ru"],
    yearsExperience: 7, sessionPrice: 65, sessionLength: 45, rating: 4.7, reviewsCount: 54,
    schedule: [[2, "11:00", "19:00"], [4, "11:00", "19:00"], [6, "11:00", "15:00"]],
  },
  {
    email: "salome.nutri@demo.ge", name: "სალომე ონიანი", title: "ნუტრიციოლოგი", category: "NUTRITION",
    specialization: "ჯანსაღი ჩვევები და ენერგია", serviceTags: ["ჯანსაღი კვება", "კვების გეგმა"],
    gender: "FEMALE", sessionMode: "BOTH", photoUrl: "https://i.pravatar.cc/400?img=30",
    shortIntro: "პატარა ცვლილებები, დიდი შედეგი ენერგიისთვის.",
    about: "ვეხმარები ადამიანებს ააშენონ ჯანსაღი ურთიერთობა საკვებთან.",
    myApproach: "ნაბიჯ-ნაბიჯ, დანაშაულის გრძნობის გარეშე.", whoIWorkWith: "დაკავებული ადამიანები.",
    howSessions: "ონლაინ ან პირისპირ, 45 წუთი.", education: "ნუტრიციოლოგიის მაგისტრი",
    specialties: [], approaches: [], languages: ["ka"],
    yearsExperience: 5, sessionPrice: 55, sessionLength: 45, rating: 4.9, reviewsCount: 66,
    schedule: [[1, "09:00", "17:00"], [2, "09:00", "17:00"], [4, "09:00", "17:00"]],
  },
  {
    email: "giorgi.nutri@demo.ge", name: "გიორგი წიკლაური", title: "ნუტრიციოლოგი", category: "NUTRITION",
    specialization: "საჭმლის მომნელებელი ჯანმრთელობა", serviceTags: ["კვების გეგმა", "ჯანსაღი კვება"],
    gender: "MALE", sessionMode: "ONLINE", photoUrl: "https://i.pravatar.cc/400?img=57",
    shortIntro: "კვება ნაწლავებისა და საერთო კეთილდღეობისთვის.",
    about: "ვმუშაობ საჭმლის მონელებასა და კვებით ტოლერანტობაზე.",
    myApproach: "ინდივიდუალური, მტკიცებულებებზე დაფუძნებული.", whoIWorkWith: "მოზრდილები საჭმლის მონელების საკითხებით.",
    howSessions: "ონლაინ კონსულტაცია 45 წუთი.", education: "კლინიკური ნუტრიციოლოგია",
    specialties: [], approaches: [], languages: ["ka", "en"],
    yearsExperience: 8, sessionPrice: 60, sessionLength: 45, rating: 4.6, reviewsCount: 43,
    schedule: [[2, "10:00", "18:00"], [3, "10:00", "18:00"], [5, "10:00", "16:00"]],
  },
];

function toIso(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

async function main() {
  console.log("🌱 Seeding database...");

  await prisma.goalProgress.deleteMany();
  await prisma.sessionReflection.deleteMany();
  await prisma.review.deleteMany();
  await prisma.videoSession.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.moodEntry.deleteMany();
  await prisma.therapyGoal.deleteMany();
  await prisma.questionnaireAnswer.deleteMany();
  await prisma.questionnaire.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.psychologist.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.user.deleteMany();
  await prisma.therapyApproach.deleteMany();

  await prisma.specialistCategory.deleteMany();
  await prisma.therapyApproach.createMany({ data: APPROACH_SEED });
  await prisma.specialistCategory.createMany({ data: CATEGORY_SEED });

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  // Plain demo patient
  await prisma.user.create({
    data: {
      email: "nino.patient@demo.ge", name: "ნინო მგელაძე", passwordHash, role: "PATIENT",
      patient: { create: { avatarUrl: "https://i.pravatar.cc/200?img=24" } },
    },
  });

  // Example patient — completed questionnaire so recommendations are personalized
  const struggles = ["anxiety", "workStress", "sleep"];
  const goals = ["stressReduction", "balance", "confidence"];
  const examplePatient = await prisma.user.create({
    data: {
      email: "patient@demo.com", name: "დემო მომხმარებელი", passwordHash, role: "PATIENT",
      patient: {
        create: {
          avatarUrl: "https://i.pravatar.cc/200?img=15",
          questionnaires: {
            create: {
              struggles: serialize(struggles), severity: "SIGNIFICANT", goals: serialize(goals),
              preferredGender: "ANY", preferredLanguage: "ka", sessionMode: "BOTH",
              budget: 120, preferredTime: "evening", ageGroup: "adult", attendedBefore: false,
              wellbeing: JSON.stringify([
                { key: "sleep", value: 2 }, { key: "tension", value: 2 }, { key: "interest", value: 1 },
                { key: "energy", value: 2 }, { key: "focus", value: 1 }, { key: "lonely", value: 1 },
              ]),
            },
          },
        },
      },
    },
    include: { patient: true },
  });
  const examplePatientId = examplePatient.patient!.id;

  // Psychologists
  const created = [];
  for (const p of PSYCHOLOGISTS) {
    const user = await prisma.user.create({
      data: {
        email: p.email, name: p.name, passwordHash, role: "PSYCHOLOGIST",
        psychologist: {
          create: {
            title: p.title, gender: p.gender, sessionMode: p.sessionMode, onlineOnly: p.sessionMode === "ONLINE",
            category: p.category ?? "PSYCHOLOGIST", specialization: p.specialization ?? null,
            serviceTags: serialize(p.serviceTags ?? []),
            photoUrl: p.photoUrl, shortIntro: p.shortIntro, about: p.about, myApproach: p.myApproach,
            whoIWorkWith: p.whoIWorkWith, howSessions: p.howSessions, education: p.education,
            specialties: serialize(p.specialties), approaches: serialize(p.approaches), languages: serialize(p.languages),
            yearsExperience: p.yearsExperience, sessionPrice: p.sessionPrice, sessionLength: p.sessionLength,
            rating: p.rating, reviewsCount: p.reviewsCount, isProfileComplete: true,
            availabilities: {
              create: p.schedule.map(([dayOfWeek, startTime, endTime, breakStart, breakEnd]) => ({
                dayOfWeek, startTime, endTime, breakStart: breakStart ?? null, breakEnd: breakEnd ?? null,
              })),
            },
          },
        },
      },
      include: { psychologist: true },
    });
    created.push(user.psychologist!);
  }

  // Example patient: 30 days of mood history (trending upward, some gaps)
  const base = toIso(new Date());
  const moodRows: { patientId: string; date: Date; mood: number; label: string }[] = [];
  const labels: Record<number, string> = { 1: "რთულად ვარ", 2: "ვღელავ", 4: "მშვიდად", 5: "კარგად" };
  for (let i = 29; i >= 0; i--) {
    if (i % 5 === 3) continue; // leave gaps
    const d = new Date(base);
    d.setDate(base.getDate() - i);
    const trend = (29 - i) / 29; // 0..1 upward
    const noise = ((i * 7) % 3) - 1;
    let mood = Math.round(2 + trend * 2.5 + noise);
    mood = Math.max(1, Math.min(5, mood === 3 ? 4 : mood));
    moodRows.push({ patientId: examplePatientId, date: d, mood, label: labels[mood] ?? "მშვიდად" });
  }
  await prisma.moodEntry.createMany({ data: moodRows });

  // Example patient: therapy goals
  await prisma.therapyGoal.createMany({
    data: [
      { patientId: examplePatientId, title: "ნაკლები შფოთვა", category: "lessAnxiety", progress: 40 },
      { patientId: examplePatientId, title: "უკეთესი ძილი", category: "sleep", progress: 60 },
      { patientId: examplePatientId, title: "მეტი თავდაჯერებულობა", category: "confidence", progress: 25 },
    ],
  });

  // Sample upcoming bookings
  const soon = toIso(new Date());
  soon.setDate(soon.getDate() + 2);
  const bookingsData = [
    { patientId: examplePatientId, psychId: created[0].id, time: "18:00", len: created[0].sessionLength },
  ];
  for (const [i, b] of bookingsData.entries()) {
    const room = `psyconnect-demo-${Date.now().toString(36)}-${i}`;
    const [h, m] = b.time.split(":").map(Number);
    const endMin = h * 60 + m + b.len;
    const endTime = `${String(Math.floor(endMin / 60)).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;
    await prisma.booking.create({
      data: {
        patientId: b.patientId, psychologistId: b.psychId, date: soon, startTime: b.time, endTime,
        status: "CONFIRMED", roomName: room,
        videoSession: { create: { roomName: room, provider: "jitsi" } },
      },
    });
  }

  console.log(`✅ Seeded: 2 patients, ${created.length} specialists (${CATEGORY_SEED.length} categories), mood history + goals.`);
  console.log(`   Password for all demo accounts: ${DEMO_PASSWORD}`);
  console.log(`   Example logins → patient@demo.com  ·  doctor@demo.com`);
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
