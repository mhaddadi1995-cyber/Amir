# نارنجستان: ادامه‌ی کار ریل‌های کاراکتر «نارنج»

این فایل همه‌ی تصمیم‌های گرفته‌شده تا الان رو جمع کرده تا یه جلسه‌ی جدید (که Google Flow بهش وصله) کار رو بی‌وقفه ادامه بده.

## وضعیت

- **پیج:** اینستاگرام tarebar_narenjestan (مرکبات، چای و برنج گیلان).
- **هدف:** ریل‌های ویروسی به سبک ویدیوی «ادمک یخی» (ICEMAN-COACH، ۱/۸ میلیون ویو)، ولی با کاراکتر خودمون.
- **فروش:** محصول تو ویدیو فروخته نمیشه. اعتماد از محتوای درست و جذاب میاد.
- **راهنمای لحن:** `.claude/brand-voice-guidelines.md` (حتماً بخون).
  - ممنوع: «بفرست برای…»، «کامنت کن»، «دایرکت بده»، ادعای پزشکی.
- **ویدیوهای مرجع:** `narenjestan-reel/refs/`
  - `vizhe_iceman.mp4`: سبک اصلی که باید بهش برسیم.
  - `estekan_sibilu.mp4`: استکان سبیلوی سخنگو.
- **کاراکتر قفل‌شده:** `narenjestan-reel/character/narenj_master.png`. این عکس مرجع برای همه‌ی صحنه‌هاست.
  - مربی عضلانی با بالاتنه‌ی برهنه.
  - بدن از پرتقال شفاف و براق، با دونه‌های آبدار داخلش و نور ملایم از درون.
  - موهای سیخ‌سیخ از همون جنس، با دو برگ سبز روی سر.
  - شلوارک مشکی با نوشته‌ی NARENJ.
  - جوراب سفید، کتونی سفید **بدون لوگو** (نایکی نباشه).
  - دنیای مینیمال سفید و نارنجی.
  - `narenj_xray.png`: نمونه‌ی تکنیک دیدن داخل بدن.
- **صدا:** گوینده‌ی مرد، جوان، گرم و رفیق‌مآب. ابزار صدا هنوز تصمیم نگرفته شده (ElevenLabs حدود ۵۰۰ کردیت برای هر قسمت؛ حدود ۲٬۹۰۰ کردیت مونده).
- **ابزار تصویر و ویدیو:** Google Flow (Veo و Nano Banana)، با «Ingredient» = عکس کاراکتر.
  - کلیپ‌ها **بدون حرف و بدون نوشته** ساخته بشن.
  - زیرنویس، کارت‌ها، صدا و افکت تو تدوین اضافه میشه.
- **خط تدوین موجود:** تو `narenjestan-reel/` این فایل‌ها هست:
  - `render.js`: رندر فریم HTML/GSAP با Playwright.
  - `audio.py`: افکت صوتی و میکس.
  - `music.py`: موزیک.
  - خروجی‌ها: `output/` (4K: 2160×3840، و نسخه‌ی موبایل 1080p).
  - کلیپ‌های Flow رو میشه با ffmpeg برش داد و لایه‌ی زیرنویس و کارت (HTML) روشون گذاشت.

## اولویت ساخت: قسمت ۳، بعد ۴، ۶ و ۸

---

## قسمت ۳: «چای بلافاصله بعد غذا» (حدود ۴۰ ثانیه)

**علم:** تانن چای جذب آهنِ گیاهی (برنج، حبوبات، سبزی) رو کم می‌کنه. یه ساعت بعد غذا بخور. ویتامین C جذب آهن رو بیشتر می‌کنه.

| # | زمان | گوینده | متن روی صفحه |
|---|---|---|---|
| ۱ | ۰ تا ۳ | ایرونیا یه عادت دارن که بی‌سروصدا، آهنِ غذاشونو می‌ریزن دور… | بعد غذا چای؟ ⚠️ |
| ۲ | ۳ تا ۶ | غذا تموم نشده، استکان چایی میاد سر سفره، نه؟ | |
| ۳ | ۶ تا ۱۰ | بیا ببینیم اون تو چه خبره. این ذره‌های قرمز، آهنِ غذاته؛ قراره برن تو خونت. | آهن 🔴 |
| ۴ | ۱۰ تا ۱۶ | ولی چای یه چیزی داره به اسم تانن… تانن‌ها مثل چسب، آهن رو بغل می‌کنن… | تانن 🟤 |
| ۵ | ۱۶ تا ۲۱ | …و نمی‌ذارن خوب جذب بشه. آهنی که جذب نشه، از بدنت میره بیرون. | |
| ۶ | ۲۱ تا ۲۶ | اگه این عادت هر روزت باشه، مخصوصاً اگه کم‌خونی داری، خستگی و بی‌حالی میاد سراغت. | |
| ۷ | ۲۶ تا ۳۱ | حالا تقصیر چاییه؟ نه رفیق! فقط یه ساعت بعد از غذا بخورش. | ⏱️ ۱ ساعت بعد |
| ۸ | ۳۱ تا ۳۷ | یه نکته‌ی طلایی هم: یه کم آب نارنج روی غذات. ویتامین C داره و جذب آهن رو بیشتر می‌کنه. | آب نارنج + غذا = ✅ |
| ۹ | ۳۷ تا ۴۱ | راستی… تو چند دقیقه بعد غذا چاییتو می‌خوری؟ | چند دقیقه بعد غذا؟ 👇 |

### پرامپت‌های Flow (9:16، Veo؛ «با Ingredient» یعنی عکس کاراکتر ضمیمه بشه)

1. **(با Ingredient)** The orange citrus coach character from the ingredient sits at a Persian sofreh dinner spread with a finished plate of ghormeh sabzi and saffron rice, then quickly lifts a steaming tulip-shaped tea glass to his lips with a satisfied smile; the camera pushes in fast. Bright warm white-and-orange home, 3D Pixar style, vertical. No dialogue, no text.
2. **(با Ingredient)** Extreme close-up: the orange citrus coach character freezes with the tea glass touching his lips, his eyes slowly widen in shock and his eyebrows shoot up; a tiny camera shake. 3D Pixar style, vertical. No dialogue, no text.
3. **(با Ingredient)** The camera dives into the translucent orange body of the citrus coach character: his glowing stomach appears like an anatomy hologram, full of digested food with many small glowing red iron particles gently floating and sparkling. 3D Pixar style, vertical. No dialogue, no text.
4. **(بدون Ingredient)** 3D Pixar-style microscopic world inside a stomach, warm glowing light: a wave of amber tea pours in from above, carrying cute sticky brown blob characters with mischievous grins that rush to grab and hug shiny glowing red iron spheres, holding them tight like glue. Vertical. No text.
5. **(بدون Ingredient)** 3D Pixar-style microscopic world inside an intestine: sad glowing red iron spheres stuck to brown sticky blobs drift slowly past a glowing pink blood vessel wall whose small gateway closes in front of them; slow sideways camera move. Vertical. No text.
6. **(با Ingredient)** The orange citrus coach character slumps onto a white sofa, yawns widely, his arms hang down and the glow inside his body dims; slow camera pull back. Bright white-and-orange room, 3D Pixar style, vertical. No dialogue, no text.
7. **(با Ingredient)** The orange citrus coach character jumps up energetically, holds a big round wall clock whose hands spin one full turn, and wags his finger at the camera with a cheeky knowing grin; a tea glass waits on the table beside him. Bright white-and-orange room, 3D Pixar style, vertical. No dialogue, no text.
8. **(الف، با Ingredient)** The orange citrus coach character squeezes a fresh green-and-orange bitter orange over a plate of saffron rice, juice droplets sparkling in slow motion, proud smile. Warm cinematic light, 3D Pixar style, vertical. No dialogue, no text.
   **(ب، بدون Ingredient)** 3D Pixar-style microscopic world: bright yellow glowing vitamin C orb characters with happy faces take red iron spheres by the hand and lead them through an opening gateway into a glowing pink blood vessel, celebratory sparkles. Vertical. No text.
9. **(با Ingredient)** The orange citrus coach character holds a tea glass in one hand and points straight at the camera with the other, raising his eyebrows with a curious cheeky grin; slow push-in. Bright white-and-orange room, 3D Pixar style, vertical. No dialogue, no text.

---

## قسمت ۴: «چرا آب نارنج تلخ میشه؟» (حدود ۴۰ ثانیه)

**علم:** لایه‌ی سفید زیر پوست و پرده‌ها نارینجین تلخ دارن. یه ماده‌ی بی‌مزه تو اسید آب نارنج کم‌کم به لیمونین تلخ تبدیل میشه (تلخیِ دیررس). راه‌حل: پوست و سفیدی رو بگیر، کم فشار بده، هسته جدا کن، زود سرد کن.

| # | زمان | تصویر | گوینده | متن روی صفحه |
|---|---|---|---|---|
| ۱ | ۰ تا ۳ | صبح: کاراکتر با پارچ آب نارنج خوشحاله. شب: قلپ می‌زنه و صورتش از تلخی جمع میشه. | آب نارنجت صبح ملس بود، شب تلخِ تلخ شد؟ | صبح 😋 / شب 🤢 |
| ۲ | ۳ تا ۶ | لبخند گناهکار، دستش پشت سرش | تقصیر خودته… و یه کمی هم تقصیر من! | |
| ۳ | ۶ تا ۱۱ | برش عرضی نارنج: پوست، سفیدی، پرده، کیسه‌های آب، هسته | بیا بریم تو دلِ یه نارنج. این لایه‌ی سفید و پرده‌ها پرِ یه ماده‌ی تلخه به اسم نارینجین. | نارینجین 💚 تلخ |
| ۴ | ۱۱ تا ۱۶ | نارنج با پوست زیر پرس، قطره‌های سبز تلخ میریزه تو آب | وقتی نارنج رو با پوست و تا تهِ ته فشار میدی، این تلخی می‌ریزه تو آبش. | |
| ۵ | ۱۶ تا ۲۴ | میکروسکوپی: مولکول‌های خواب‌آلود و بی‌رنگ تبدیل میشن به هیولاهای سبز اخمو (لیمونین) | ولی تلخیِ اصلی دیررسه. تو آب نارنج یه ماده‌ی بی‌مزه هست که وقتی تو اسیدِ آبش می‌مونه، کم‌کم میشه لیمونینِ تلخ. واسه همینه که تازه‌ش خوبه، چند ساعت بعد تلخ میشه! | ⏳ چند ساعت بعد = لیمونین |
| ۶ | ۲۴ تا ۲۷ | دست‌به‌سینه با پوزخند | ما نارنجا تلخی‌مون دیررسه… مثل دلخوری‌های شمالیا! | |
| ۷ | ۲۷ تا ۳۶ | سه نمای سریع: پوست کندن، فشار ملایم و گرفتن هسته، بطری تو فریزر | دیدی مادربزرگا اول پوست می‌کنن؟ دلیلش همینه. پوست و سفیدیش رو بگیر، تا ته فشار نده، هسته‌ها رو جدا کن، و زود بذارش تو یخچال یا فریزر؛ سرما این تبدیل رو کند می‌کنه. | ✅ پوست بگیر ✅ کم فشار بده ✅ هسته جدا ✅ سرد کن |
| ۸ | ۳۶ تا ۴۰ | بطری یخ‌زده رو به دوربین | شما آب نارنجتونو چطوری نگه می‌دارید؟ | روش شما چیه؟ 👇 |

---

## قسمت ۶: «چای سبز و سیاه، یه درخت» (حدود ۳۸ ثانیه)

**علم:** هر دو از بوته‌ی Camellia sinensis میان. برگ چای سیاه رو می‌پیچونن تا سلول‌هاش بشکنه و اکسید بشه (مثل قهوه‌ای شدن سیب). برگ چای سبز رو زود حرارت میدن تا آنزیم‌هاش از کار بیفتن. هر دو کافئین دارن. اسم «تخمیر» غلط مصطلحه؛ در واقع اکسید شدنه.

| # | زمان | تصویر | گوینده | متن روی صفحه |
|---|---|---|---|---|
| ۱ | ۰ تا ۳ | دو استکان سبز و سرخ، نور دوگانه | چای سبز و چای سیاه… از یه درختن! | یه درخت، دو تا چای 🤯 |
| ۲ | ۳ تا ۷ | باغ چای مه‌آلود لاهیجان، چیدن دو برگ و یه غنچه | هر دوشون از همین بوته میان؛ همین که تو باغای لاهیجان می‌بینی. | |
| ۳ | ۷ تا ۱۲ | سیب گاززده که قهوه‌ای میشه | سیبو که گاز می‌زنی چی میشه؟ قهوه‌ای میشه. برگ چای هم دقیقاً همین کارو می‌کنه. | |
| ۴ | ۱۲ تا ۱۹ | برگ‌های پیچیده که مسی میشن، و مولکول‌های سبز که نارنجی و سرخ میشن | واسه چای سیاه، برگ رو می‌پیچونن تا سلول‌هاش بشکنه و هوا بخوره؛ اکسید میشه، یعنی زنگ می‌زنه، و رنگش مسی و سرخ میشه. | اکسید شدن = زنگ زدن |
| ۵ | ۱۹ تا ۲۵ | برگ تو بخار داغ؛ کارگرهای کوچولوی آنزیم خشکشون می‌زنه | واسه چای سبز، همون اول برگ رو حرارت میدن تا این زنگ زدن متوقف بشه؛ واسه همین سبز می‌مونه. | |
| ۶ | ۲۵ تا ۳۰ | مولکول کافئین بالای هر دو استکان | یه چیزی که خیلیا نمی‌دونن: چای سبز هم کافئین داره؛ هر دوشون دارن. | |
| ۷ | ۳۰ تا ۳۴ | ژست «یه نکته» با انگشت بالا | بهش میگن تخمیر، ولی در واقع اکسیده، نه تخمیر! | تخمیر ❌ اکسید ✅ |
| ۸ | ۳۴ تا ۳۸ | دو استکان رو بالا گرفته، رو به دوربین | حالا تو تیم سبزی یا تیم سیاه؟ | 💚 یا ❤️؟ 👇 |

---

## قسمت ۸: «چرا چای سرد کدر میشه؟» (حدود ۳۷ ثانیه)

**علم:** وقتی چای سرد میشه، کافئین و رنگدونه‌های چای (تیافلاوین‌ها) به هم می‌چسبن و کدرش می‌کنن. این معمولاً نشونه‌ی چای قوی و پرمایه‌ست و با گرم شدن صاف‌تر میشه. لایه‌ی روی چای کار کلسیم آب سنگینه.

| # | زمان | تصویر | گوینده | متن روی صفحه |
|---|---|---|---|---|
| ۱ | ۰ تا ۳ | با شک به یه چای سرد و کدر نگاه می‌کنه که یه لایه روش بسته | چاییت که سرد میشه، کدر میشه و یه لایه روش می‌بنده؟ | چای خراب شده؟ 🤔 |
| ۲ | ۳ تا ۶ | کوچیک میشه و شیرجه می‌زنه تو استکان | فکر کردی خراب شده؟ صبر کن… | |
| ۳ | ۶ تا ۱۴ | میکروسکوپی: تو چای داغ مولکول‌ها آزاد شنا می‌کنن؛ با سرما به هم می‌چسبن و توده می‌سازن | تو چای داغ، کافئین و رنگدونه‌های چای آزاد شنا می‌کنن. سرد که میشه، به هم می‌چسبن و تجمع می‌کنن؛ همین توده‌ها نور رو پخش می‌کنن و چای کدر میشه. | |
| ۴ | ۱۴ تا ۱۹ | استکان پررنگ با مدال طلا | ولی خبر خوب: این کدری معمولاً نشونه‌ی چای قوی و پرمایه‌ست. | کدری = چای پرمایه 🏅 |
| ۵ | ۱۹ تا ۲۳ | با گرم شدن، توده‌ها از هم باز میشن | گرمش کنی، دوباره صاف‌تر میشه. | |
| ۶ | ۲۳ تا ۳۰ | سنگ‌ریزه‌های سفید کلسیم با مولکول‌های چای یه پوسته روی سطح می‌بافن | اون لایه‌ی روی چای ولی داستانش فرق داره: کارِ آب سنگینه؛ کلسیمِ آب با ترکیبای چای یه پوسته‌ی نازک می‌سازه. | آب سنگین |
| ۷ | ۳۰ تا ۳۴ | آب تصفیه‌شده رو تو کتری می‌ریزه | با آب سبک‌تر دم کن، و تا گرمه بخورش. | ✅ آب سبک ✅ گرم بخور |
| ۸ | ۳۴ تا ۳۷ | استکان داغ رو به دوربین | آب شهر شما سنگینه یا سبک؟ چاییتون لایه می‌بنده؟ | شهرت کجاست؟ 👇 |

---

## قواعد ساخت پرامپت

- **صحنه‌ی کاراکتری:** همیشه Ingredient = `narenj_master.png`، و تو متن پرامپت بیاد: «the orange citrus coach character from the ingredient».
- **صحنه‌ی میکروسکوپی:** بدون Ingredient. سبک: «3D Pixar-style microscopic world, soft glowing light, warm white-and-orange palette, cute expressive molecule characters».
- **همه‌ی کلیپ‌ها:** vertical 9:16, no dialogue, no text.
- **تدوین:** هر کلیپ به اندازه‌ی جدول زمان‌بندی برش می‌خوره. زیرنویس‌ها پایین کادر، تو کادرهای کوچیک مثل ادمک. کارت‌های مرحله با فونت Lalezar. لوگو و هندل پیج کوچیک.
