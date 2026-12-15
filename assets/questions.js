/* Pyaar Ki Pariksha - Question Bank
   Format: { id, cat, q, o:[4 suggested options] }
   {ladka|ladki} jaisa token sender ke gender ke hisaab se badalta hai.
   Sender har option edit kar sakta hai aur sahi jawab khud chunta hai. */
window.PKP_CATS = [
  { id: "cute",   label: "Cute",        emoji: "💕" },
  { id: "funny",  label: "Funny",       emoji: "😂" },
  { id: "habits", label: "Aadatein",    emoji: "🍕" },
  { id: "deep",   label: "Deep",        emoji: "🌙" },
  { id: "spicy",  label: "Spicy",       emoji: "🌶️", warn: true }
];

window.PKP_QUESTIONS = [
  // ---------- CUTE ----------
  { id: "c01", cat: "cute", q: "Hum pehli baar kahan mile the?", o: ["College / School", "Kisi dost ke through", "Instagram / Online", "Office / Kaam pe"] },
  { id: "c02", cat: "cute", q: "Maine tumhe pehla message kya bheja tha?", o: ["Hi / Hello", "Ek meme", "Story ka reply", "Kuch yaad hi nahi 😅"] },
  { id: "c03", cat: "cute", q: "Hamari pehli date kahan thi?", o: ["Cafe", "Movie", "Street food", "Long drive"] },
  { id: "c04", cat: "cute", q: "Pehli baar milke maine tumhare baare mein kya socha tha?", o: ["Kitni cute hai / hai", "Thoda attitude hai", "Bahut funny hai", "Ye toh meri hone wali hai 😌"] },
  { id: "c05", cat: "cute", q: "Main tumhe pyaar se kya bulata/bulati hoon?", o: ["Babu", "Jaan", "Naam se hi", "Kuch funny naam"] },
  { id: "c06", cat: "cute", q: "Mujhe tumhari kaunsi cheez sabse zyada pasand hai?", o: ["Smile", "Aankhein", "Baatein", "Care karna"] },
  { id: "c07", cat: "cute", q: "Hamara 'apna gaana' kaunsa hai?", o: ["Koi romantic Bollywood song", "Koi Punjabi song", "Koi English song", "Abhi tak koi nahi 😢"] },
  { id: "c08", cat: "cute", q: "Maine tumhe pehla gift kya diya tha?", o: ["Chocolate", "Phool", "Teddy / Soft toy", "Kuch handmade"] },
  { id: "c09", cat: "cute", q: "Hum dono ki sabse yaadgaar trip / outing kaunsi thi?", o: ["Beach", "Pahaad", "Shehar mein ghoomna", "Abhi tak hui hi nahi"] },
  { id: "c10", cat: "cute", q: "Pehli baar maine 'I love you' kaise bola tha?", o: ["Text pe", "Call pe", "Saamne se", "Tumne pehle bola tha 😏"] },
  { id: "c11", cat: "cute", q: "Mujhe kis baat pe sabse zyada blush aata hai?", o: ["Jab tum compliment karte/karti ho", "Jab tum dekhte/dekhti ho", "Jab tum care karte/karti ho", "Main kabhi blush nahi karta/karti 😎"] },
  { id: "c12", cat: "cute", q: "Mera favourite photo hum dono ka kaunsa hai?", o: ["Pehli date wala", "Mirror selfie", "Kisi trip wala", "Candid wala"] },
  { id: "c13", cat: "cute", q: "Hamari anniversary kis mahine mein hai?", o: ["Jan - Mar", "Apr - Jun", "Jul - Sep", "Oct - Dec"] },
  { id: "c14", cat: "cute", q: "Main tumhe kab sabse zyada miss karta/karti hoon?", o: ["Raat ko sone se pehle", "Subah uthte hi", "Jab bore hota/hoti hoon", "Har waqt 🥺"] },
  { id: "c15", cat: "cute", q: "Mere hisaab se hum dono mein se pehle kisne crush kiya tha?", o: ["Maine", "Tumne", "Dono ne ek saath", "Abhi bhi confusion hai"] },
  { id: "c16", cat: "cute", q: "Agar hum ek movie ke characters hote, toh kaunsi movie?", o: ["Jab We Met", "Yeh Jawaani Hai Deewani", "DDLJ", "Koi comedy movie 😂"] },
  { id: "c17", cat: "cute", q: "Mujhe tumse milne ke baad sabse pehle kya karna pasand hai?", o: ["Hug", "Khaana khana", "Baatein karna", "Photo lena"] },
  { id: "c18", cat: "cute", q: "Tumhara kaunsa message padhke main sabse zyada khush hota/hoti hoon?", o: ["Good morning", "Miss you", "Khana khaya?", "Random meme"] },
  { id: "c19", cat: "cute", q: "Hum dono ka future ghar kahan hoga (mere sapne mein)?", o: ["Bade shehar mein flat", "Pahaadon mein", "Beach ke paas", "Videsh mein"] },
  { id: "c20", cat: "cute", q: "Main tumhare liye kya cheez sabse zyada karta/karti hoon?", o: ["Late night calls", "Surprise dena", "Khaana order karna", "Pareshaan karna 😜"] },
  { id: "c21", cat: "cute", q: "Tumhari kaunsi aadat mujhe sabse cute lagti hai?", o: ["Gussa karna", "Bachchon jaisi baatein", "Khaane ke liye excitement", "Neend mein baatein"] },
  { id: "c22", cat: "cute", q: "Pehli baar haath kahan pakda tha?", o: ["Movie mein", "Road cross karte hue", "Bike / scooty pe", "Yaad nahi 🙈"] },

  // ---------- FUNNY ----------
  { id: "f01", cat: "funny", q: "Mera sabse bekaar joke kaunsa hota hai?", o: ["Dad jokes", "PJ", "Meme wale jokes", "Mere sab jokes amazing hain 😤"] },
  { id: "f02", cat: "funny", q: "Agar main ek janwar hota/hoti toh kaunsa hota/hoti?", o: ["Billi 🐱", "Kutta 🐶", "Panda 🐼", "Bandar 🐒"] },
  { id: "f03", cat: "funny", q: "Main sabse zyada kis cheez se darta/darti hoon?", o: ["Cockroach 🪳", "Andhera", "Injection 💉", "Mummy-Papa 😅"] },
  { id: "f04", cat: "funny", q: "Mera sabse zyada use hone wala emoji kaunsa hai?", o: ["😂", "🥺", "😒", "❤️"] },
  { id: "f05", cat: "funny", q: "Phone mein meri sabse badi problem kya hai?", o: ["Storage full", "Battery low", "Screen tooti hui", "Hazaar tabs khule"] },
  { id: "f06", cat: "funny", q: "Main kitni der mein 'bas 5 minute' mein ready hota/hoti hoon?", o: ["Sach mein 5 min", "15 min", "30 min", "1 ghanta 💀"] },
  { id: "f07", cat: "funny", q: "Agar mujhe 1 crore mil jaaye toh sabse pehle kya karunga/karungi?", o: ["Trip pe jaaunga/jaaungi", "Gaadi lunga/lungi", "Ghar walon ko dunga/dungi", "Tumhare liye kuch lunga/lungi"] },
  { id: "f08", cat: "funny", q: "Mera sabse cringe moment kaunsa tha?", o: ["Galat insaan ko text", "Sabke saamne gir gaya/gayi", "Galat naam le liya", "Main cringe nahi karta/karti"] },
  { id: "f09", cat: "funny", q: "Main shower mein kya karta/karti hoon?", o: ["Gaana gaata/gaati hoon", "Life ke decisions leta/leti hoon", "Jaldi nikal aata/aati hoon", "Sochta/Sochti rehta/rehti hoon"] },
  { id: "f10", cat: "funny", q: "Agar zombie attack ho toh main kya karunga/karungi?", o: ["Sabse pehle bhaag jaaunga/jaaungi", "Tumhe bachaunga/bachaungi", "Zombie ban jaaunga/jaaungi", "So jaaunga/jaaungi"] },
  { id: "f11", cat: "funny", q: "Mera sabse bada talent kya hai?", o: ["Kahin bhi so jaana", "Khaana khatam karna", "Overthinking", "Bahaane banana"] },
  { id: "f12", cat: "funny", q: "Main sabse zyada paise kis cheez pe udaata/udaati hoon?", o: ["Khaana order karna", "Kapde", "Gadgets", "Pata nahi kahan jaate hain"] },
  { id: "f13", cat: "funny", q: "Raat ko 2 baje main kya kar raha/rahi hota/hoti hoon?", o: ["Reels scroll", "Tumse baat", "Khaana dhoondh raha/rahi", "So raha/rahi (jhooth)"] },
  { id: "f14", cat: "funny", q: "Agar mera ek reality show hota toh uska naam kya hota?", o: ["Neend Ka Raja/Rani", "Bhookha Insaan", "Overthinker Pro Max", "Drama Queen/King"] },
  { id: "f15", cat: "funny", q: "Main kis cheez mein sabse bura/buri hoon?", o: ["Directions yaad rakhna", "Time pe aana", "Cooking", "Reply jaldi karna"] },
  { id: "f16", cat: "funny", q: "Mujhe gussa aane pe main kya karta/karti hoon?", o: ["Chup ho jaata/jaati hoon", "Khaana khaata/khaati hoon", "Ladta/Ladti hoon", "So jaata/jaati hoon"] },
  { id: "f17", cat: "funny", q: "Mera sabse bada 'red flag' kya hai? 🚩", o: ["Late reply", "Overthinking", "Bhookh lagne pe gussa", "Mujh mein koi red flag nahi 😇"] },
  { id: "f18", cat: "funny", q: "Agar main ek din ke liye invisible ho jaaun toh kya karunga/karungi?", o: ["Tumhe pareshaan", "Free ka khaana", "Sabki baatein sunna", "Ghar pe hi so jaana"] },
  { id: "f19", cat: "funny", q: "Main kis cheez ka bahaana sabse zyada banata/banati hoon?", o: ["Network nahi tha", "So gaya/gayi tha/thi", "Phone silent pe tha", "Ghar pe log the"] },
  { id: "f20", cat: "funny", q: "Hum dono mein se zyada drama kaun karta hai?", o: ["Main", "Tum", "Dono barabar", "Drama? Kaunsa drama? 🙄"] },
  { id: "f21", cat: "funny", q: "Mera sabse ajeeb khaane ka combination kya hai?", o: ["Maggi with ketchup", "Chai with biscuit dubo ke", "Ice cream ke saath chips", "Main normal khaata/khaati hoon"] },
  { id: "f22", cat: "funny", q: "Agar meri life ek movie hoti toh genre kya hota?", o: ["Comedy", "Romance", "Horror", "Drama"] },

  // ---------- AADATEIN / FAVOURITES ----------
  { id: "h01", cat: "habits", q: "Mera favourite khaana kya hai?", o: ["Biryani", "Pizza", "Pani Puri", "Momos"] },
  { id: "h02", cat: "habits", q: "Meri favourite meethi cheez kya hai?", o: ["Ice cream", "Chocolate", "Gulab jamun", "Rasmalai"] },
  { id: "h03", cat: "habits", q: "Main chai pasand karta/karti hoon ya coffee?", o: ["Chai", "Coffee", "Dono", "Kuch nahi"] },
  { id: "h04", cat: "habits", q: "Mera favourite colour kaunsa hai?", o: ["Black", "White", "Blue", "Pink"] },
  { id: "h05", cat: "habits", q: "Mera favourite actor / actress kaun hai?", o: ["Shah Rukh Khan", "Ranbir Kapoor", "Alia Bhatt", "Koi aur"] },
  { id: "h06", cat: "habits", q: "Main kaunse season ka fan hoon?", o: ["Sardi", "Garmi", "Baarish", "Koi bhi nahi"] },
  { id: "h07", cat: "habits", q: "Mera favourite cartoon / anime kaunsa tha bachpan mein?", o: ["Doraemon", "Shinchan", "Tom & Jerry", "Pokemon"] },
  { id: "h08", cat: "habits", q: "Mera shoe size kitna hai?", o: ["5-6", "7-8", "9-10", "11+"] },
  { id: "h09", cat: "habits", q: "Main subah kitne baje uthta/uthti hoon (asli mein)?", o: ["6 baje se pehle", "7-8 baje", "9-10 baje", "12 baje ke baad 😴"] },
  { id: "h10", cat: "habits", q: "Mera favourite app kaunsa hai?", o: ["Instagram", "YouTube", "WhatsApp", "Snapchat"] },
  { id: "h11", cat: "habits", q: "Main kaunsa game sabse zyada khelta/khelti hoon?", o: ["BGMI / Free Fire", "Ludo", "Candy Crush", "Main game nahi khelta/khelti"] },
  { id: "h12", cat: "habits", q: "Mera favourite fast food joint kaunsa hai?", o: ["McDonald's", "Domino's", "KFC", "Local thele wale bhaiya"] },
  { id: "h13", cat: "habits", q: "Main ice cream ka kaunsa flavour lunga/lungi?", o: ["Chocolate", "Vanilla", "Butterscotch", "Mango"] },
  { id: "h14", cat: "habits", q: "Mujhe kaunsa music sabse zyada pasand hai?", o: ["Bollywood", "Punjabi", "English", "Lo-fi / Indie"] },
  { id: "h15", cat: "habits", q: "Mera dream vacation kahan hai?", o: ["Goa", "Manali / Kashmir", "Maldives / Bali", "Europe"] },
  { id: "h16", cat: "habits", q: "Main sabse zyada time kis cheez pe barbaad karta/karti hoon?", o: ["Reels", "Sone mein", "Overthinking", "Tumhare saath 😌"] },
  { id: "h17", cat: "habits", q: "Mera favourite festival kaunsa hai?", o: ["Diwali", "Holi", "Eid", "Christmas / New Year"] },
  { id: "h18", cat: "habits", q: "Mera dream car / bike kaunsi hai?", o: ["Thar", "Royal Enfield", "BMW / Mercedes", "Scooty hi kaafi hai"] },
  { id: "h19", cat: "habits", q: "Main kaunsi cheez ke bina ghar se nahi nikalta/nikalti?", o: ["Phone", "Earphones", "Perfume", "Charger"] },
  { id: "h20", cat: "habits", q: "Mera favourite cricket / sports star kaun hai?", o: ["Virat Kohli", "MS Dhoni", "Rohit Sharma", "Mujhe sports pasand nahi"] },
  { id: "h21", cat: "habits", q: "Main kaunsi web series dobara dekh sakta/sakti hoon?", o: ["Friends", "Mirzapur", "Panchayat", "Money Heist"] },
  { id: "h22", cat: "habits", q: "Mera favourite time of the day kaunsa hai?", o: ["Subah", "Dopahar", "Shaam", "Raat"] },
  { id: "h23", cat: "habits", q: "Mera birthday kis mahine mein hai?", o: ["Jan - Mar", "Apr - Jun", "Jul - Sep", "Oct - Dec"] },
  { id: "h24", cat: "habits", q: "Main pizza mein kya extra mangwata/mangwati hoon?", o: ["Extra cheese", "Paneer", "Jalapenos", "Kuch nahi, simple"] },

  // ---------- DEEP ----------
  { id: "d01", cat: "deep", q: "Mera sabse bada sapna kya hai?", o: ["Apna business", "Duniya ghoomna", "Ghar walon ko khush rakhna", "Famous hona"] },
  { id: "d02", cat: "deep", q: "Main sabse zyada kis baat se darta/darti hoon (asli wala darr)?", o: ["Tumhe kho dena", "Fail hona", "Akela reh jaana", "Ghar walon ko disappoint karna"] },
  { id: "d03", cat: "deep", q: "Jab main udaas hota/hoti hoon toh mujhe kya chahiye hota hai?", o: ["Bas ek hug", "Koi baat sun le", "Akele chhod do", "Khaana 🍕"] },
  { id: "d04", cat: "deep", q: "Meri love language kya hai?", o: ["Time dena", "Gifts", "Touch / Hug", "Achhi baatein bolna"] },
  { id: "d05", cat: "deep", q: "Mere liye ek perfect din kaisa hoga?", o: ["Tumhare saath ghar pe", "Long drive", "Doston ke saath", "Poora din sona"] },
  { id: "d06", cat: "deep", q: "Main kis insaan se sabse zyada close hoon (tumhare alawa)?", o: ["Mummy", "Papa", "Bhai / Behen", "Best friend"] },
  { id: "d07", cat: "deep", q: "Mujhe sabse zyada hurt kis baat se hota hai?", o: ["Ignore karne se", "Jhooth se", "Gussa karne se", "Promise todne se"] },
  { id: "d08", cat: "deep", q: "Hum dono ka sabse bada fight kis baat pe hua tha?", o: ["Late reply", "Jealousy", "Time na dena", "Kisi chhoti si baat pe"] },
  { id: "d09", cat: "deep", q: "Main 5 saal baad khud ko kahan dekhta/dekhti hoon?", o: ["Achhi job mein", "Apna kaam", "Shaadi-shuda 💍", "Pata nahi, flow mein"] },
  { id: "d10", cat: "deep", q: "Mujhe tumhari kaunsi baat sabse zyada surakshit (safe) feel karati hai?", o: ["Tum hamesha reply karte/karti ho", "Tum samajhte/samajhti ho", "Tum kabhi judge nahi karte/karti", "Tumhari hug"] },
  { id: "d11", cat: "deep", q: "Agar main kuch bhi badal sakta/sakti toh apne baare mein kya badlunga/badlungi?", o: ["Gussa", "Overthinking", "Aalas", "Kuch nahi, main perfect hoon 😌"] },
  { id: "d12", cat: "deep", q: "Main kaunsi cheez sabse zyada value karta/karti hoon?", o: ["Loyalty", "Respect", "Honesty", "Time"] },
  { id: "d13", cat: "deep", q: "Mera sabse khushi wala bachpan ka pal kaunsa hai?", o: ["Naani-Daadi ke ghar ki chhuttiyan", "Pehli cycle", "School ke dost", "Festival ki raatein"] },
  { id: "d14", cat: "deep", q: "Ladai ke baad pehle 'sorry' kaun bolta hai?", o: ["Main", "Tum", "Jiski galti ho", "Koi nahi, bas normal ho jaate hain"] },
  { id: "d15", cat: "deep", q: "Main tumse sabse zyada kya sunna chahta/chahti hoon?", o: ["I love you", "I'm proud of you", "Main hamesha hoon", "Khaana kha liya?"] },
  { id: "d16", cat: "deep", q: "Meri sabse badi insecurity kya hai?", o: ["Looks", "Career", "Log chhod denge", "Mujh mein koi nahi"] },
  { id: "d17", cat: "deep", q: "Hum dono ka sabse pyaara moment kaunsa tha (mere hisaab se)?", o: ["Pehli date", "Pehla hug", "Koi lambi raat wali call", "Jab tumne mujhe sambhala tha"] },
  { id: "d18", cat: "deep", q: "Main stress mein kya karta/karti hoon?", o: ["Gaane sunta/sunti hoon", "Khaata/Khaati hoon", "Tumse baat karta/karti hoon", "So jaata/jaati hoon"] },
  { id: "d19", cat: "deep", q: "Main life mein sabse zyada kiska shukriya karna chahta/chahti hoon?", o: ["Mummy-Papa", "Tumhara", "Doston ka", "Khud ka"] },
  { id: "d20", cat: "deep", q: "Mere hisaab se hum dono ki jodi ki sabse achhi baat kya hai?", o: ["Hum best friends bhi hain", "Hum saath mein hasate hain", "Hum ek dusre ko samajhte hain", "Hum dono hi pagal hain 😂"] },

  // ---------- SPICY (opt-in) ----------
  { id: "s01", cat: "spicy", q: "Meri ex ka/ke naam ka pehla akshar kya hai? 👀", o: ["A - F", "G - M", "N - S", "Koi ex nahi tha/thi 😇"] },
  { id: "s02", cat: "spicy", q: "Main kis cheez pe sabse zyada jealous hota/hoti hoon?", o: ["Tumhare dost", "Tumhara phone", "Tumhara ex", "Main jealous nahi hota/hoti 🙄"] },
  { id: "s03", cat: "spicy", q: "Mera celebrity crush kaun hai?", o: ["Koi Bollywood star", "Koi Hollywood star", "Koi cricketer", "Sirf tum 😌"] },
  { id: "s04", cat: "spicy", q: "Maine tumhe pehli baar dekh ke sabse pehle kya notice kiya tha?", o: ["Smile", "Aankhein", "Kapde / Style", "Baal"] },
  { id: "s05", cat: "spicy", q: "Main tumhara phone check karta/karti hoon?", o: ["Kabhi nahi", "Kabhi kabhi", "Haan, roz 😈", "Mujhe password bhi pata hai"] },
  { id: "s06", cat: "spicy", q: "Mere hisaab se tumhara sabse hot look kaunsa hai?", o: ["Traditional", "Casual", "Party look", "Subah wala uthte hi 😂"] },
  { id: "s07", cat: "spicy", q: "Maine tumhe pehli baar kab stalk kiya tha?", o: ["Milne se pehle hi", "Pehli date ke baad", "Kabhi nahi 😇", "Abhi bhi karta/karti hoon"] },
  { id: "s08", cat: "spicy", q: "Agar tum mere saamne kisi aur se flirt karo toh main kya karunga/karungi?", o: ["Chup ho jaaunga/jaaungi", "Wahin scene", "Main bhi flirt karunga/karungi 😏", "Breakup 💀"] },
  { id: "s09", cat: "spicy", q: "Mera sabse bada secret tumse kya chhupa hai? (Bas guess karo 😜)", o: ["Koi purana crush", "Koi bura habit", "Koi embarrassing kaand", "Main sab bata chuka/chuki hoon"] },
  { id: "s10", cat: "spicy", q: "Main ek kiss ko 10 mein se kitne number dunga/dungi? 💋", o: ["5 se kam", "6-7", "8-9", "Out of syllabus 🙈"] },
  { id: "s11", cat: "spicy", q: "Mere phone mein tumhara naam kya save hai?", o: ["Asli naam", "Babu / Jaan", "Koi code name 🤫", "Emoji ❤️"] },
  { id: "s12", cat: "spicy", q: "Pehla kiss kahan hua tha?", o: ["Gaadi mein", "Kisi cafe / park mein", "Ghar pe", "Abhi tak nahi hua 🙈"] }
];

/* 🔥 Sabse zyada pasand kiye jaane wale sawaal: "Hot" tab mein sabse upar */
window.PKP_HOT = ["s11", "s05", "f17", "c10", "s02", "s10", "f20", "h01", "d14", "c05", "s01", "f06", "s08", "c14", "f13", "d04", "c03", "s12"];

/* ⚡ 1-click ready-made papers (har rishte ke liye 3) */
window.PKP_PACKS = {
  babu: [
    { id: "bb_hot",   emoji: "🔥", title: "Hot & Spicy",      sub: "Jealousy, kiss, phone check 😈", spicy: true, q: ["s11", "s05", "s02", "s10", "s01", "s08", "s06", "s12", "c10", "s03"] },
    { id: "bb_love",  emoji: "💘", title: "Pyaar Test",        sub: "Sabse popular paper ⭐",         q: ["c01", "c03", "c05", "c10", "h01", "c14", "d04", "f20", "d14", "c06"] },
    { id: "bb_roast", emoji: "😂", title: "Roast Paper",       sub: "Red flags aur bahaane 🚩",       q: ["f17", "f06", "f13", "f20", "f16", "f19", "f21", "h01", "f04", "f12"] }
  ],
  crush: [
    { id: "cr_det",   emoji: "🙈", title: "Crush Detector",    sub: "Kitna notice karta/karti hai?",  q: ["h01", "h04", "f04", "h14", "s03", "h05", "f02", "d01", "h13", "h22"] },
    { id: "cr_vibe",  emoji: "😂", title: "Vibe Check",        sub: "Funny aur light 😄",              q: ["f02", "f07", "f11", "f13", "f17", "f22", "h10", "h13", "f06", "h01"] },
    { id: "cr_deep",  emoji: "🌙", title: "Deep Talk",         sub: "Dil ki baatein",                  q: ["d01", "d03", "d05", "d12", "d15", "d13", "h15", "d09", "h22", "d18"] }
  ],
  dost: [
    { id: "ds_test",  emoji: "🤝", title: "Dosti Test",        sub: "Sabse popular ⭐",                q: ["h01", "f13", "f17", "f03", "f16", "h21", "f12", "d01", "h23", "f08"] },
    { id: "ds_pakka", emoji: "😂", title: "Pakka Dost?",       sub: "Pagalpan wale sawaal",            q: ["f02", "f06", "f07", "f10", "f14", "f18", "f19", "f21", "h11", "f15"] },
    { id: "ds_aadat", emoji: "🍕", title: "Aadatein Pata Hai?", sub: "Khaana, gaane, aadatein",        q: ["h01", "h02", "h03", "h04", "h09", "h12", "h13", "h14", "h18", "h24"] }
  ],
  family: [
    { id: "fm_test",  emoji: "🥹", title: "Family Pariksha",   sub: "Kitna jaante ho ghar walon ko?",  q: ["h01", "h02", "h04", "h23", "h09", "h17", "d01", "d13", "d03", "f03"] },
    { id: "fm_masti", emoji: "😂", title: "Masti Edition",     sub: "Hasi-mazaak wala",                q: ["f06", "f05", "f13", "f16", "f19", "f21", "f12", "h16", "h10", "f15"] },
    { id: "fm_aadat", emoji: "🍕", title: "Aadatein",          sub: "Pasand-napasand",                 q: ["h01", "h02", "h03", "h04", "h09", "h12", "h13", "h14", "h18", "h24"] }
  ]
};
