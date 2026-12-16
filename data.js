/* FirstAid Salone – shared first-aid content (English + Krio)
   Based on Red Cross / WHO first-aid guidance. Used by Home, Emergencies, Guide and Quiz. */
/* PHOTOS: topics listed here use images/<name>.jpg (a real photo); the others use images/<name>.png (an illustration).
   Example: const PHOTOS = ["hero", "burns", "cpr"];
   Names you can use: hero, bleeding, burns, choking, cpr, snake, seizure, fainting, fracture, drowning, poisoning */
const PHOTOS = ["hero", "bleeding", "burns", "choking", "cpr", "snake", "seizure", "fainting", "fracture", "drowning", "poisoning"];

const NUMBERS = [
  { n: "+232 34 821518", tel: "+23234821518", label: "FirstAid Salone Helpline", kr: "FirstAid Salone Ɛlplayn", main: true },
  { n: "112", label: "National emergency", kr: "Nashonal emajensi" },
  { n: "117", label: "Ministry of Health line", kr: "Ministri ɔf Elt" },
  { n: "113", label: "Fire Force", kr: "Fayaman dem" },
  { n: "115", label: "Red Cross", kr: "Red Kros" }
];

const TOPICS = [
  {
    id: "bleeding", icon: "🩸", color: "#E0314B",
    title: "Heavy bleeding", kr: "Bad bad blɔd",
    short: "Stop the blood with firm pressure.",
    steps: [
      ["Stay safe. Cover your hands with gloves or a plastic bag if you can.", "Protɛkt yusɛf. Kɔba yu an wit glɔv ɔ plastik bag if yu ebul."],
      ["Press hard on the wound with a clean cloth. Keep pressing for 10 minutes. Do not lift it to check.", "Prɛs am trɔng pan di wund wit klin klos. Kɔntinyu fɔ 10 minit. Nɔ lif am fɔ chɛk."],
      ["If blood soaks through, put another cloth on top. Do not remove the first one.", "If di blɔd kam tru, put ɔda klos pan am. Nɔ pul di fɔs wan."],
      ["Raise the injured arm or leg above the heart, if no bone is broken.", "Es di an ɔ fut we wund pas di at, if bon nɔ brok."],
      ["Lay the person down, keep them warm, and get them to hospital fast.", "Ledɔm di pɔsin, kip am wam, ɛn kɛr am go ɔspitul kwik kwik."]
    ],
    dont: ["Do not pull out an object stuck in the wound – press around it.", "Do not put ash, coffee, dirt or herbs on the wound."]
  },
  {
    id: "burns", icon: "🔥", color: "#FF6A3D",
    title: "Burns", kr: "Bɔn",
    short: "Cool it with running water for 20 minutes.",
    steps: [
      ["Move the person away from the fire or heat. For electric burns, switch off the power first.", "Pul di pɔsin kɔmɔt nia di faya. If na kɛrɛnt, ɔf di layt fɔs."],
      ["Cool the burn under cool running water for 20 minutes.", "Pɔ kol wata we de rɔn pan di bɔn fɔ 20 minit."],
      ["Remove rings, watches and tight clothes near the burn – unless they are stuck to the skin.", "Pul ring, wach ɛn tayt klos nia di bɔn – pas if dɛn stik pan di skin."],
      ["Cover it loosely with clean cling film or a clean plastic bag.", "Kɔba am saful wit klin plastik."],
      ["Go to hospital if the burn is bigger than the person's hand, or on the face, hands or private parts, or for any child.", "Go ɔspitul if di bɔn big pas di pɔsin in an, ɔ pan fes, an, ɔ privet pat, ɔ if na pikin."]
    ],
    dont: ["Do not use ice, butter, palm oil, toothpaste or egg.", "Do not burst blisters."]
  },
  {
    id: "choking", icon: "😮‍💨", color: "#6D3FE0",
    title: "Choking", kr: "Chok",
    short: "5 back blows, then 5 belly thrusts.",
    steps: [
      ["Ask: \"Are you choking?\" If they can cough, tell them to keep coughing.", "Aks: \"Yu de chok?\" If i ebul kɔf, tɛl am fɔ kɔntinyu fɔ kɔf."],
      ["If they cannot breathe or cough, lean them forward and give 5 firm blows between the shoulder blades.", "If i nɔ ebul blo ɔ kɔf, bɛn am fɔwad ɛn nak am 5 tɛm trɔng bitwin in sholda."],
      ["Then give 5 belly thrusts: stand behind, put your fist above the belly button, pull in and up hard.", "Afta dat, tinap biɛn am, put yu fis ɔp in bɛlɛ-bɔtin, pul am in ɛn ɔp trɔng 5 tɛm."],
      ["Repeat 5 back blows and 5 belly thrusts until the object comes out.", "Du di 5 nak ɛn 5 pul bak bak te di tin kɔmɔt."],
      ["If they collapse, call 112 and start CPR.", "If i fɔdɔm, kɔl 112 ɛn bigin CPR."]
    ],
    dont: ["Do not push your fingers blindly into the mouth.", "For babies under 1 year: back blows and chest pushes only – no belly thrusts."]
  },
  {
    id: "cpr", icon: "❤️", color: "#D61F4E",
    title: "Not breathing (CPR)", kr: "Nɔ de blo (CPR)",
    short: "Push hard and fast in the centre of the chest.",
    steps: [
      ["Check it is safe. Tap their shoulders and shout: \"Are you OK?\"", "Chɛk se no denja de. Tap in sholda ɛn ala: \"Yu ɔrayt?\""],
      ["Look for normal breathing for 10 seconds. If not breathing, call 112 – put the phone on speaker.", "Luk if i de blo fayn fɔ 10 sɛkɔn. If i nɔ de blo, kɔl 112 – put di fon pan spika."],
      ["Put the heel of your hand in the centre of the chest, your other hand on top.", "Put di bɔtɔm pat ɔf yu an na di midul ɔf di chɛst, ɛn yu ɔda an pan am."],
      ["Push hard and fast: 5–6 cm deep, 100–120 times a minute. Use the CPR Coach for the beat.", "Prɛs trɔng ɛn kwik: 5–6 sɛntimita dip, 100–120 tɛm ɛvri minit. Yuz di CPR Coach fɔ di bit."],
      ["Do not stop until help arrives or the person starts breathing normally.", "Nɔ tap te ɛp kam ɔ di pɔsin bigin blo fayn."]
    ],
    dont: ["Do not stop to check too often.", "If you are trained, give 2 rescue breaths after every 30 pushes."]
  },
  {
    id: "snake", icon: "🐍", color: "#12925A",
    title: "Snake bite", kr: "Snek bit",
    short: "Keep still and go to hospital.",
    steps: [
      ["Move away from the snake. Do not try to catch or kill it.", "Kɔmɔt nia di snek. Nɔ tray fɔ ketch am ɔ kil am."],
      ["Keep the person still and calm. Moving spreads the poison.", "Mek di pɔsin nɔ muf ɛn kam dɔŋ. If i muf, di pɔyzin go spred."],
      ["Remove rings, watches and tight clothes from the bitten arm or leg.", "Pul ring, wach ɛn tayt klos na di an ɔ fut we snek bit."],
      ["Keep the bitten part still with a splint, at or below heart level.", "Kip di pat we snek bit stil wit stik, nɔ es am pas di at."],
      ["Get to hospital fast. Remember the time of the bite and what the snake looked like.", "Kɛr am go ɔspitul kwik. Mɛmba di tɛm ɛn aw di snek bin tan."]
    ],
    dont: ["Do not cut, suck or tie the bite.", "Do not use black stone, herbs or alcohol."]
  },
  {
    id: "seizure", icon: "⚡", color: "#E07B00",
    title: "Seizure (fits)", kr: "Fit",
    short: "Protect the head and time it.",
    steps: [
      ["Stay calm and check the time when the seizure starts.", "Kam dɔŋ ɛn luk di tɛm we di fit bigin."],
      ["Move hard or sharp things away. Put something soft under the head.", "Pul ad ɔ shap tin dɛn kɔmɔt. Put sɔntin sɔfta ɔnda in ed."],
      ["Do not hold them down. Do not put anything in the mouth – not even a spoon.", "Nɔ ol am dɔŋ. Nɔ put ɛnitin na in mɔt – ivin spun."],
      ["When the shaking stops, roll them onto their side and check breathing.", "We di shek tap, tɔn am pan in sayd ɛn chɛk if i de blo."],
      ["Call 112 if it lasts more than 5 minutes, happens again, or they do not wake up.", "Kɔl 112 if i pas 5 minit, ɔ i bigin bak, ɔ i nɔ wek."]
    ],
    dont: ["Do not give food or drink until fully awake.", "Do not pour water on the person."]
  },
  {
    id: "fainting", icon: "😵", color: "#0E9488",
    title: "Fainting", kr: "Fɔdɔm",
    short: "Lay them down and raise the legs.",
    steps: [
      ["Lay the person flat on their back.", "Ledɔm di pɔsin flat pan in bak."],
      ["Raise their legs about 30 cm (one foot) on a bag or chair.", "Es in fut lɛk 30 sɛntimita pan bag ɔ chia."],
      ["Loosen tight clothes and give them fresh air.", "Lus tayt klos ɛn gi am fresh briz."],
      ["When they wake, help them sit up slowly. Give water once fully alert.", "We i wek, ɛp am fɔ sidɔm saful. Gi am wata we i dɔn wek fayn."],
      ["If they do not wake in 1–2 minutes, check breathing and call 112.", "If i nɔ wek insay 1–2 minit, chɛk if i de blo ɛn kɔl 112."]
    ],
    dont: ["Do not splash water on the face.", "Do not make them stand up quickly."]
  },
  {
    id: "fracture", icon: "🦴", color: "#475569",
    title: "Broken bone", kr: "Brok bon",
    short: "Keep it still and support it.",
    steps: [
      ["Keep the injured part still. Do not try to straighten it.", "Kip di pat we wund stil. Nɔ tray fɔ strɛt am."],
      ["Support it with padding, a sling, or a splint (stick or rolled newspaper) tied above and below.", "Sɔpɔt am wit klos, slin, ɔ stik ɔ pepa we yu rol, tay am ɔp ɛn dɔŋ."],
      ["Put a cold pack wrapped in cloth on it for 20 minutes to reduce swelling.", "Put kol tin we yu rap wit klos pan am fɔ 20 minit fɔ mek i nɔ swɛl."],
      ["If the bone is through the skin, cover it with a clean cloth. Do not push it back.", "If di bon kɔmɔt na skin, kɔba am wit klin klos. Nɔ push am bak."],
      ["Take the person to hospital. Do not give food or drink.", "Kɛr di pɔsin go ɔspitul. Nɔ gi am it ɔ drink."]
    ],
    dont: ["Do not massage or pull the injured part.", "Do not let a bone-setter twist it before an X-ray."]
  },
  {
    id: "drowning", icon: "🌊", color: "#1D4ED8",
    title: "Drowning", kr: "Dron",
    short: "Reach, throw – don't jump in.",
    steps: [
      ["Do not jump in unless you are trained. Reach with a stick or rope, or throw something that floats.", "Nɔ jɔmp insay pas yu dɔn lan. Yuz stik ɔ rop, ɔ trowe sɔntin we de flot."],
      ["Once out of the water, lay them on their back and check breathing.", "We i kɔmɔt na wata, ledɔm am pan in bak ɛn chɛk if i de blo."],
      ["If not breathing, call 112 and start CPR straight away.", "If i nɔ de blo, kɔl 112 ɛn bigin CPR wantɛm wantɛm."],
      ["If breathing, roll them onto their side and keep them warm.", "If i de blo, tɔn am pan in sayd ɛn kip am wam."],
      ["Always go to hospital – even if they seem fine.", "Ɔltɛm go ɔspitul – ivin if i tan lɛk se i ɔrayt."]
    ],
    dont: ["Do not hang the person upside down to drain water.", "Do not leave them alone."]
  },
  {
    id: "poisoning", icon: "☠️", color: "#7E22CE",
    title: "Poisoning", kr: "Pɔyzin",
    short: "Don't make them vomit. Keep the container.",
    steps: [
      ["Find out what they took, how much and when. Keep the bottle or packet.", "Fɛn wetin i tek, omɔs, ɛn wetin tɛm. Kip di bɔtul ɔ pakɛt."],
      ["Do not make them vomit. Do not give milk or palm oil.", "Nɔ mek i vɔmit. Nɔ gi am milk ɔ pamɔyl."],
      ["If it is on the skin or in the eyes, rinse with clean water for 15–20 minutes.", "If i de pan skin ɔ na yay, was am wit klin wata fɔ 15–20 minit."],
      ["If they are asleep but breathing, roll them onto their side. If not breathing, start CPR.", "If i slip bɔt i de blo, tɔn am pan in sayd. If i nɔ de blo, bigin CPR."],
      ["Go to hospital fast and take the container with you.", "Go ɔspitul kwik ɛn kɛr di bɔtul go."]
    ],
    dont: ["Do not give anything to eat or drink.", "Do not wait for signs – act early."]
  }
];
