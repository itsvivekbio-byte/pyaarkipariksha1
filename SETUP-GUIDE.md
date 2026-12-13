# Pyaar Ki Pariksha v2: Website live karne ki guide

Poora kaam lagbhag 1 se 1.5 ghante ka hai, aur **hosting, database aur code ka koi kharcha nahi hai** (sab free plans pe chalega). Step by step karo, aur kahin atko toh mujhe screenshot bhejo.

---

## Step 0: Files samjho

| File / Folder | Kya hai |
|---|---|
| `index.html` | Landing page (jahan ads se log aayenge), live demo ke saath |
| `create.html` | Paper banane wala builder (5 aasaan steps) + login + payment |
| `account.html` | Login + "Mera Account" dashboard: papers, results, live view, payments |
| `q.html` | Jo link bandi/banda kholega: pariksha + marksheet + letter |
| `privacy / terms / refund / contact .html` | Legal pages (Razorpay ke liye zaroori) |
| `assets/pkp.css` + `assets/pkp.js` | Poora design, animations, cursor, mascot (Professor Dil) |
| `assets/questions.js` | **100 sawaal** |
| `api/`, `lib/`, `netlify/` | Server code (payment, login, database). Ise mat chhedna |
| `supabase.sql` | Database banane ka code |
| `og.png`, `og-quiz.png` | WhatsApp / Facebook pe link ka preview image |

---

## Step 1: Legal pages mein apni details bharo (5 min)

`privacy.html`, `terms.html`, `refund.html`, `contact.html` mein ye placeholders apni details se badlo:

- `[BUSINESS / OWNER NAME]`: tumhara naam ya business ka naam
- `[SUPPORT EMAIL]`: support email (jaise support@pyaarkipariksha.in ya tumhara Gmail)
- `[PHONE NUMBER]`
- `[BUSINESS ADDRESS, CITY, STATE, PIN]`
- `terms.html` mein `[CITY]`

Tip: VS Code ya kisi bhi editor mein "Find & Replace in all files" se ek baar mein ho jayega.

---

## Step 2: Supabase (database) banao (10 min)

1. https://supabase.com pe sign up karo, phir **New project** banao.
   - Region: **Mumbai (ap-south-1)** chuno
   - Database password kahin safe likh lo
2. Project ban jaane ke baad left menu se **SQL Editor** kholo, `supabase.sql` ka poora content paste karo aur **Run** dabao. "Success" aana chahiye.
3. **Project Settings → API** (ya "API Keys") mein jao aur do cheezein copy karo:
   - **Project URL** (jaise `https://abcd1234.supabase.co`)
   - **service_role** key (secret wali, "anon" wali nahi)

⚠️ `service_role` key kisi ko mat dena, chat mein bhi nahi. Ye sirf Netlify mein jayegi.

⚠️ Free plan pe agar project 1 hafte tak bilkul use na ho toh Supabase use "pause" kar deta hai. Ads chalne lage aur roz traffic aaye toh dikkat nahi. Business chal pade toh Pro plan le lena.

---

## Step 3: Code GitHub pe daalo (10 min, free)

1. https://github.com pe account banao, phir **New repository** banao, naam `pyaarkipariksha`, **Private** rakho.
2. Repository page pe **"uploading an existing file"** link dabao.
3. Is zip ko unzip karke **andar ki saari files aur folders** (index.html, api, assets, lib, netlify, netlify.toml etc.) drag & drop karo, phir **Commit changes** dabao.
   - Dhyan rahe: `index.html` aur `netlify.toml` repository ke root mein dikhne chahiye, kisi folder ke andar nahi.

---

## Step 4: Netlify pe live karo (10 min, free)

Netlify ka free plan business (commercial) use ke liye allowed hai. Isliye Vercel ki jagah Netlify use kar rahe hain.

1. https://www.netlify.com pe **"Sign up with GitHub"** karo.
2. **Add new site → Import an existing project → GitHub**, phir `pyaarkipariksha` repo chuno.
3. Build settings: **Build command khaali chhodo**, Publish directory `.` (netlify.toml mein pehle se set hai). **Deploy** dabao.
4. Phir **Site configuration → Environment variables → Add a variable** se ye 6 daalo:

| Name | Value |
|---|---|
| `SUPABASE_URL` | Supabase ka Project URL |
| `SUPABASE_SERVICE_KEY` | Supabase ki service_role key |
| `RAZORPAY_KEY_ID` | Razorpay Key ID (pehle **Test** wali: `rzp_test_...`) |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret (Test wali) |
| `RAZORPAY_WEBHOOK_SECRET` | Koi bhi lamba random password khud banao (jaise `pkp-Webhook-8f3k29dk`). Step 6 mein yahi Razorpay mein daalna hai |
| `SESSION_SECRET` | Ek aur lamba random password (kam se kam 32 akshar). Isse login safe rehta hai. Ise kabhi mat badalna, warna sab log logout ho jayenge |

5. Env daalne ke baad **Deploys → Trigger deploy → Deploy site** dabao (zaroori hai).
6. Netlify ek link dega (jaise `pyaarkipariksha.netlify.app`). Kholo, website dikhni chahiye.

---

## Step 5: Domain jodo (10 min + DNS time)

1. Netlify mein **Domain management → Add a domain** → `pyaarkipariksha.in` daalo.
2. Netlify jo DNS records dikhaye, wahi GoDaddy mein daalo: **GoDaddy → My Products → pyaarkipariksha.in → DNS**.
   - Aam taur pe: `@` ke liye ek **A record** (Netlify jo IP bataye) aur `www` ke liye **CNAME** → `pyaarkipariksha.netlify.app`
   - Purana "Parked" wala A record delete karo.
3. DNS update hone mein 10 minute se kuch ghante lag sakte hain. HTTPS (SSL) Netlify khud laga deta hai.
4. `.com` abhi zaroori nahi. Paise aane lagein tab le lena.

---

## Step 6: Razorpay webhook (5 min)

Agar kisi ka payment ho gaya par uska browser band ho gaya, tab bhi uska paper chalu ho jaaye, iske liye webhook zaroori hai.

1. Razorpay Dashboard → **Account & Settings → Webhooks → Add New Webhook**
2. Webhook URL: `https://pyaarkipariksha.in/api/webhook`
3. Secret: wahi jo Netlify mein `RAZORPAY_WEBHOOK_SECRET` daala tha
4. Active Events: ✅ `payment.captured` aur ✅ `order.paid`
5. Save. Test mode aur Live mode dono mein alag se webhook banana padta hai.

---

## Step 7: Khud test karo (Test mode mein, koi paisa nahi katega)

1. `https://pyaarkipariksha.in` kholo, "Paper banao" dabao, naam likho, "Mere liye 10 chun do" dabao, har sawaal ka jawab tap karo, Live + Saza on karo, 18+ tick karo, aur **Pay** dabao.
2. Login/Signup ka box khulega: naam, mobile number, password daalo.
3. Razorpay test payment karo (Test mode mein UPI `success@razorpay` ya Razorpay ke test card se).
4. Success page pe link aana chahiye. Woh link **doosre phone** pe kholo aur pariksha do.
5. Saath mein pehle phone pe **Mera Account → Details** khula rakho. Har jawab live update hona chahiye.
6. Marksheet, letter, "Story pe daalo" button aur Badla button check karo.
7. Logout karke dobara login karo, saare papers dikhne chahiye.
8. Supabase → **Table Editor → quizzes** mein entry dikhni chahiye jisme `paid = true` ho.

Sab theek chale toh:

## Step 8: LIVE karo 🚀

1. Razorpay Dashboard mein upar **Live mode** pe switch karo, **API Keys → Generate Live Key**.
2. Netlify → Site configuration → Environment variables mein `RAZORPAY_KEY_ID` aur `RAZORPAY_KEY_SECRET` ko **Live** keys se badlo.
3. Live mode mein bhi Step 6 wala webhook banao.
4. Netlify → **Deploys → Trigger deploy → Deploy site** (env change ke baad zaroori hai).
5. Apne ₹99 se ek asli payment karke test karo, phir chahe toh Razorpay se refund kar do.

---

## Kuch kaam ki baatein

- **Price badalna ho:** `lib/util.js` mein `PRICE` (asli price yahin se lagta hai) **aur** `create.html` mein `BASE`, `BADLA`, `ADDON` (screen pe dikhne wala price), dono jagah badlo. Landing page `index.html` mein bhi ₹99 likha hai.
- **Naye sawaal jodna:** `assets/questions.js` mein same format mein line add karo.
- **Payment hua par link nahi mila (support case):** Customer ko bolo "Mera Account" kholo, link wahin hai. Ya Supabase → quizzes table mein `payment_id` se search karo. Us row ki `id` se link banta hai: `https://pyaarkipariksha.in/q/ID`
- **Password bhool gaye (support case):** Abhi OTP wala reset nahi hai. Customer ka number verify karke Supabase → `users` table mein uski row delete kar do (uske papers safe rahenge par account se alag ho jayenge), phir woh naya account bana sakta hai. Baad mein OTP reset chahiye toh mujhe bolna.
- **Demo link (ads aur dosto ko dikhane ke liye):** `https://pyaarkipariksha.in/q?demo=1`
- **Meta Pixel (browser):** `assets/pkp.js` kholo, sabse upar `P.PIXEL_ID = "";` mein apni Pixel ID daalo (jaise `P.PIXEL_ID = "123456789012345";`), save karke GitHub pe update karo. Ye events apne aap jayenge: PageView, ViewContent (demo / builder shuru), AddToCart (paper ready), InitiateCheckout, AddPaymentInfo, CompleteRegistration (naya account), **Purchase** (₹ value ke saath).
- **Meta Conversions API (server):** Events Manager → apna Pixel → Settings → **Conversions API → Generate access token**. Phir Netlify Environment variables mein daalo: `META_PIXEL_ID` (wahi ID) aur `META_CAPI_TOKEN` (token), aur redeploy. Isse iPhone / ad-blocker wale logon ki purchase bhi Meta tak pahunchti hai. Browser aur server dono ka Purchase same `event_id` se jaata hai, isliye double count nahi hoga.
- **Test karna:** Events Manager → **Test events** se ek test code milega (jaise `TEST12345`). Netlify mein `META_TEST_EVENT_CODE` = wo code daalo, ek test purchase karo, events dikhne chahiye. Testing ke baad ye variable **hata dena**.
- **Ads mein:** Campaign objective **Sales**, conversion event **Purchase** chuno.
- **Google Search Console:** domain verify karke `https://pyaarkipariksha.in/sitemap.xml` submit karo.
