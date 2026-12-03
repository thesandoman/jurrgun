# Bangkok Type quiz: the complete reference

Everything quiz-wise in one file: how the quiz works, the 16 Bangkok Types, the question sets members see, the 💘 *Open to something more* and Table Host style questions, and the full scenario bank with every answer in Thai and English.

> Generated from the quiz code on 2026-12-03 by `npx tsx scripts/export-quiz-md.ts`. Don't edit by hand: change the code (src/vibe/) and run the script again.

## Contents

1. [How the quiz works](#1-how-the-quiz-works)
2. [The letters](#2-the-letters)
3. [The 16 Bangkok Types](#3-the-16-bangkok-types)
4. [The question sets members see](#4-the-question-sets-members-see)
5. [Style questions: 💘 Open to something more and Table Host](#5-style-questions)
6. [The full scenario bank](#6-the-full-scenario-bank)
7. [Measuring it with real people](#7-measuring-it-with-real-people)

## 1. How the quiz works

**The flow (template)**

1. **Intro card:** "What's your Bangkok Type?", the number of quick Bangkok moments, about how many minutes, and "only you see your answers".
2. **16 curated questions**, the same fixed set and order for everyone in a group (locals, newcomers, internationals). Only the seasonal slot changes with the month. No randomisation (owner D26).
3. **Each question** is one Bangkok moment with 4 answers, plus "None of these are me". The 4 answers are always two *opposite pairs* of types (for example BDSH and CFMN), so every letter has two answers on each side. The first answer is each side of every letter equally often (8 and 8), so a habit of tapping the top answer tilts nothing.
4. **"None of these are me"** gives no vote and has no limit. Under 10 real picks, the result says it's a rough start.
5. **Follow-ups:** only when a letter is genuinely close (its lean under 0.2, about a 60/40 split or nearer), the quiz asks 1 or 2 curated follow-ups, at most 2, so 18 questions at most. Most people get none.
6. **Style questions** (no effect on the type): members with 💘 *Open to something more* switched on get a few about how they date, and Table Hosts a couple about how they host. Shown with a 💘 or 🍽️ counter.
7. **Optional reflections** for members: a few short lines kept on their own profile.
8. **Result:** "How you seem to enjoy Bangkok right now", the type name (no percentages, no fixed label), "A starting point, not a label. People change; retake it any time.", the blend of near types, "Why you got this" quoting two of the person's own picks, "what moves you" with a place to try, matches, and **"Does this feel like you?"** (Yes / Partly / Not really).

**Scoring**

- Each pick votes for all four letters of that answer's type, and counts toward that type's affinity.
- The headline type is the side each letter leans to. Affinity only settles a letter that sits exactly in the middle; an exact tie leans to one of the person's latest answers.
- A letter is *settled* only beyond a 95% margin of error (z = 1.96). Close letters show as "not sure yet", with the near types beside the headline.
- Twin questions (the same thing asked in other words) give a consistency check.

**What's stored:** the type, the four letter leans, the blend, each type question's pick (never style answers), the language the quiz was read in, "feels like you", and on a retake only the previous type. Staff see totals only, never a person.

**Simulated accuracy** (scripts/quiz-followups-sim.ts, 95% intervals): a fairly consistent person gets their own type about 93% of the time, and sees it among the near types about 98%. Real-people numbers come from Quiz health (section 7).

## 2. The letters

A type is four letters, one from each pair.

| Letter | Name | ไทย | Meaning |
|---|---|---|---|
| 🎉 **B** | Buzz | คึกคัก (Buzz) | Energised by a crowd / ได้พลังจากคนเยอะ ๆ |
| 🍵 **C** | Chill | ชิล (Chill) | Small groups, deeper talk / ชอบกลุ่มเล็ก คุยลึก |
| 🧭 **D** | Discover | ลองของใหม่ (Discover) | New places, hidden spots / ชอบที่ใหม่ ร้านลับ |
| 🏠 **F** | Familiar | ร้านประจำ (Familiar) | Favourite spots, being a regular / ชอบที่คุ้นเคย เป็นขาประจำ |
| 🚲 **M** | Move | ขยับตัว (Move) | Bonding while doing things / สนิทกันตอนได้ลงมือทำอะไรด้วยกัน |
| 🍜 **S** | Savour | ละเมียด (Savour) | Long meals, slow talk / นั่งนาน กินช้า คุยยาว |
| 🎨 **N** | New-scene | ซีนใหม่ (New-scene) | Galleries, design, indie music / แกลเลอรี ดีไซน์ ดนตรีอินดี้ |
| 🛕 **H** | Heritage | เมืองเก่า (Heritage) | Temples, shophouses, old markets / วัด ตึกเก่า ตลาดดั้งเดิม |

Some scenarios also lean night owl or early riser, and spontaneous or planner. Those leans never change the type.

## 3. The 16 Bangkok Types

### 🛵 BDMN: The Street Explorer / นักลุยสายสตรีท

*Out the door, into the new.* / *ออกจากบ้าน ไปหาสิ่งใหม่*

- **About:** Crowds, new things and moving around: pop-ups, street art and bike tours are your playground.
- **เกี่ยวกับ:** คุณชอบคนเยอะ ของใหม่ และได้ขยับตัว ป๊อปอัป สตรีทอาร์ต และทริปปั่นจักรยานคือสนามของคุณ
- **What drives them:** To be first to the new thing, with friends in tow. / เป็นคนแรกที่ได้เจอของใหม่ และพาเพื่อนไปด้วย
- **What wears them out:** Days with nothing new, and places everyone has already been. / วันที่ไม่มีอะไรใหม่ และที่ที่ทุกคนเคยไปแล้ว
- **Best time:** Saturday afternoon into the evening / บ่ายวันเสาร์ถึงค่ำ
- **In Bangkok:** Charoenkrung and Talat Noi, street-art bike tours, pop-up markets / เจริญกรุงและตลาดน้อย ทัวร์ปั่นสตรีทอาร์ต ป๊อปอัปมาร์เก็ต
- **Spots:** 🎨 Talat Noi street art (Samphanthawong); ✈️ Chang Chui (Bang Phlat); 💡 Bangkok Design Week trail (Charoenkrung, every February)
- **Clicks with:** 🚲 The Quiet Wanderer: Same love of new routes; they find the quiet ones, you bring the crew.; 🥂 The Scene Seeker: They know what just opened; you know how to get everyone there.; 🏸 The Team Player: A ready-made crew that loves to move.

### 🧭 BDMH: The Old-Town Adventurer / นักผจญภัยเมืองเก่า

*Every alley has a story.* / *ทุกตรอกมีเรื่องเล่า*

- **About:** You lead the group through old quarters nobody's tried: small temples, hidden markets, canal communities.
- **เกี่ยวกับ:** คุณชอบพาแก๊งเดินลุยย่านเก่าที่ยังไม่มีใครเคยไป ทั้งวัดเล็ก ๆ ตลาดลับ และชุมชนริมคลอง
- **What drives them:** To uncover the old city's stories and lead others to them. / ค้นพบเรื่องเล่าของเมืองเก่า แล้วพาคนอื่นไปเห็นด้วย
- **What wears them out:** Tours that follow a flag to the same old stops. / ทัวร์ที่เดินตามธงไปจุดเดิม ๆ
- **Best time:** Sunday mornings, or a cool evening / เช้าวันอาทิตย์ หรือค่ำที่อากาศเย็น
- **In Bangkok:** Rattanakosin Island, Song Wat Road, Thonburi canals / เกาะรัตนโกสินทร์ ถนนทรงวาด คลองฝั่งธนฯ
- **Spots:** 🛶 Khlong Bangkok Noi (Thonburi); 🏮 Song Wat Road (Samphanthawong); ⛪ Kudi Chin (Thon Buri)
- **Clicks with:** 📜 The Story Collector: They know the story behind every lane you lead people down.; 🍜 The Food Hunter: Every old-town walk needs someone who knows where to eat.; 🪷 The Festival Regular: They know the festivals; you know the back way in.

### 🥂 BDSN: The Scene Seeker / นักล่าซีนครีเอทีฟ

*If it's opening, you're there.* / *เปิดตัวที่ไหน ไปที่นั่น*

- **About:** Gallery openings, new cafés and long conversations with all kinds of people.
- **เกี่ยวกับ:** คุณชอบงานเปิดแกลเลอรี คาเฟ่ใหม่ และวงคุยยาว ๆ กับคนหลากหลาย
- **What drives them:** To be where something new is happening, among interesting people. / ได้อยู่ตรงที่ที่มีอะไรใหม่ ๆ กำลังเกิดขึ้น กับคนที่น่าสนใจ
- **What wears them out:** Staying in while everyone posts from the opening. / คืนที่ต้องอยู่บ้าน แล้วเห็นทุกคนโพสต์จากงานเปิด
- **Best time:** Thursday and Friday evenings / ค่ำวันพฤหัสและวันศุกร์
- **In Bangkok:** BACC, Bangkok Design Week, Charoen Nakhon Road / BACC งานบางกอกดีไซน์วีก ถนนเจริญนคร
- **Spots:** 🖼️ BACC (Pathum Wan); 🏭 Warehouse 30 (Bang Rak); 📚 The Jam Factory (Khlong San)
- **Clicks with:** ☕ The Café Curator: They find the café before anyone; you fill it with people.; 🛵 The Street Explorer: They'll get everyone to the opening on time.; 🎤 The Party Host: They host, you bring the newest scene.

### 🍜 BDSH: The Food Hunter / นักล่าของอร่อย

*First to the hidden stall.* / *ร้านลับต้องไปก่อนใคร*

- **About:** Food crawls with a crew, old family shops, dishes you can't pronounce yet, and long tables.
- **เกี่ยวกับ:** คุณชอบตระเวนกินกับแก๊ง ร้านเก่าแก่ของครอบครัว เมนูที่อ่านชื่อยังไม่ถูก และโต๊ะยาวที่นั่งกันนาน ๆ
- **What drives them:** To taste the real, old recipe nobody has found yet, shared across a big table. / ได้ชิมสูตรเก่าของแท้ที่ยังไม่มีใครเจอ แล้วแบ่งกันกินทั้งโต๊ะใหญ่
- **What wears them out:** Chain restaurants that taste the same everywhere. / ร้านเชนที่รสชาติเหมือนกันทุกสาขา
- **Best time:** Friday evening until late / เย็นวันศุกร์ถึงดึก
- **In Bangkok:** Yaowarat, Talat Phlu, Little India / เยาวราช ตลาดพลู ลิตเติ้ลอินเดีย
- **Spots:** 🥟 Yaowarat (Samphanthawong); 🍛 Talat Phlu (Thon Buri); 🍮 Nang Loeng Market (Pom Prap)
- **Clicks with:** 🏮 The Night-Market Regular: They know the best stall; you know the newest one.; 📜 The Story Collector: They tell the story of the recipe while you order seconds.; 🧭 The Old-Town Adventurer: They walk the old town; you make sure it ends at dinner.

### 🏸 BFMN: The Team Player / สายทีมเวิร์ก

*Shows up, plays every round.* / *มาทุกนัด เล่นทุกเกม*

- **About:** You have a crew: run club, climbing gym or dance class, the same faces every week, trying the newest studios together.
- **เกี่ยวกับ:** คุณมีก๊วนประจำ รันคลับ ยิมปีนผา หรือคลาสเต้น เจอหน้าเดิมทุกสัปดาห์ และชอบลองสตูดิโอใหม่ ๆ ไปด้วยกัน
- **What drives them:** A crew to move with, every single week. / มีก๊วนที่ได้ขยับตัวด้วยกันทุกสัปดาห์
- **What wears them out:** Solo workouts and cancelled sessions. / กิจกรรมที่ต้องทำคนเดียว และนัดที่ถูกยกเลิก
- **Best time:** Weekday evenings and Saturday mornings / เย็นวันธรรมดาและเช้าวันเสาร์
- **In Bangkok:** Benjakitti run clubs, climbing gyms, Ekkamai dance studios / รันคลับสวนเบญจกิติ ยิมปีนผา สตูดิโอเต้นย่านเอกมัย
- **Spots:** 🏃 Benjakitti Forest Park (Khlong Toei); 🧗 City climbing gyms (Sukhumvit and Sathon); 💃 Ekkamai dance studios (Watthana)
- **Clicks with:** 🧘 The Steady Mover: Same discipline, and they keep you consistent.; 🛵 The Street Explorer: They bring new routes to your usual crew.; 🪷 The Festival Regular: Same crowd energy, from the court to the festival.

### 🪷 BFMH: The Festival Regular / ขาประจำงานเทศกาล

*Never misses a festival.* / *ทุกเทศกาลต้องไป*

- **About:** Loy Krathong, Songkran, temple fairs: you go every year with the gang and know the best spots.
- **เกี่ยวกับ:** ลอยกระทง สงกรานต์ งานวัด คุณไปกับแก๊งทุกปี และรู้ว่าจุดไหนดีที่สุด
- **What drives them:** To be part of the moments the whole city celebrates together. / ได้อยู่ในช่วงเวลาที่ทั้งเมืองฉลองด้วยกัน
- **What wears them out:** A year when something kept you from the festival. / ปีที่พลาดเทศกาลเพราะติดธุระ
- **Best time:** Festival season, Songkran through Loy Krathong / ช่วงเทศกาล ตั้งแต่สงกรานต์ถึงลอยกระทง
- **In Bangkok:** Sanam Luang, temple fairs, riverside festivals / สนามหลวง งานวัด เทศกาลริมน้ำ
- **Spots:** 💦 Sanam Luang (Phra Nakhon); 🎡 Golden Mount Fair (Pom Prap, every November); 🪷 Santichaiprakarn Park (Phra Nakhon)
- **Clicks with:** 🌳 The Park Regular: They keep the traditions all year; you bring the crowd.; 🏮 The Night-Market Regular: Every festival ends at their favourite stall.; 🧭 The Old-Town Adventurer: They find the hidden part of the fair.

### 🎤 BFSN: The Party Host / เจ้าภาพสายปาร์ตี้

*Same spot, new friends every time.* / *ร้านเดิม เพื่อนใหม่ทุกครั้ง*

- **About:** You have your rooftop and live-music bar, and you love pulling new people into your table.
- **เกี่ยวกับ:** คุณมีรูฟท็อปและบาร์ดนตรีสดประจำ และชอบชวนคนใหม่มาร่วมโต๊ะ
- **What drives them:** To be the centre of the table everyone wants to join. / เป็นศูนย์กลางของโต๊ะที่ทุกคนอยากนั่ง
- **What wears them out:** Quiet nights and your usual place being closed. / คืนที่เงียบเกินไป และวันที่ร้านประจำปิด
- **Best time:** Friday and Saturday after 8 pm / ศุกร์และเสาร์หลัง 2 ทุ่ม
- **In Bangkok:** Live-music bars, rooftops, karaoke / บาร์ดนตรีสด รูฟท็อป คาราโอเกะ
- **Spots:** 🎷 Saxophone Pub (Ratchathewi); 🌇 Silom and Sathon rooftops (Bang Rak); 🎤 Thonglor and Ekkamai bars (Watthana)
- **Clicks with:** 🥂 The Scene Seeker: They bring the new scene to your table.; 🏮 The Night-Market Regular: Same big table, they just pick the food.; 📚 The Cosy Creative: The quiet one who makes your playlist better.

### 🏮 BFSH: The Night-Market Regular / ขาประจำตลาดกลางคืน

*Big table, usual stall, new stories.* / *โต๊ะใหญ่ ร้านเดิม เรื่องใหม่*

- **About:** You know the best stall in the market and love a big, noisy table of friends.
- **เกี่ยวกับ:** คุณรู้ว่าร้านไหนในตลาดอร่อยที่สุด และชอบนั่งโต๊ะใหญ่กับเพื่อนเยอะ ๆ
- **What drives them:** A big table, lots of friends, and a stall you can trust. / โต๊ะใหญ่ เพื่อนเยอะ และร้านที่ไว้ใจได้
- **What wears them out:** Your favourite stall moving away or closing. / ร้านโปรดย้ายหรือเลิกขาย
- **Best time:** Weeknight dinners and weekends / ค่ำวันธรรมดาและเสาร์อาทิตย์
- **In Bangkok:** Victory Monument boat noodles, Wang Lang market, Chatuchak / ซอยก๋วยเตี๋ยวเรืออนุสาวรีย์ชัยฯ ตลาดวังหลัง จตุจักร
- **Spots:** 🍜 Victory Monument boat noodles (Ratchathewi); 🏮 Wang Lang Market (Bangkok Noi); 🛍️ Chatuchak Weekend Market (Chatuchak)
- **Clicks with:** 🍜 The Food Hunter: They find the new stall; you vouch for the old one.; 🍵 The Neighbourhood Keeper: They know every shop in the neighbourhood too.; 🎤 The Party Host: Same big table, they bring the music.

### 🚲 CDMN: The Quiet Wanderer / นักเดินเงียบสายสำรวจ

*There's always another corner.* / *เมืองนี้ยังมีมุมให้ค้นหา*

- **About:** You explore quietly with a few people: bike rides, unknown sois and the café you just found.
- **เกี่ยวกับ:** คุณชอบสำรวจที่ใหม่แบบเงียบ ๆ กับคนไม่กี่คน ปั่นจักรยาน เดินซอย และแวะคาเฟ่ที่เพิ่งเจอ
- **What drives them:** To find new corners of the city at your own pace. / ค้นหามุมใหม่ของเมืองด้วยตัวเอง ในจังหวะของตัวเอง
- **What wears them out:** Packed places and plans set by someone else. / ที่ที่คนแน่น และแพลนที่คนอื่นเป็นคนวาง
- **Best time:** Early mornings or golden hour / เช้าตรู่หรือช่วงแสงทอง
- **In Bangkok:** Bang Krachao, Khlong Ong Ang, Chao Phraya Sky Park / บางกระเจ้า คลองโอ่งอ่าง สวนลอยฟ้าเจ้าพระยา
- **Spots:** 🚲 Bang Krachao (Across the river from Khlong Toei); 🎨 Khlong Ong Ang (Phra Nakhon); 🌉 Chao Phraya Sky Park (Phra Nakhon and Khlong San)
- **Clicks with:** 🛕 The Temple Walker: Two quiet walkers; one likes new streets, one likes old ones.; 🛵 The Street Explorer: They bring the crew when you want company.; ☕ The Café Curator: Your walk always ends at their café.

### 🛕 CDMH: The Temple Walker / สายเดินชมวัด

*Quiet mornings in the old town.* / *เช้า ๆ เงียบ ๆ ในเมืองเก่า*

- **About:** Slow walks past temples, old buildings and canal communities, with people who like a story.
- **เกี่ยวกับ:** คุณชอบเดินช้า ๆ ผ่านวัด ตึกเก่า และชุมชนริมคลอง ไปกับคนที่ชอบฟังเรื่องเล่า
- **What drives them:** To find calm, and stories, in corners other people pass by. / หาความสงบและเรื่องเล่าในมุมที่คนอื่นเดินผ่าน
- **What wears them out:** Tourist spots so crowded you can't hear yourself think. / ที่เที่ยวที่คนแน่นจนคิดอะไรไม่ออก
- **Best time:** Mornings before 8 am / เช้าก่อน 8 โมง
- **In Bangkok:** Loha Prasat, Kudi Chin, Khlong Bang Luang / โลหะปราสาท ชุมชนกุฎีจีน คลองบางหลวง
- **Spots:** ✨ Loha Prasat (Phra Nakhon); ⛪ Kudi Chin (Thon Buri); 🎭 Khlong Bang Luang (Thonburi side)
- **Clicks with:** 📜 The Story Collector: They sit with the stories you walk past.; 🌳 The Park Regular: The same calm mornings, in a familiar park.; 🧭 The Old-Town Adventurer: They turn your quiet route into a group walk.

### ☕ CDSN: The Café Curator / นักคัดสรรคาเฟ่

*New café, good playlist, window seat.* / *คาเฟ่ใหม่ เพลงดี ที่นั่งริมหน้าต่าง*

- **About:** You find the cafés, bookshops and small galleries nobody knows yet, and stay for long talks.
- **เกี่ยวกับ:** คุณตามหาคาเฟ่ ร้านหนังสือ และแกลเลอรีเล็ก ๆ ที่ยังไม่มีใครรู้ และชอบนั่งคุยนาน ๆ
- **What drives them:** To find the right place before anyone else, and stay a while. / เจอที่ที่ใช่ก่อนใคร แล้วนั่งอยู่นาน ๆ
- **What wears them out:** Cafés so busy you have to give up your seat. / คาเฟ่ที่แน่นจนต้องรีบลุก
- **Best time:** Weekday afternoons / บ่ายวันธรรมดา
- **In Bangkok:** Ari, Talat Noi riverside cafés, indie bookshops / อารีย์ คาเฟ่ริมน้ำตลาดน้อย ร้านหนังสืออิสระ
- **Spots:** ☕ Ari (Phaya Thai); 🌊 Talat Noi riverside cafés (Samphanthawong); 📚 Indie bookshops (Around town, such as Candide Books)
- **Clicks with:** 📚 The Cosy Creative: They have a regular corner; you bring a new place to try.; 📜 The Story Collector: Long talks, one about design, one about history.; 🥂 The Scene Seeker: They throw the opening; you find the quiet table.

### 📜 CDSH: The Story Collector / นักสะสมเรื่องเล่า

*Every shophouse remembers.* / *ทุกตึกแถวมีความทรงจำ*

- **About:** Small museums, generations-old shops, and sitting down to hear a neighbourhood's stories.
- **เกี่ยวกับ:** คุณชอบพิพิธภัณฑ์เล็ก ๆ ร้านเก่าแก่ และการนั่งฟังเรื่องเล่าของย่าน
- **What drives them:** To understand how a place came to be the way it is. / ได้รู้ว่าแต่ละที่เป็นแบบนี้มาได้ยังไง
- **What wears them out:** Rushing through everything without hearing the story. / การรีบดูให้ครบทุกจุดโดยไม่ได้ฟังเรื่องราว
- **Best time:** Sunday afternoons / บ่ายวันอาทิตย์
- **In Bangkok:** Bangkokian Museum, Museum Siam, Phraeng Phuthon / พิพิธภัณฑ์ชาวบางกอก มิวเซียมสยาม แพร่งภูธร
- **Spots:** 🏡 Bangkokian Museum (Bang Rak); 🏛️ Museum Siam (Phra Nakhon); 🏘️ Phraeng Phuthon (Phra Nakhon)
- **Clicks with:** 🛕 The Temple Walker: They walk the route; you know its story.; 🍜 The Food Hunter: They find the old family shop; you ask how it started.; 🍵 The Neighbourhood Keeper: They know the neighbourhood's people; you know its past.

### 🧘 CFMN: The Steady Mover / สายขยับสม่ำเสมอ

*Same place, same time, every week.* / *ทุกสัปดาห์ ที่เดิม เวลาเดิม*

- **About:** Small-group routines in the city's newer green spaces: yoga, pilates or a run, same place, same time.
- **เกี่ยวกับ:** คุณชอบกิจวัตรกับกลุ่มเล็ก ๆ ทั้งโยคะ พิลาทิส หรือวิ่งในสวนสาธารณะยุคใหม่ ที่เดิม เวลาเดิม
- **What drives them:** The steady routine that keeps body and mind settled. / กิจวัตรสม่ำเสมอที่ทำให้กายและใจนิ่ง
- **What wears them out:** Schedules that change at the last minute. / ตารางที่ถูกเปลี่ยนกะทันหัน
- **Best time:** Early mornings before work / เช้าตรู่ก่อนทำงาน
- **In Bangkok:** Chula Centenary Park, Rot Fai Park, your yoga studio / อุทยาน 100 ปี จุฬาฯ สวนรถไฟ สตูดิโอโยคะประจำ
- **Spots:** 🌿 Chula Centenary Park (Pathum Wan); 🚲 Rot Fai Park (Chatuchak); 🧘 Your yoga studio (Near home or work)
- **Clicks with:** 🌳 The Park Regular: Same routine, one in a new park, one in an old one.; 🏸 The Team Player: They turn your routine into a team.; 🚲 The Quiet Wanderer: They show you a new route once in a while.

### 🌳 CFMH: The Park Regular / ขาประจำสวนสาธารณะ

*The usual lap, familiar faces.* / *รอบสวนเดิม คนคุ้นหน้า*

- **About:** Morning laps, tai chi or a walk around your park, greeting the regulars.
- **เกี่ยวกับ:** คุณชอบวิ่ง รำไทเก๊ก หรือเดินรอบสวนเดิมทุกเช้า และทักทายคนคุ้นหน้า
- **What drives them:** A simple rhythm among familiar faces. / จังหวะชีวิตที่เรียบง่ายกับหน้าคุ้น ๆ
- **What wears them out:** Noise and rush first thing in the morning. / ความวุ่นวายและเสียงดังตอนเช้า
- **Best time:** Dawn, 6 to 7 am / รุ่งเช้า 6 ถึง 7 โมง
- **In Bangkok:** Lumphini Park, Sanam Luang, the riverside at dawn / สวนลุมพินี สนามหลวง ริมน้ำยามเช้า
- **Spots:** 🌳 Lumphini Park (Pathum Wan); 🏯 Sanam Luang (Phra Nakhon); 🌅 Bang Lamphu riverside (Phra Nakhon)
- **Clicks with:** 🧘 The Steady Mover: Same early alarm, same love of a routine.; 🍵 The Neighbourhood Keeper: Your walk ends at their favourite morning stall.; 🛕 The Temple Walker: They know the quiet temple on your route.

### 📚 CFSN: The Cosy Creative / สายครีเอทีฟอบอุ่น

*Favourite spot, good book, a few friends.* / *ร้านโปรด หนังสือดี เพื่อนไม่กี่คน*

- **About:** Book circles, small workshops and the indie café you always return to.
- **เกี่ยวกับ:** คุณชอบวงอ่านหนังสือ เวิร์กช็อปเล็ก ๆ และคาเฟ่อินดี้ที่ไปประจำ
- **What drives them:** A cosy place to make something, at ease. / ที่อบอุ่นที่ได้ลงมือทำอะไรสักอย่างแบบสบาย ๆ
- **What wears them out:** Big parties where nobody talks about what you love. / ปาร์ตี้ใหญ่ที่ไม่มีใครคุยเรื่องที่คุณชอบ
- **Best time:** Sunday afternoons and quiet weeknights / บ่ายวันอาทิตย์และค่ำวันธรรมดาเงียบ ๆ
- **In Bangkok:** Book circles, craft workshops, your regular café / วงอ่านหนังสือ เวิร์กช็อปงานฝีมือ คาเฟ่ประจำ
- **Spots:** 📐 TCDC, Grand Postal Building (Bang Rak); 🏺 A ceramics studio (Around town); 📖 A book circle at your café (Ari or Samyan)
- **Clicks with:** ☕ The Café Curator: They bring news of a new café; you keep your corner.; 🍵 The Neighbourhood Keeper: Both of you are loyal to your favourite places.; 🎤 The Party Host: They pull you into the party; you bring the playlist.

### 🍵 CFSH: The Neighbourhood Keeper / เจ้าถิ่นประจำย่าน

*My neighbourhood, my shops.* / *ย่านของฉัน ร้านของฉัน*

- **About:** You know every shop in your area, the usual noodle place, the morning market, and love bringing friends.
- **เกี่ยวกับ:** คุณรู้จักทุกร้านในย่าน ร้านก๋วยเตี๋ยวประจำ ตลาดเช้า และชอบพาเพื่อนมาลอง
- **What drives them:** To belong to a neighbourhood and look after it. / รู้สึกเป็นส่วนหนึ่งของย่าน และช่วยดูแลย่านไว้
- **What wears them out:** Old shops closing and neighbourhoods changing too fast. / ร้านเก่าที่ปิดตัวและย่านที่เปลี่ยนเร็วเกินไป
- **Best time:** Early mornings and weekday lunches / เช้าตรู่และมื้อเที่ยงวันธรรมดา
- **In Bangkok:** Your morning market, your noodle shop, canal-side communities / ตลาดเช้าใกล้บ้าน ร้านก๋วยเตี๋ยวประจำ ชุมชนริมคลอง
- **Spots:** 🏘️ Bang Lamphu (Phra Nakhon); 💐 Pak Khlong Talat (Phra Nakhon); 🛶 Taling Chan Floating Market (Taling Chan)
- **Clicks with:** 📚 The Cosy Creative: Two regulars who like a quiet, familiar table.; 🏮 The Night-Market Regular: They bring friends to the shop you love.; 📜 The Story Collector: They love the neighbourhood's story as much as you.

## 4. The question sets members see

Exactly what each group is asked, in order, with the wording they see (this month's seasonal slot), the answers in their on-screen order, and the follow-ups.

### Locals

**1. จู่ ๆ ได้หยุดวันธรรมดา มีแค่คุณคนเดียว จะใช้วันนี้ยังไง?**  
A random weekday off, just you. How do you spend it?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🛕 The Temple Walker (CDMH) | เดินตลาดเช้าโชคชัย 4 คนเดียว อยากรู้จักทุกแผงที่ผ่าน | Walk the Chokchai 4 morning market alone, curious about every stall |
| 2 | 🍵 The Neighbourhood Keeper (CFSH) | ข้าวต้มร้านแถวเทเวศร์ที่จำเมนูคุณได้ แล้วหิ้วดอกไม้กลับบ้าน | Rice soup at the Thewet shop that knows your order, then flowers |
| 3 | 🎤 The Party Host (BFSN) | ฟู้ดคอร์ตซีคอนสแควร์ ที่นั่งประจำของคุณที่โต๊ะใหญ่ที่นั่งรวมกับคนอื่น | Seacon Square's food court, your seat at the big shared table |
| 4 | 🛵 The Street Explorer (BDMN) | แวะลองปีนผาที่เดอะ แร็กเก็ต คลับ ทั้งห้องมีแต่คนไม่รู้จัก | Drop-in climbing at The Racquet Club's walls, a room full of strangers |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**2. ออกไปเที่ยวบ่ายนี้กับเพื่อนใหม่ ไม่เกินคนละ 300 บาท ไปไหนกันดี?**  
An afternoon out with a new friend, under 300 baht each. Where do you go?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🪷 The Festival Regular (BFMH) | เดินเลือกของในตลาดบางแคที่คึกคัก ขนมชิ้นละ 20 บาทจากป้า ๆ ที่รู้จักคุณ | Browse busy Bang Khae market, 20-baht snacks from aunties who know you |
| 2 | 🏮 The Night-Market Regular (BFSH) | ร้านในตลาดโชคชัย 4 ที่เก็บโต๊ะใหญ่ไว้ให้คุณ จานละ 50 บาท | The Chokchai 4 stall that saves you the big table, 50-baht plates |
| 3 | ☕ The Café Curator (CDSN) | บิงซู 90 บาทในร้านของหวานดีไซน์เก๋แถวสนามเป้าที่เพิ่งเห็น | A 90-baht bingsu at a design-led Sanam Pao dessert shop, just spotted |
| 4 | 🚲 The Quiet Wanderer (CDMN) | เดินสำรวจทรู ดิจิทัล พาร์คขึ้นไปถึงสวนดาดฟ้า แล้วต่อกาแฟแก้วละ 60 บาท | Exploring True Digital Park up to the rooftop garden, then 60-baht coffee |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**3. มื้อเที่ยงวันอาทิตย์กับครอบครัว คุณเป็นคนเลือกร้าน ไปไหนดี?**  
Sunday lunch with family, and you get to pick. Where?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🥂 The Scene Seeker (BDSN) | ญาติ ๆ มากันครบ ที่ร้านในวัน แบงค็อกที่ลูกพี่ลูกน้องโพสต์ไม่หยุด | All the relatives at the One Bangkok restaurant a cousin keeps posting |
| 2 | 🧘 The Steady Mover (CFMN) | ตีแบดกับลูกพี่ลูกน้องทุกสัปดาห์ที่ศูนย์กีฬาทุ่งครุ ก่อนไปกินข้าว | Weekly badminton with one cousin at the Thung Khru sports centre |
| 3 | 🍜 The Food Hunter (BDSH) | พาทั้งบ้านไปกินข้าวมันไก่ประตูน้ำร้านพนักงานเสื้อชมพู ได้ไปสักที | The whole family at the pink-shirt Pratunam chicken rice. Finally |
| 4 | 🌳 The Park Regular (CFMH) | เดินรอบบึงหนองบอนเส้นที่ตายายชอบ แล้วไปกินผัดไทยโบราณ | A grandparent's favourite Nong Bon lake lap, then old-style pad thai |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**4. เพื่อนร่วมงานคนใหม่เพิ่งย้ายมากรุงเทพฯ เป็นอาทิตย์แรก จะพาไปกินมื้อเที่ยงที่ไหน?**  
A coworker just moved to Bangkok and it's their first week. Where do you take them for lunch?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🛵 The Street Explorer (BDMN) | พาเขากับเพื่อนร่วมทีมเดินฟู้ดฮอลล์ในเอ็มโพเรียม สุ่มเลือกร้านกัน | Walk them and the team through Emporium's food hall, picking at random |
| 2 | 🧭 The Old-Town Adventurer (BDMH) | พาทั้งทีมเดินลุยซอยหลังตลาดประตูน้ำ ทุกคนอยากรู้ว่าจะเจออะไร | Lead the whole team through Pratunam market's back sois, everyone curious |
| 3 | 📚 The Cosy Creative (CFSN) | มื้อเที่ยงสองคนที่โต๊ะมุมประจำในร้านเงียบ ๆ ที่วัน แบงค็อก | Lunch for two, your corner table in a quiet One Bangkok bistro |
| 4 | 🍵 The Neighbourhood Keeper (CFSH) | ข้าวแกงร้านแถวบางเขน ยังไม่ทันสั่ง สองจานก็มาวางแล้ว | Bang Khen curry and rice, two plates ready before you order |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**5. วันหยุดยาว ไม่ได้จองอะไรไว้ แถมเพื่อน ๆ ว่างกันหมด สุดท้ายไปจบที่ไหน?**  
A long weekend, nothing booked, and your friends are all free. Where does it take you?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🎤 The Party Host (BFSN) | โต๊ะบรันช์ยาวโต๊ะประจำแถวเจริญกรุง 103 เพื่อน ๆ ยังทยอยมาเรื่อย ๆ | Your long brunch table on Charoen Krung 103, friends still trickling in |
| 2 | 🛕 The Temple Walker (CDMH) | เดินเลาะชุมชนริมทางรถไฟสายแม่กลองที่ตลาดพลูกับเพื่อนสักคน ได้มาสักที | Walk Talat Phlu's old Maeklong rail lanes with one friend, finally |
| 3 | 📜 The Story Collector (CDSH) | ได้ไปพิพิธภัณฑ์ชาวบางกอกสักที นั่งเล่นในสวนบ้านเก่ากับเพื่อนสักคน | Finally, the Bangkokian Museum with one friend, lingering in its garden |
| 4 | 🏸 The Team Player (BFMN) | ฟุตซอลประจำสัปดาห์กับแก๊งในโกดังโรงงานยาสูบเก่า วันหยุดยาวเลยเตะเพิ่มอีกหลายเกม | The crew's weekly futsal in the old tobacco warehouse, extra holiday games |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**6. เพิ่งเจอคนที่อยากเป็นเพื่อนด้วย คุณจะชวนไปไหน?**  
You've just met someone you'd like to be friends with. What do you suggest?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🌳 The Park Regular (CFMH) | เดินเล่นเส้นที่คุณเดินเสมอในย่านดุสิต ไปจบที่คลองหน้าวัดเบญจฯ | The Dusit stroll you always take, ending at the Marble Temple's canal |
| 2 | 🚲 The Quiet Wanderer (CDMN) | เดินสำรวจแกลเลอรีใน MOCA ด้วยกัน แล้วไปต่อที่ไหนก็ได้ที่น่าสนใจ | Explore MOCA's galleries together, then wherever looks good |
| 3 | 🏮 The Night-Market Regular (BFSH) | ร้านประจำที่ลาดพร้าว 101 เพื่อน ๆ ลากเก้าอี้มาต่อโต๊ะ | Your stall on Lat Phrao 101, friends pulling up stools |
| 4 | 🥂 The Scene Seeker (BDSN) | ไปจ๊อดแฟร์กับเพื่อนที่รู้จักร่วมกัน สั่งเมนูที่กำลังดังสัปดาห์นี้ | Jodd Fairs food with mutual friends, ordering whatever's trending this week |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**7. นัดเจอคนใหม่ ๆ แล้วคุณได้เลือกเวลา ตอนไหนดี?**  
A meetup with new people, and you pick the time. When?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🍜 The Food Hunter (BDSH) | โต๊ะยาว 3 ทุ่มที่ร้านข้าวต้มถนนประชาสงเคราะห์ ได้มาสักที | 9pm long table at a Pracha Songkhro khao tom stall. Finally |
| 2 | 📚 The Cosy Creative (CFSN) | บรันช์สองคน 8 โมงเช้าแถวสุขุมวิท 101 พนักงานเก็บมุมประจำไว้ให้ | 8am brunch for two off Sukhumvit 101, the staff save your corner |
| 3 | 🧘 The Steady Mover (CFMN) | 6 โมงครึ่ง เดินรอบสกายวอล์กราชประสงค์กับคนแปลกหน้าอีกคน เส้นทางประจำของคุณ | 6:30am laps of the Ratchaprasong skywalk with one stranger, your route |
| 4 | 🧭 The Old-Town Adventurer (BDMH) | 3 ทุ่ม เดินทัวร์ซอยเก่าชุมชนเจริญไชยกับคนแปลกหน้าทั้งกลุ่ม | 9pm, strangers on a walking tour of Charoen Chai's old lanes |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**8. กลุ่มแชตคุยแผนวันเสาร์กันอย่างสนุกมาสามวัน ยังเลือกไม่ได้สักที คุณ…**  
The group chat has spent three happy days planning Saturday, still deciding. You…

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🧭 The Old-Town Adventurer (BDMH) | ปักหมุดให้ทุกคน เสาร์นี้เก้าโมง เดินชุมชนกุฎีจีนครั้งแรกของแก๊ง | Pin it for everyone: a first walk through Kudi Chin, 9am |
| 2 | 🚲 The Quiet Wanderer (CDMN) | ส่งสติกเกอร์เชียร์แผนของกลุ่ม แล้วเสาร์นี้ไปสำรวจแกลเลอรีคนเดียว | Send a cheering sticker, then explore a gallery alone on Saturday |
| 3 | 🏮 The Night-Market Regular (BFSH) | โพสต์ว่า "เยาวราช ร้านลุง หนึ่งทุ่ม" ทุกคนตอบตกลงทันที | Post "Yaowarat, the uncle's stall, 7pm" and everyone agrees instantly |
| 4 | 📚 The Cosy Creative (CFSN) | รอดูอยู่มุมประจำในคาเฟ่ มีเพื่อนหนึ่งคนนั่งข้าง ๆ | Wait it out in your corner of the café with one friend |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**9. คุยถูกคอกับใครสักคนที่โต๊ะ อะไรทำให้คุณอยากเจอเขาอีก?**  
You click with someone at a Table. What makes you want to meet them again?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🌳 The Park Regular (CFMH) | เดินปากคลองตลาดเงียบ ๆ อีกครั้ง เขาสังเกตเห็นของเล็ก ๆ ที่คุณรัก | One quiet Pak Khlong Talat walk again, them noticing what you love |
| 2 | 🎤 The Party Host (BFSN) | เป็นเจ้าภาพคืนบอร์ดเกมประจำสัปดาห์ด้วยกัน ช่วยกันดูแลทุกคน | Co-hosting the weekly board games night, both looking after everyone |
| 3 | 🥂 The Scene Seeker (BDSN) | นึกอยากไปก็ไป ดูดนตรีบนรูฟท็อปกับคนเยอะ ๆ อยู่จนดึก | On a whim, a rooftop gig with the crowd, staying late |
| 4 | 🛕 The Temple Walker (CDMH) | เดินเงียบ ๆ ตอนพลบค่ำเลียบคลองที่ทั้งสองคนเพิ่งเจอ | A quiet dusk walk along a canal you both just found |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**10. หิวผิดเวลา สุดท้ายไปจบที่ไหน?**  
You're hungry at the 'wrong' hour. Where do you end up?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🍵 The Neighbourhood Keeper (CFSH) | 6 โมงเช้าข้าวต้มที่ตลาดหัวตะเข้ ป้า ๆ ตักให้รอไว้แล้ว | 6 am rice soup at Hua Takhe, the aunties already ladling yours |
| 2 | 🛵 The Street Explorer (BDMN) | 5 ทุ่มเดินกลางฝูงคนที่จ๊อดแฟร์ รัชดา ตามหาร้านที่เห็นในออนไลน์ | 11 pm in the Jodd Fairs Ratchada crowd, hunting stalls spotted online |
| 3 | 🪷 The Festival Regular (BFMH) | ตีสี่เดินปากคลองตลาดที่คึกคัก แม่ค้าจำหน้าคุณได้ | 4 am, walking busy Pak Khlong Talat, sellers know your face |
| 4 | ☕ The Café Curator (CDSN) | 4 ทุ่มนั่งคนเดียวที่คาเฟ่ของหวานวิววัดอรุณ ที่มีคนโพสต์ไว้ | 10 pm alone at a Wat Arun dessert café someone posted |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**11. คืนข้ามปี คุณต้อนรับปีใหม่แบบไหน?**  
New Year's Eve. How do you see the new year in? *(seasonal slot)*

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | ☕ The Café Curator (CDSN) | คาเฟ่แจ๊สบนถนนเจริญนครที่เปิดเมื่อสัปดาห์ก่อน ไปกับเพื่อนสักคน | A jazz café on Charoen Nakhon that opened last week, one friend |
| 2 | 📜 The Story Collector (CDSH) | เคานต์ดาวน์ที่ตลาดน้อยครั้งแรกกับเพื่อนสักคน นั่งบนท่าน้ำเก่า | First Talat Noi countdown with one friend, sat on an old pier |
| 3 | 🏸 The Team Player (BFMN) | เต้นตามดีเจที่ลานเคานต์ดาวน์เซ็นทรัลเวิลด์กับแก๊ง ไปทุกปี | Dancing to the DJ at CentralWorld's countdown with the crew, every year |
| 4 | 🪷 The Festival Regular (BFMH) | เดินซอยเก่าบางลำพูตอนเที่ยงคืนกับแก๊ง ทำกันทุกปี | The gang's yearly midnight walk through Bang Lamphu's old lanes |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**12. วันหยุดยาว คนกรุงเทพฯ ครึ่งเมืองกลับต่างจังหวัด เมืองเงียบลง แผนของคุณเกิดขึ้นยังไง?**  
A long weekend, half of Bangkok has gone upcountry and the city is quiet. How do the plans come together?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🧘 The Steady Mover (CFMN) | นัดเพื่อนสักคนไว้ล่วงหน้า ตีแบดที่คอร์ตเดิมแถวศรีนครินทร์ | Planned ahead with one friend: badminton, your court on Srinakarin |
| 2 | 🍜 The Food Hunter (BDSH) | ทักกลุ่มนาทีสุดท้าย แล้วไปกินอาหารทะเลย่านท่าข้าม ร้านไหนเปิดก็ร้านนั้น | Last-minute group text, then Tha Kham seafood, whichever shop is open |
| 3 | 🚲 The Quiet Wanderer (CDMN) | ทักเพื่อนสักคน แล้วปั่นจักรยานไปตลาดป๊อปอัปแบบไม่ได้วางแผน | Text one friend, cycle to a pop-up market on a whim |
| 4 | 🏮 The Night-Market Regular (BFSH) | นัดกันไว้หลายสัปดาห์ มื้อเย็นของแก๊งที่โต๊ะเดิมริมน้ำแถววัดกัลยาณ์ | Planned weeks ago: the gang's dinner at your table by Wat Kalaya |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**13. ทำไมคืนนี้คุณถึงตอบตกลง?**  
Why did you say yes to tonight?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 📜 The Story Collector (CDSH) | อยากกลับก่อนก็ได้ ไปนั่งกินก๋วยเตี๋ยวเงียบ ๆ ที่ร้านไม่มีป้าย | Free to leave early for quiet noodles at an unmarked stall |
| 2 | 🏸 The Team Player (BFMN) | แก๊งเต้นคืนวันศุกร์ยังรอคุณมาก่อนถึงจะเริ่ม | The Friday dance crew still waits for you before starting |
| 3 | 🍵 The Neighbourhood Keeper (CFSH) | ทำขนมไปช่วยงานมื้อเย็นเล็ก ๆ ของเพื่อนบ้าน เหมือนทุกครั้ง | Making dessert for a neighbour's small dinner, like every time |
| 4 | 🛵 The Street Explorer (BDMN) | ทัวร์ปั่นจักรยานกลางคืนครั้งแรก ผ่านห้างย่านสยาม กลุ่มใหญ่ ปั่นสบาย ๆ | A first night bike tour past Siam's malls, big group, easy pace |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**14. ทริปครอบครัวหนึ่งวันแบบไม่ต้องออกนอกกรุงเทพฯ จะจัดกันยังไง?**  
A family day trip without leaving Bangkok. How does it come together?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 📚 The Cosy Creative (CFSN) | ตัดสินใจตอนกินข้าวเช้า ไปกับพี่น้องหนึ่งคน ชาไทยเย็น มุมประจำในยูเนี่ยน มอลล์ | Decided at breakfast: a sibling, Thai tea, your corner at Union Mall |
| 2 | ☕ The Café Curator (CDSN) | วางแผนไว้ก่อน ไปดูนิทรรศการที่เพิ่งเปิดอาทิตย์ก่อนที่หอศิลป์จิม ทอมป์สัน กับหลานหนึ่งคน | Planned ahead: one cousin, the Jim Thompson show that opened last week |
| 3 | 🧭 The Old-Town Adventurer (BDMH) | วางแผนตามเวลาน้ำขึ้นน้ำลง พาลูกพี่ลูกน้องไปเดินสะพานไม้ในป่าชายเลนครั้งแรก | Planned around the tides: the cousins' first walk on the mangrove boardwalk |
| 4 | 🪷 The Festival Regular (BFMH) | กินข้าวเช้าอยู่ก็ “ไปกันเลย” พาลูกพี่ลูกน้องไปเก็บผลไม้ที่สวนเดิมอีกรอบ | 'Let's go' at breakfast: cousins fruit picking at the farm, again |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**15. บ่ายวันเสาร์ว่าง ๆ ในเมืองที่คุณโตมา สุดท้ายไปโผล่ที่ไหน?**  
A free Saturday afternoon in the city you grew up in. Where do you end up?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🏸 The Team Player (BFMN) | เล่นฟริสบีกับชมรมที่สวนเบญจกิติ ทุกเสาร์ตั้งแต่มีนาคม | Frisbee games at Benjakitti with the club, every Saturday since March |
| 2 | 📜 The Story Collector (CDSH) | นั่งกินขนมไทยช้า ๆ ที่ตลาดนางเลิ้งกับเพื่อนสักคน ได้มาซะที | Slow Thai sweets at Nang Loeng with one friend, about time |
| 3 | 🛕 The Temple Walker (CDMH) | เดินเลาะทางริมคลองลัดมะยมกับเพื่อนสักคน ได้มาสักที | Wander the Lat Mayom canal paths with one friend. Finally |
| 4 | 🎤 The Party Host (BFSN) | ทั้งแก๊งนั่งโต๊ะประจำชั้นบนสุดของเดอะ คอมมอนส์ ทองหล่อ | The whole gang at your table on The Commons' top floor, Thonglor |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**16. พ่อแม่หรือญาติผู้ใหญ่เข้าเมืองมาหนึ่งวัน แล้วให้คุณจัดแพลนทั้งหมด…**  
Your parents or an older relative visit for the day. The plan is yours…

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🥂 The Scene Seeker (BDSN) | มื้อเที่ยงของญาติ ๆ ที่ร้านริมน้ำถนนเจริญนครที่ลูกพี่ลูกน้องเพิ่งเจอ | The relatives' lunch at a Charoen Nakhon spot a cousin just found |
| 2 | 🌳 The Park Regular (CFMH) | เดินตลาดมือสองปัฐวิกรณ์กับพ่อแม่ ลุงขายแผ่นเสียงเก่ายังจำได้ | Walking Pattavikorn's old second-hand lanes with your parents, the record seller remembers |
| 3 | 🧘 The Steady Mover (CFMN) | ชั้นนิทรรศการลองเล่นได้ในศูนย์วิทยาศาสตร์เพื่อการศึกษา เอกมัย ที่พ่อแม่ชอบ | The Science Centre's hands-on floors at Ekkamai, your parents' favourite |
| 4 | 🍜 The Food Hunter (BDSH) | ทั้งบ้านไปตลาดพลู สั่งเมนูที่ยังไม่มีใครเคยกิน | The whole family at Talat Phlu, ordering dishes nobody has tried |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**Seasonal slot by month:** Jan → First week back after New Year. Where does the team's welcome-back lunch go?; Feb → 14 February, and you're spending it with friends. What's the plan?; Mar → Kite season, and the afternoons are windy. Where does the family go?; Apr → Songkran afternoon, and the whole city is splashing. Where are you?; May → Mango season is here. Where do you and your friends go for it?; Jun → Rainy season, and an evening food walk with people you just met. Which part of town?; Jul → Rainy season, and an evening food walk with people you just met. Which part of town?; Aug → Rainy season, and an evening food walk with people you just met. Which part of town?; Sep → Rainy season, and an evening food walk with people you just met. Which part of town?; Oct → Vegetarian Festival week. Where do you eat jay food with a few people from the app?; Nov → Loy Krathong night with a few people from the app. Where does your Table go?; Dec → New Year's Eve. How do you see the new year in?

**Follow-ups** (asked only when a letter is close, 2 at most):

- **F1. เย็นวันศุกร์หลังเลิกงาน เพื่อนร่วมงานถามว่าไปไหนต่อ คุณเสนออะไร?** / Friday after work, a coworker asks what's next. What do you suggest?  
  CFSN: One teammate, two books, your seat at a Sai Mai garden café · BDMN: The whole team's first climbing session at Rock Domain, Bang Na · CFSH: Rice soup at Bang Khae market, one teammate, the aunty knows you · BDMH: The team on bikes after dark, exploring Talat Noi's old lanes
- **F2. เพื่อน ๆ อยากมาเที่ยวฝั่งตะวันออกถิ่นคุณสักที จะพาไปไหน?** / Your friends finally want to see your side of town, out east. Where do you take them?  
  BDSH: The gang at a Lat Phrao 101 stall a friend swears by · CFMN: Badminton with one friend at your court in Wang Thonglang, every week · CDMH: With one friend, finally walking the Khlong Thap Chang canal · BFSN: Your gang's food hall at The Mall Bang Kapi, every payday
- **F3. คาเฟ่ประจำปิดรีโนเวตหนึ่งเดือน ช่วงนี้ไปนั่งที่ไหนแทน?** / Your usual café shuts for a month of repairs. Where do you go instead?  
  BFMH: Strolling busy Saphan Khwai market, the aunties already pouring your coffee · CFMH: Strolling Nang Loeng Market to the coffee stall that remembers you · BDSN: Laptop open in a packed Samyan Mitrtown café a friend swears by · CDSN: A tip leads you to a tiny Inthamara café, one corner seat
- **F4. เพื่อนมาย่านคุณเป็นครั้งแรก คุณพาไป…** / A friend visits your side of Bangkok for the first time. You show them…  
  CDMN: Just two, walking to the Chokchai 4 café you've meant to try · CDSH: Dinner for two in that old Phra Khanong shophouse, finally going in · BFSH: The gang at Udom Suk's night stalls, the grill aunty knows you · BFMN: Your crew's evening dance class in Huai Khwang, your friend joining in

### Newcomers to Bangkok

**1. จู่ ๆ ได้หยุดวันธรรมดาในเมืองใหม่ มีแค่คุณคนเดียว จะใช้วันนี้ยังไง?**  
A random weekday off in your new city, just you. How do you spend it?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🛕 The Temple Walker (CDMH) | เดินตลาดเช้าโชคชัย 4 คนเดียว อยากรู้จักทุกแผงที่ผ่าน | Walk the Chokchai 4 morning market alone, curious about every stall |
| 2 | 🍵 The Neighbourhood Keeper (CFSH) | ข้าวต้มร้านแถวเทเวศร์ที่จำเมนูคุณได้ แล้วหิ้วดอกไม้กลับบ้าน | Rice soup at the Thewet shop that knows your order, then flowers |
| 3 | 🎤 The Party Host (BFSN) | ฟู้ดคอร์ตซีคอนสแควร์ ที่นั่งประจำของคุณที่โต๊ะใหญ่ที่นั่งรวมกับคนอื่น | Seacon Square's food court, your seat at the big shared table |
| 4 | 🛵 The Street Explorer (BDMN) | แวะลองปีนผาที่เดอะ แร็กเก็ต คลับ ทั้งห้องมีแต่คนไม่รู้จัก | Drop-in climbing at The Racquet Club's walls, a room full of strangers |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**2. ออกไปเที่ยวบ่ายนี้กับเพื่อนใหม่ ไม่เกินคนละ 300 บาท ไปไหนกันดี?**  
An afternoon out with a new friend, under 300 baht each. Where do you go?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🪷 The Festival Regular (BFMH) | เดินเลือกของในตลาดบางแคที่คึกคัก ขนมชิ้นละ 20 บาทจากป้า ๆ ที่รู้จักคุณ | Browse busy Bang Khae market, 20-baht snacks from aunties who know you |
| 2 | 🏮 The Night-Market Regular (BFSH) | ร้านในตลาดโชคชัย 4 ที่เก็บโต๊ะใหญ่ไว้ให้คุณ จานละ 50 บาท | The Chokchai 4 stall that saves you the big table, 50-baht plates |
| 3 | ☕ The Café Curator (CDSN) | บิงซู 90 บาทในร้านของหวานดีไซน์เก๋แถวสนามเป้าที่เพิ่งเห็น | A 90-baht bingsu at a design-led Sanam Pao dessert shop, just spotted |
| 4 | 🚲 The Quiet Wanderer (CDMN) | เดินสำรวจทรู ดิจิทัล พาร์คขึ้นไปถึงสวนดาดฟ้า แล้วต่อกาแฟแก้วละ 60 บาท | Exploring True Digital Park up to the rooftop garden, then 60-baht coffee |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**3. มื้อเที่ยงวันอาทิตย์กับครอบครัว คุณเป็นคนเลือกร้าน ไปไหนดี?**  
Sunday lunch with family, and you get to pick. Where?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🥂 The Scene Seeker (BDSN) | ญาติ ๆ มากันครบ ที่ร้านในวัน แบงค็อกที่ลูกพี่ลูกน้องโพสต์ไม่หยุด | All the relatives at the One Bangkok restaurant a cousin keeps posting |
| 2 | 🧘 The Steady Mover (CFMN) | ตีแบดกับลูกพี่ลูกน้องทุกสัปดาห์ที่ศูนย์กีฬาทุ่งครุ ก่อนไปกินข้าว | Weekly badminton with one cousin at the Thung Khru sports centre |
| 3 | 🍜 The Food Hunter (BDSH) | พาทั้งบ้านไปกินข้าวมันไก่ประตูน้ำร้านพนักงานเสื้อชมพู ได้ไปสักที | The whole family at the pink-shirt Pratunam chicken rice. Finally |
| 4 | 🌳 The Park Regular (CFMH) | เดินรอบบึงหนองบอนเส้นที่ตายายชอบ แล้วไปกินผัดไทยโบราณ | A grandparent's favourite Nong Bon lake lap, then old-style pad thai |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**4. ได้พักเที่ยงเต็มชั่วโมง บ่ายไม่มีประชุม ไปไหนดี?**  
A full hour for lunch and no meeting after. Where does it go?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🛵 The Street Explorer (BDMN) | ชวนคนทั้งชั้นไปเดินสำรวจฟู้ดฮอลล์สามย่านมิตรทาวน์ | Rope in the whole floor to explore Samyan Mitrtown's food hall |
| 2 | 🧭 The Old-Town Adventurer (BDMH) | ใครว่างก็มา เดินสำรวจซอยเก่าหลังวัดระฆัง | Whoever's free walks the old lanes behind Wat Rakhang, exploring |
| 3 | 📚 The Cosy Creative (CFSN) | สามคนที่ร้านเบเกอรี่แถวดอนเมือง เมนูมาโดยไม่ต้องสั่ง | Three of you at a Don Mueang bakery, orders up without asking |
| 4 | 🍵 The Neighbourhood Keeper (CFSH) | ร้านข้าวหมกฮาลาลซอยเจริญกรุง 103 เจ้าของร้านจำได้ทั้งสามคน | The Charoen Krung 103 halal khao mok shop, owner knows you three |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**5. วันหยุดยาว ไม่ได้จองอะไรไว้ แถมเพื่อน ๆ ว่างกันหมด สุดท้ายไปจบที่ไหน?**  
A long weekend, nothing booked, and your friends are all free. Where does it take you?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🎤 The Party Host (BFSN) | โต๊ะบรันช์ยาวโต๊ะประจำแถวเจริญกรุง 103 เพื่อน ๆ ยังทยอยมาเรื่อย ๆ | Your long brunch table on Charoen Krung 103, friends still trickling in |
| 2 | 🛕 The Temple Walker (CDMH) | เดินเลาะชุมชนริมทางรถไฟสายแม่กลองที่ตลาดพลูกับเพื่อนสักคน ได้มาสักที | Walk Talat Phlu's old Maeklong rail lanes with one friend, finally |
| 3 | 📜 The Story Collector (CDSH) | ได้ไปพิพิธภัณฑ์ชาวบางกอกสักที นั่งเล่นในสวนบ้านเก่ากับเพื่อนสักคน | Finally, the Bangkokian Museum with one friend, lingering in its garden |
| 4 | 🏸 The Team Player (BFMN) | ฟุตซอลประจำสัปดาห์กับแก๊งในโกดังโรงงานยาสูบเก่า วันหยุดยาวเลยเตะเพิ่มอีกหลายเกม | The crew's weekly futsal in the old tobacco warehouse, extra holiday games |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**6. เพิ่งเจอคนที่อยากเป็นเพื่อนด้วย คุณจะชวนไปไหน?**  
You've just met someone you'd like to be friends with. What do you suggest?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🌳 The Park Regular (CFMH) | เดินเล่นเส้นที่คุณเดินเสมอในย่านดุสิต ไปจบที่คลองหน้าวัดเบญจฯ | The Dusit stroll you always take, ending at the Marble Temple's canal |
| 2 | 🚲 The Quiet Wanderer (CDMN) | เดินสำรวจแกลเลอรีใน MOCA ด้วยกัน แล้วไปต่อที่ไหนก็ได้ที่น่าสนใจ | Explore MOCA's galleries together, then wherever looks good |
| 3 | 🏮 The Night-Market Regular (BFSH) | ร้านประจำที่ลาดพร้าว 101 เพื่อน ๆ ลากเก้าอี้มาต่อโต๊ะ | Your stall on Lat Phrao 101, friends pulling up stools |
| 4 | 🥂 The Scene Seeker (BDSN) | ไปจ๊อดแฟร์กับเพื่อนที่รู้จักร่วมกัน สั่งเมนูที่กำลังดังสัปดาห์นี้ | Jodd Fairs food with mutual friends, ordering whatever's trending this week |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**7. นัดเจอคนใหม่ ๆ แล้วคุณได้เลือกเวลา ตอนไหนดี?**  
A meetup with new people, and you pick the time. When?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🍜 The Food Hunter (BDSH) | โต๊ะยาว 3 ทุ่มที่ร้านข้าวต้มถนนประชาสงเคราะห์ ได้มาสักที | 9pm long table at a Pracha Songkhro khao tom stall. Finally |
| 2 | 📚 The Cosy Creative (CFSN) | บรันช์สองคน 8 โมงเช้าแถวสุขุมวิท 101 พนักงานเก็บมุมประจำไว้ให้ | 8am brunch for two off Sukhumvit 101, the staff save your corner |
| 3 | 🧘 The Steady Mover (CFMN) | 6 โมงครึ่ง เดินรอบสกายวอล์กราชประสงค์กับคนแปลกหน้าอีกคน เส้นทางประจำของคุณ | 6:30am laps of the Ratchaprasong skywalk with one stranger, your route |
| 4 | 🧭 The Old-Town Adventurer (BDMH) | 3 ทุ่ม เดินทัวร์ซอยเก่าชุมชนเจริญไชยกับคนแปลกหน้าทั้งกลุ่ม | 9pm, strangers on a walking tour of Charoen Chai's old lanes |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**8. กลุ่มแชตคุยแผนวันเสาร์กันอย่างสนุกมาสามวัน ยังเลือกไม่ได้สักที คุณ…**  
The group chat has spent three happy days planning Saturday, still deciding. You…

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🧭 The Old-Town Adventurer (BDMH) | ปักหมุดให้ทุกคน เสาร์นี้เก้าโมง เดินชุมชนกุฎีจีนครั้งแรกของแก๊ง | Pin it for everyone: a first walk through Kudi Chin, 9am |
| 2 | 🚲 The Quiet Wanderer (CDMN) | ส่งสติกเกอร์เชียร์แผนของกลุ่ม แล้วเสาร์นี้ไปสำรวจแกลเลอรีคนเดียว | Send a cheering sticker, then explore a gallery alone on Saturday |
| 3 | 🏮 The Night-Market Regular (BFSH) | โพสต์ว่า "เยาวราช ร้านลุง หนึ่งทุ่ม" ทุกคนตอบตกลงทันที | Post "Yaowarat, the uncle's stall, 7pm" and everyone agrees instantly |
| 4 | 📚 The Cosy Creative (CFSN) | รอดูอยู่มุมประจำในคาเฟ่ มีเพื่อนหนึ่งคนนั่งข้าง ๆ | Wait it out in your corner of the café with one friend |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**9. คุยถูกคอกับใครสักคนที่โต๊ะ อะไรทำให้คุณอยากเจอเขาอีก?**  
You click with someone at a Table. What makes you want to meet them again?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🌳 The Park Regular (CFMH) | เดินปากคลองตลาดเงียบ ๆ อีกครั้ง เขาสังเกตเห็นของเล็ก ๆ ที่คุณรัก | One quiet Pak Khlong Talat walk again, them noticing what you love |
| 2 | 🎤 The Party Host (BFSN) | เป็นเจ้าภาพคืนบอร์ดเกมประจำสัปดาห์ด้วยกัน ช่วยกันดูแลทุกคน | Co-hosting the weekly board games night, both looking after everyone |
| 3 | 🥂 The Scene Seeker (BDSN) | นึกอยากไปก็ไป ดูดนตรีบนรูฟท็อปกับคนเยอะ ๆ อยู่จนดึก | On a whim, a rooftop gig with the crowd, staying late |
| 4 | 🛕 The Temple Walker (CDMH) | เดินเงียบ ๆ ตอนพลบค่ำเลียบคลองที่ทั้งสองคนเพิ่งเจอ | A quiet dusk walk along a canal you both just found |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**10. หิวผิดเวลา สุดท้ายไปจบที่ไหน?**  
You're hungry at the 'wrong' hour. Where do you end up?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🍵 The Neighbourhood Keeper (CFSH) | 6 โมงเช้าข้าวต้มที่ตลาดหัวตะเข้ ป้า ๆ ตักให้รอไว้แล้ว | 6 am rice soup at Hua Takhe, the aunties already ladling yours |
| 2 | 🛵 The Street Explorer (BDMN) | 5 ทุ่มเดินกลางฝูงคนที่จ๊อดแฟร์ รัชดา ตามหาร้านที่เห็นในออนไลน์ | 11 pm in the Jodd Fairs Ratchada crowd, hunting stalls spotted online |
| 3 | 🪷 The Festival Regular (BFMH) | ตีสี่เดินปากคลองตลาดที่คึกคัก แม่ค้าจำหน้าคุณได้ | 4 am, walking busy Pak Khlong Talat, sellers know your face |
| 4 | ☕ The Café Curator (CDSN) | 4 ทุ่มนั่งคนเดียวที่คาเฟ่ของหวานวิววัดอรุณ ที่มีคนโพสต์ไว้ | 10 pm alone at a Wat Arun dessert café someone posted |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**11. คืนข้ามปี คุณต้อนรับปีใหม่แบบไหน?**  
New Year's Eve. How do you see the new year in? *(seasonal slot)*

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | ☕ The Café Curator (CDSN) | คาเฟ่แจ๊สบนถนนเจริญนครที่เปิดเมื่อสัปดาห์ก่อน ไปกับเพื่อนสักคน | A jazz café on Charoen Nakhon that opened last week, one friend |
| 2 | 📜 The Story Collector (CDSH) | เคานต์ดาวน์ที่ตลาดน้อยครั้งแรกกับเพื่อนสักคน นั่งบนท่าน้ำเก่า | First Talat Noi countdown with one friend, sat on an old pier |
| 3 | 🏸 The Team Player (BFMN) | เต้นตามดีเจที่ลานเคานต์ดาวน์เซ็นทรัลเวิลด์กับแก๊ง ไปทุกปี | Dancing to the DJ at CentralWorld's countdown with the crew, every year |
| 4 | 🪷 The Festival Regular (BFMH) | เดินซอยเก่าบางลำพูตอนเที่ยงคืนกับแก๊ง ทำกันทุกปี | The gang's yearly midnight walk through Bang Lamphu's old lanes |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**12. วันหยุดยาว คนกรุงเทพฯ ครึ่งเมืองกลับต่างจังหวัด เมืองเงียบลง แผนของคุณเกิดขึ้นยังไง?**  
A long weekend, half of Bangkok has gone upcountry and the city is quiet. How do the plans come together?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🧘 The Steady Mover (CFMN) | นัดเพื่อนสักคนไว้ล่วงหน้า ตีแบดที่คอร์ตเดิมแถวศรีนครินทร์ | Planned ahead with one friend: badminton, your court on Srinakarin |
| 2 | 🍜 The Food Hunter (BDSH) | ทักกลุ่มนาทีสุดท้าย แล้วไปกินอาหารทะเลย่านท่าข้าม ร้านไหนเปิดก็ร้านนั้น | Last-minute group text, then Tha Kham seafood, whichever shop is open |
| 3 | 🚲 The Quiet Wanderer (CDMN) | ทักเพื่อนสักคน แล้วปั่นจักรยานไปตลาดป๊อปอัปแบบไม่ได้วางแผน | Text one friend, cycle to a pop-up market on a whim |
| 4 | 🏮 The Night-Market Regular (BFSH) | นัดกันไว้หลายสัปดาห์ มื้อเย็นของแก๊งที่โต๊ะเดิมริมน้ำแถววัดกัลยาณ์ | Planned weeks ago: the gang's dinner at your table by Wat Kalaya |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**13. ทำไมคืนนี้คุณถึงตอบตกลง?**  
Why did you say yes to tonight?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 📜 The Story Collector (CDSH) | อยากกลับก่อนก็ได้ ไปนั่งกินก๋วยเตี๋ยวเงียบ ๆ ที่ร้านไม่มีป้าย | Free to leave early for quiet noodles at an unmarked stall |
| 2 | 🏸 The Team Player (BFMN) | แก๊งเต้นคืนวันศุกร์ยังรอคุณมาก่อนถึงจะเริ่ม | The Friday dance crew still waits for you before starting |
| 3 | 🍵 The Neighbourhood Keeper (CFSH) | ทำขนมไปช่วยงานมื้อเย็นเล็ก ๆ ของเพื่อนบ้าน เหมือนทุกครั้ง | Making dessert for a neighbour's small dinner, like every time |
| 4 | 🛵 The Street Explorer (BDMN) | ทัวร์ปั่นจักรยานกลางคืนครั้งแรก ผ่านห้างย่านสยาม กลุ่มใหญ่ ปั่นสบาย ๆ | A first night bike tour past Siam's malls, big group, easy pace |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**14. ทริปครอบครัวหนึ่งวันแบบไม่ต้องออกนอกกรุงเทพฯ จะจัดกันยังไง?**  
A family day trip without leaving Bangkok. How does it come together?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 📚 The Cosy Creative (CFSN) | ตัดสินใจตอนกินข้าวเช้า ไปกับพี่น้องหนึ่งคน ชาไทยเย็น มุมประจำในยูเนี่ยน มอลล์ | Decided at breakfast: a sibling, Thai tea, your corner at Union Mall |
| 2 | ☕ The Café Curator (CDSN) | วางแผนไว้ก่อน ไปดูนิทรรศการที่เพิ่งเปิดอาทิตย์ก่อนที่หอศิลป์จิม ทอมป์สัน กับหลานหนึ่งคน | Planned ahead: one cousin, the Jim Thompson show that opened last week |
| 3 | 🧭 The Old-Town Adventurer (BDMH) | วางแผนตามเวลาน้ำขึ้นน้ำลง พาลูกพี่ลูกน้องไปเดินสะพานไม้ในป่าชายเลนครั้งแรก | Planned around the tides: the cousins' first walk on the mangrove boardwalk |
| 4 | 🪷 The Festival Regular (BFMH) | กินข้าวเช้าอยู่ก็ “ไปกันเลย” พาลูกพี่ลูกน้องไปเก็บผลไม้ที่สวนเดิมอีกรอบ | 'Let's go' at breakfast: cousins fruit picking at the farm, again |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**15. บ่ายวันเสาร์ว่าง ๆ หลังย้ายมากรุงเทพฯ ได้ไม่กี่เดือน สุดท้ายไปโผล่ที่ไหน?**  
A free Saturday afternoon, a few months after you moved to Bangkok. Where do you end up?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🏸 The Team Player (BFMN) | เล่นฟริสบีกับชมรมที่สวนเบญจกิติ ทุกเสาร์ตั้งแต่มีนาคม | Frisbee games at Benjakitti with the club, every Saturday since March |
| 2 | 📜 The Story Collector (CDSH) | นั่งกินขนมไทยช้า ๆ ที่ตลาดนางเลิ้งกับเพื่อนสักคน ได้มาซะที | Slow Thai sweets at Nang Loeng with one friend, about time |
| 3 | 🛕 The Temple Walker (CDMH) | เดินเลาะทางริมคลองลัดมะยมกับเพื่อนสักคน ได้มาสักที | Wander the Lat Mayom canal paths with one friend. Finally |
| 4 | 🎤 The Party Host (BFSN) | ทั้งแก๊งนั่งโต๊ะประจำชั้นบนสุดของเดอะ คอมมอนส์ ทองหล่อ | The whole gang at your table on The Commons' top floor, Thonglor |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**16. พ่อแม่มาเยี่ยมชีวิตใหม่ของคุณที่กรุงเทพฯ แล้วให้คุณจัดแพลนทั้งหมด…**  
Your parents come to Bangkok to see your new life and leave the whole plan to you…

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🥂 The Scene Seeker (BDSN) | มื้อเที่ยงของญาติ ๆ ที่ร้านริมน้ำถนนเจริญนครที่ลูกพี่ลูกน้องเพิ่งเจอ | The relatives' lunch at a Charoen Nakhon spot a cousin just found |
| 2 | 🌳 The Park Regular (CFMH) | เดินตลาดมือสองปัฐวิกรณ์กับพ่อแม่ ลุงขายแผ่นเสียงเก่ายังจำได้ | Walking Pattavikorn's old second-hand lanes with your parents, the record seller remembers |
| 3 | 🧘 The Steady Mover (CFMN) | ชั้นนิทรรศการลองเล่นได้ในศูนย์วิทยาศาสตร์เพื่อการศึกษา เอกมัย ที่พ่อแม่ชอบ | The Science Centre's hands-on floors at Ekkamai, your parents' favourite |
| 4 | 🍜 The Food Hunter (BDSH) | ทั้งบ้านไปตลาดพลู สั่งเมนูที่ยังไม่มีใครเคยกิน | The whole family at Talat Phlu, ordering dishes nobody has tried |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**Seasonal slot by month:** Jan → First week back after New Year. Where does the team's welcome-back lunch go?; Feb → 14 February, and you're spending it with friends. What's the plan?; Mar → Kite season, and the afternoons are windy. Where does the family go?; Apr → Songkran afternoon, and the whole city is splashing. Where are you?; May → Mango season is here. Where do you and your friends go for it?; Jun → Rainy season, and an evening food walk with people you just met. Which part of town?; Jul → Rainy season, and an evening food walk with people you just met. Which part of town?; Aug → Rainy season, and an evening food walk with people you just met. Which part of town?; Sep → Rainy season, and an evening food walk with people you just met. Which part of town?; Oct → Vegetarian Festival week. Where do you eat jay food with a few people from the app?; Nov → Loy Krathong night with a few people from the app. Where does your Table go?; Dec → New Year's Eve. How do you see the new year in?

**Follow-ups** (asked only when a letter is close, 2 at most):

- **F1. ไปปาร์ตี้ที่รู้จักแค่คนเดียว แบบไหนถึงเป็นคืนที่ดี?** / A party where you know one person. What makes it a good night?  
  CDMH: Walking your one friend home down old Itsaraphap lanes you don't know · BFSN: The whole crowd at your favourite Phrom Phong garden café, soft music · CFMN: It's near Benjasiri, your same quiet walk ready when you need air · BDSH: Helping the host serve big pots of khao tom to strangers
- **F2. นัดเพื่อนที่เจอในแอปตอนพระอาทิตย์ตก ตอนฟ้าเป็นสีส้ม คุณสองคนอยู่ที่ไหน?** / Meeting a friend from the app at sunset. Where are you two when the sky turns orange?  
  CFSN: One more slow turn on the Asiatique wheel as it goes orange · BDMH: Climbing the Golden Mount with the sunset crowd, your first time up · CFSH: Khanom krok at your stall by the Thawi Watthana orchards at dusk · BDMN: Group bike ride to Rama VIII Bridge, a route you just found
- **F3. ว่างสามชั่วโมงกับหนังสือที่วางไม่ลง ไปไหนดี?** / Three free hours and a book you can't put down. Where?  
  BFMH: Chapter, lap, chapter round Santichaiprakarn Park, the evening crowd waves · CDMN: Walking and reading round KMUTT's campus lake, a spot just found · CDSN: A desk at the TCDC library, a membership you finally bought · BFSH: Your seat at a busy Victory Monument kopi shop, students all round
- **F4. เดือนเมษา โดนปืนฉีดน้ำสาดเปียกทั้งตัวระหว่างไปประชุมงาน คุณ…** / April. A water gun soaks you on the way to a work meeting. You…  
  BDSN: Move the meeting to an EmQuartier café nobody's tried, towels for everyone · CFMH: Walk the same Samsen route anyway, smiling. The sun dries you · CDSH: Dry off in an old riverside coffee shop you just found · BFMN: Laugh it off: the team's yearly Songkran dance party at RCA tonight

### Internationals

**1. วันหยุดราชการไทยที่คุณเพิ่งรู้ว่ามี มีแค่คุณคนเดียว จะใช้วันนี้ยังไง?**  
A Thai public holiday you'd never heard of, just you. How do you spend it?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🛕 The Temple Walker (CDMH) | เดินตลาดเช้าโชคชัย 4 คนเดียว อยากรู้จักทุกแผงที่ผ่าน | Walk the Chokchai 4 morning market alone, curious about every stall |
| 2 | 🍵 The Neighbourhood Keeper (CFSH) | ข้าวต้มร้านแถวเทเวศร์ที่จำเมนูคุณได้ แล้วหิ้วดอกไม้กลับบ้าน | Rice soup at the Thewet shop that knows your order, then flowers |
| 3 | 🎤 The Party Host (BFSN) | ฟู้ดคอร์ตซีคอนสแควร์ ที่นั่งประจำของคุณที่โต๊ะใหญ่ที่นั่งรวมกับคนอื่น | Seacon Square's food court, your seat at the big shared table |
| 4 | 🛵 The Street Explorer (BDMN) | แวะลองปีนผาที่เดอะ แร็กเก็ต คลับ ทั้งห้องมีแต่คนไม่รู้จัก | Drop-in climbing at The Racquet Club's walls, a room full of strangers |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**2. ออกไปเที่ยวบ่ายนี้กับเพื่อนใหม่ ไม่เกินคนละ 300 บาท ไปไหนกันดี?**  
An afternoon out with a new friend, under 300 baht each. Where do you go?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🪷 The Festival Regular (BFMH) | เดินเลือกของในตลาดบางแคที่คึกคัก ขนมชิ้นละ 20 บาทจากป้า ๆ ที่รู้จักคุณ | Browse busy Bang Khae market, 20-baht snacks from aunties who know you |
| 2 | 🏮 The Night-Market Regular (BFSH) | ร้านในตลาดโชคชัย 4 ที่เก็บโต๊ะใหญ่ไว้ให้คุณ จานละ 50 บาท | The Chokchai 4 stall that saves you the big table, 50-baht plates |
| 3 | ☕ The Café Curator (CDSN) | บิงซู 90 บาทในร้านของหวานดีไซน์เก๋แถวสนามเป้าที่เพิ่งเห็น | A 90-baht bingsu at a design-led Sanam Pao dessert shop, just spotted |
| 4 | 🚲 The Quiet Wanderer (CDMN) | เดินสำรวจทรู ดิจิทัล พาร์คขึ้นไปถึงสวนดาดฟ้า แล้วต่อกาแฟแก้วละ 60 บาท | Exploring True Digital Park up to the rooftop garden, then 60-baht coffee |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**3. มื้อเที่ยงวันอาทิตย์กับครอบครัว คุณเป็นคนเลือกร้าน ไปไหนดี?**  
Sunday lunch with family, and you get to pick. Where?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🥂 The Scene Seeker (BDSN) | ญาติ ๆ มากันครบ ที่ร้านในวัน แบงค็อกที่ลูกพี่ลูกน้องโพสต์ไม่หยุด | All the relatives at the One Bangkok restaurant a cousin keeps posting |
| 2 | 🧘 The Steady Mover (CFMN) | ตีแบดกับลูกพี่ลูกน้องทุกสัปดาห์ที่ศูนย์กีฬาทุ่งครุ ก่อนไปกินข้าว | Weekly badminton with one cousin at the Thung Khru sports centre |
| 3 | 🍜 The Food Hunter (BDSH) | พาทั้งบ้านไปกินข้าวมันไก่ประตูน้ำร้านพนักงานเสื้อชมพู ได้ไปสักที | The whole family at the pink-shirt Pratunam chicken rice. Finally |
| 4 | 🌳 The Park Regular (CFMH) | เดินรอบบึงหนองบอนเส้นที่ตายายชอบ แล้วไปกินผัดไทยโบราณ | A grandparent's favourite Nong Bon lake lap, then old-style pad thai |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**4. ได้พักเที่ยงเต็มชั่วโมง บ่ายไม่มีประชุม ไปไหนดี?**  
A full hour for lunch and no meeting after. Where does it go?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🛵 The Street Explorer (BDMN) | ชวนคนทั้งชั้นไปเดินสำรวจฟู้ดฮอลล์สามย่านมิตรทาวน์ | Rope in the whole floor to explore Samyan Mitrtown's food hall |
| 2 | 🧭 The Old-Town Adventurer (BDMH) | ใครว่างก็มา เดินสำรวจซอยเก่าหลังวัดระฆัง | Whoever's free walks the old lanes behind Wat Rakhang, exploring |
| 3 | 📚 The Cosy Creative (CFSN) | สามคนที่ร้านเบเกอรี่แถวดอนเมือง เมนูมาโดยไม่ต้องสั่ง | Three of you at a Don Mueang bakery, orders up without asking |
| 4 | 🍵 The Neighbourhood Keeper (CFSH) | ร้านข้าวหมกฮาลาลซอยเจริญกรุง 103 เจ้าของร้านจำได้ทั้งสามคน | The Charoen Krung 103 halal khao mok shop, owner knows you three |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**5. วันหยุดยาว ไม่ได้จองอะไรไว้ แถมเพื่อน ๆ ว่างกันหมด สุดท้ายไปจบที่ไหน?**  
A long weekend, nothing booked, and your friends are all free. Where does it take you?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🎤 The Party Host (BFSN) | โต๊ะบรันช์ยาวโต๊ะประจำแถวเจริญกรุง 103 เพื่อน ๆ ยังทยอยมาเรื่อย ๆ | Your long brunch table on Charoen Krung 103, friends still trickling in |
| 2 | 🛕 The Temple Walker (CDMH) | เดินเลาะชุมชนริมทางรถไฟสายแม่กลองที่ตลาดพลูกับเพื่อนสักคน ได้มาสักที | Walk Talat Phlu's old Maeklong rail lanes with one friend, finally |
| 3 | 📜 The Story Collector (CDSH) | ได้ไปพิพิธภัณฑ์ชาวบางกอกสักที นั่งเล่นในสวนบ้านเก่ากับเพื่อนสักคน | Finally, the Bangkokian Museum with one friend, lingering in its garden |
| 4 | 🏸 The Team Player (BFMN) | ฟุตซอลประจำสัปดาห์กับแก๊งในโกดังโรงงานยาสูบเก่า วันหยุดยาวเลยเตะเพิ่มอีกหลายเกม | The crew's weekly futsal in the old tobacco warehouse, extra holiday games |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**6. เพิ่งเจอคนที่อยากเป็นเพื่อนด้วย คุณจะชวนไปไหน?**  
You've just met someone you'd like to be friends with. What do you suggest?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🌳 The Park Regular (CFMH) | เดินเล่นเส้นที่คุณเดินเสมอในย่านดุสิต ไปจบที่คลองหน้าวัดเบญจฯ | The Dusit stroll you always take, ending at the Marble Temple's canal |
| 2 | 🚲 The Quiet Wanderer (CDMN) | เดินสำรวจแกลเลอรีใน MOCA ด้วยกัน แล้วไปต่อที่ไหนก็ได้ที่น่าสนใจ | Explore MOCA's galleries together, then wherever looks good |
| 3 | 🏮 The Night-Market Regular (BFSH) | ร้านประจำที่ลาดพร้าว 101 เพื่อน ๆ ลากเก้าอี้มาต่อโต๊ะ | Your stall on Lat Phrao 101, friends pulling up stools |
| 4 | 🥂 The Scene Seeker (BDSN) | ไปจ๊อดแฟร์กับเพื่อนที่รู้จักร่วมกัน สั่งเมนูที่กำลังดังสัปดาห์นี้ | Jodd Fairs food with mutual friends, ordering whatever's trending this week |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**7. นัดเจอคนใหม่ ๆ แล้วคุณได้เลือกเวลา ตอนไหนดี?**  
A meetup with new people, and you pick the time. When?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🍜 The Food Hunter (BDSH) | โต๊ะยาว 3 ทุ่มที่ร้านข้าวต้มถนนประชาสงเคราะห์ ได้มาสักที | 9pm long table at a Pracha Songkhro khao tom stall. Finally |
| 2 | 📚 The Cosy Creative (CFSN) | บรันช์สองคน 8 โมงเช้าแถวสุขุมวิท 101 พนักงานเก็บมุมประจำไว้ให้ | 8am brunch for two off Sukhumvit 101, the staff save your corner |
| 3 | 🧘 The Steady Mover (CFMN) | 6 โมงครึ่ง เดินรอบสกายวอล์กราชประสงค์กับคนแปลกหน้าอีกคน เส้นทางประจำของคุณ | 6:30am laps of the Ratchaprasong skywalk with one stranger, your route |
| 4 | 🧭 The Old-Town Adventurer (BDMH) | 3 ทุ่ม เดินทัวร์ซอยเก่าชุมชนเจริญไชยกับคนแปลกหน้าทั้งกลุ่ม | 9pm, strangers on a walking tour of Charoen Chai's old lanes |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**8. กลุ่มแชตคุยแผนวันเสาร์กันอย่างสนุกมาสามวัน ยังเลือกไม่ได้สักที คุณ…**  
The group chat has spent three happy days planning Saturday, still deciding. You…

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🧭 The Old-Town Adventurer (BDMH) | ปักหมุดให้ทุกคน เสาร์นี้เก้าโมง เดินชุมชนกุฎีจีนครั้งแรกของแก๊ง | Pin it for everyone: a first walk through Kudi Chin, 9am |
| 2 | 🚲 The Quiet Wanderer (CDMN) | ส่งสติกเกอร์เชียร์แผนของกลุ่ม แล้วเสาร์นี้ไปสำรวจแกลเลอรีคนเดียว | Send a cheering sticker, then explore a gallery alone on Saturday |
| 3 | 🏮 The Night-Market Regular (BFSH) | โพสต์ว่า "เยาวราช ร้านลุง หนึ่งทุ่ม" ทุกคนตอบตกลงทันที | Post "Yaowarat, the uncle's stall, 7pm" and everyone agrees instantly |
| 4 | 📚 The Cosy Creative (CFSN) | รอดูอยู่มุมประจำในคาเฟ่ มีเพื่อนหนึ่งคนนั่งข้าง ๆ | Wait it out in your corner of the café with one friend |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**9. คุยถูกคอกับใครสักคนที่โต๊ะ อะไรทำให้คุณอยากเจอเขาอีก?**  
You click with someone at a Table. What makes you want to meet them again?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🌳 The Park Regular (CFMH) | เดินปากคลองตลาดเงียบ ๆ อีกครั้ง เขาสังเกตเห็นของเล็ก ๆ ที่คุณรัก | One quiet Pak Khlong Talat walk again, them noticing what you love |
| 2 | 🎤 The Party Host (BFSN) | เป็นเจ้าภาพคืนบอร์ดเกมประจำสัปดาห์ด้วยกัน ช่วยกันดูแลทุกคน | Co-hosting the weekly board games night, both looking after everyone |
| 3 | 🥂 The Scene Seeker (BDSN) | นึกอยากไปก็ไป ดูดนตรีบนรูฟท็อปกับคนเยอะ ๆ อยู่จนดึก | On a whim, a rooftop gig with the crowd, staying late |
| 4 | 🛕 The Temple Walker (CDMH) | เดินเงียบ ๆ ตอนพลบค่ำเลียบคลองที่ทั้งสองคนเพิ่งเจอ | A quiet dusk walk along a canal you both just found |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**10. หิวผิดเวลา สุดท้ายไปจบที่ไหน?**  
You're hungry at the 'wrong' hour. Where do you end up?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🍵 The Neighbourhood Keeper (CFSH) | 6 โมงเช้าข้าวต้มที่ตลาดหัวตะเข้ ป้า ๆ ตักให้รอไว้แล้ว | 6 am rice soup at Hua Takhe, the aunties already ladling yours |
| 2 | 🛵 The Street Explorer (BDMN) | 5 ทุ่มเดินกลางฝูงคนที่จ๊อดแฟร์ รัชดา ตามหาร้านที่เห็นในออนไลน์ | 11 pm in the Jodd Fairs Ratchada crowd, hunting stalls spotted online |
| 3 | 🪷 The Festival Regular (BFMH) | ตีสี่เดินปากคลองตลาดที่คึกคัก แม่ค้าจำหน้าคุณได้ | 4 am, walking busy Pak Khlong Talat, sellers know your face |
| 4 | ☕ The Café Curator (CDSN) | 4 ทุ่มนั่งคนเดียวที่คาเฟ่ของหวานวิววัดอรุณ ที่มีคนโพสต์ไว้ | 10 pm alone at a Wat Arun dessert café someone posted |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**11. คืนข้ามปี คุณต้อนรับปีใหม่แบบไหน?**  
New Year's Eve. How do you see the new year in? *(seasonal slot)*

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | ☕ The Café Curator (CDSN) | คาเฟ่แจ๊สบนถนนเจริญนครที่เปิดเมื่อสัปดาห์ก่อน ไปกับเพื่อนสักคน | A jazz café on Charoen Nakhon that opened last week, one friend |
| 2 | 📜 The Story Collector (CDSH) | เคานต์ดาวน์ที่ตลาดน้อยครั้งแรกกับเพื่อนสักคน นั่งบนท่าน้ำเก่า | First Talat Noi countdown with one friend, sat on an old pier |
| 3 | 🏸 The Team Player (BFMN) | เต้นตามดีเจที่ลานเคานต์ดาวน์เซ็นทรัลเวิลด์กับแก๊ง ไปทุกปี | Dancing to the DJ at CentralWorld's countdown with the crew, every year |
| 4 | 🪷 The Festival Regular (BFMH) | เดินซอยเก่าบางลำพูตอนเที่ยงคืนกับแก๊ง ทำกันทุกปี | The gang's yearly midnight walk through Bang Lamphu's old lanes |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**12. วันหยุดยาว คนกรุงเทพฯ ครึ่งเมืองกลับต่างจังหวัด เมืองเงียบลง แผนของคุณเกิดขึ้นยังไง?**  
A long weekend, half of Bangkok has gone upcountry and the city is quiet. How do the plans come together?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🧘 The Steady Mover (CFMN) | นัดเพื่อนสักคนไว้ล่วงหน้า ตีแบดที่คอร์ตเดิมแถวศรีนครินทร์ | Planned ahead with one friend: badminton, your court on Srinakarin |
| 2 | 🍜 The Food Hunter (BDSH) | ทักกลุ่มนาทีสุดท้าย แล้วไปกินอาหารทะเลย่านท่าข้าม ร้านไหนเปิดก็ร้านนั้น | Last-minute group text, then Tha Kham seafood, whichever shop is open |
| 3 | 🚲 The Quiet Wanderer (CDMN) | ทักเพื่อนสักคน แล้วปั่นจักรยานไปตลาดป๊อปอัปแบบไม่ได้วางแผน | Text one friend, cycle to a pop-up market on a whim |
| 4 | 🏮 The Night-Market Regular (BFSH) | นัดกันไว้หลายสัปดาห์ มื้อเย็นของแก๊งที่โต๊ะเดิมริมน้ำแถววัดกัลยาณ์ | Planned weeks ago: the gang's dinner at your table by Wat Kalaya |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**13. ทำไมคืนนี้คุณถึงตอบตกลง?**  
Why did you say yes to tonight?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 📜 The Story Collector (CDSH) | อยากกลับก่อนก็ได้ ไปนั่งกินก๋วยเตี๋ยวเงียบ ๆ ที่ร้านไม่มีป้าย | Free to leave early for quiet noodles at an unmarked stall |
| 2 | 🏸 The Team Player (BFMN) | แก๊งเต้นคืนวันศุกร์ยังรอคุณมาก่อนถึงจะเริ่ม | The Friday dance crew still waits for you before starting |
| 3 | 🍵 The Neighbourhood Keeper (CFSH) | ทำขนมไปช่วยงานมื้อเย็นเล็ก ๆ ของเพื่อนบ้าน เหมือนทุกครั้ง | Making dessert for a neighbour's small dinner, like every time |
| 4 | 🛵 The Street Explorer (BDMN) | ทัวร์ปั่นจักรยานกลางคืนครั้งแรก ผ่านห้างย่านสยาม กลุ่มใหญ่ ปั่นสบาย ๆ | A first night bike tour past Siam's malls, big group, easy pace |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**14. ทริปครอบครัวหนึ่งวันแบบไม่ต้องออกนอกกรุงเทพฯ จะจัดกันยังไง?**  
A family day trip without leaving Bangkok. How does it come together?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 📚 The Cosy Creative (CFSN) | ตัดสินใจตอนกินข้าวเช้า ไปกับพี่น้องหนึ่งคน ชาไทยเย็น มุมประจำในยูเนี่ยน มอลล์ | Decided at breakfast: a sibling, Thai tea, your corner at Union Mall |
| 2 | ☕ The Café Curator (CDSN) | วางแผนไว้ก่อน ไปดูนิทรรศการที่เพิ่งเปิดอาทิตย์ก่อนที่หอศิลป์จิม ทอมป์สัน กับหลานหนึ่งคน | Planned ahead: one cousin, the Jim Thompson show that opened last week |
| 3 | 🧭 The Old-Town Adventurer (BDMH) | วางแผนตามเวลาน้ำขึ้นน้ำลง พาลูกพี่ลูกน้องไปเดินสะพานไม้ในป่าชายเลนครั้งแรก | Planned around the tides: the cousins' first walk on the mangrove boardwalk |
| 4 | 🪷 The Festival Regular (BFMH) | กินข้าวเช้าอยู่ก็ “ไปกันเลย” พาลูกพี่ลูกน้องไปเก็บผลไม้ที่สวนเดิมอีกรอบ | 'Let's go' at breakfast: cousins fruit picking at the farm, again |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**15. บ่ายวันเสาร์ว่าง ๆ ในเมืองใหม่ที่คุณมาอยู่ สุดท้ายไปโผล่ที่ไหน?**  
A free Saturday afternoon in your new home city. Where do you end up?

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🏸 The Team Player (BFMN) | เล่นฟริสบีกับชมรมที่สวนเบญจกิติ ทุกเสาร์ตั้งแต่มีนาคม | Frisbee games at Benjakitti with the club, every Saturday since March |
| 2 | 📜 The Story Collector (CDSH) | นั่งกินขนมไทยช้า ๆ ที่ตลาดนางเลิ้งกับเพื่อนสักคน ได้มาซะที | Slow Thai sweets at Nang Loeng with one friend, about time |
| 3 | 🛕 The Temple Walker (CDMH) | เดินเลาะทางริมคลองลัดมะยมกับเพื่อนสักคน ได้มาสักที | Wander the Lat Mayom canal paths with one friend. Finally |
| 4 | 🎤 The Party Host (BFSN) | ทั้งแก๊งนั่งโต๊ะประจำชั้นบนสุดของเดอะ คอมมอนส์ ทองหล่อ | The whole gang at your table on The Commons' top floor, Thonglor |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**16. พ่อแม่บินมาดูว่าตอนนี้คุณอยู่ที่ไหน แล้วให้คุณจัดแพลนทั้งหมด…**  
Your parents fly in to see where you live now and leave the whole plan to you…

| # | Type | ไทย | English |
|---|---|---|---|
| 1 | 🥂 The Scene Seeker (BDSN) | มื้อเที่ยงของญาติ ๆ ที่ร้านริมน้ำถนนเจริญนครที่ลูกพี่ลูกน้องเพิ่งเจอ | The relatives' lunch at a Charoen Nakhon spot a cousin just found |
| 2 | 🌳 The Park Regular (CFMH) | เดินตลาดมือสองปัฐวิกรณ์กับพ่อแม่ ลุงขายแผ่นเสียงเก่ายังจำได้ | Walking Pattavikorn's old second-hand lanes with your parents, the record seller remembers |
| 3 | 🧘 The Steady Mover (CFMN) | ชั้นนิทรรศการลองเล่นได้ในศูนย์วิทยาศาสตร์เพื่อการศึกษา เอกมัย ที่พ่อแม่ชอบ | The Science Centre's hands-on floors at Ekkamai, your parents' favourite |
| 4 | 🍜 The Food Hunter (BDSH) | ทั้งบ้านไปตลาดพลู สั่งเมนูที่ยังไม่มีใครเคยกิน | The whole family at Talat Phlu, ordering dishes nobody has tried |
| | | ไม่มีข้อไหนเป็นฉัน | None of these are me |

**Seasonal slot by month:** Jan → First week back after New Year. Where does the team's welcome-back lunch go?; Feb → 14 February, and you're spending it with friends. What's the plan?; Mar → Kite season, and the afternoons are windy. Where does the family go?; Apr → Songkran afternoon, and the whole city is splashing. Where are you?; May → Mango season is here. Where do you and your friends go for it?; Jun → Rainy season, and an evening food walk with people you just met. Which part of town?; Jul → Rainy season, and an evening food walk with people you just met. Which part of town?; Aug → Rainy season, and an evening food walk with people you just met. Which part of town?; Sep → Rainy season, and an evening food walk with people you just met. Which part of town?; Oct → Vegetarian Festival week. Where do you eat jay food with a few people from the app?; Nov → Loy Krathong night with a few people from the app. Where does your Table go?; Dec → New Year's Eve. How do you see the new year in?

**Follow-ups** (asked only when a letter is close, 2 at most):

- **F1. วันฟาร์มแบบไม่ต้องออกนอกกรุงเทพฯ จะพาครอบครัวไปไหน?** / A farm day without leaving Bangkok. Where do you take the family?  
  BFMN: Bikes, farm lanes and a café, the whole family, every year · CDMH: With your grandparent, exploring Khlong Sam Wa's rice fields on foot · BFSN: Your family's long table at a vegetarian farm café, the owner waves · CDSH: Fish curry with your grandparent, a rice-field shop after a wrong turn
- **F2. อยากหากลุ่มที่นัดเจอกันประจำในกรุงเทพฯ ได้เพื่อนทั้งคนไทยและต่างชาติ เลือกกลุ่มไหน?** / You want a regular group in Bangkok with friends from here and from abroad. Which one?  
  CFSH: Weekly Thai sweets and chat with a few neighbours, Wongsakorn Market · CDMN: A small frisbee game in Chatuchak Park, strangers joining each week · BFSH: Sunday noodle gang in Sena Nikhom, the owner saves you a table · BDMN: A big run club exploring a different Bang Rak soi each week
- **F3. เรื่องเล็ก ๆ ที่คุณภูมิใจที่สุดเดือนนี้คือ…** / Your proudest small moment this month was…  
  CDSN: Spotted a quiet reading café, then stayed four calm hours · BDSN: Everyone asking for your pick after you spotted that gallery café · CFMH: Walking Pak Khlong Talat flowers home with one old neighbour, weekly · BFMH: The aunties' tai chi group at Lumphini finally nails the fan routine
- **F4. สัปดาห์นี้หนักมาก อะไรช่วยให้หายเหนื่อย?** / You've had a rough week. What fixes it?  
  BDMH: Slow paddle with friends past Lat Krabang farms none of you know · CFSN: Your corner at a Fashion Island café, finally finishing that online course · BDSH: Uni gang reunited, finally braving that Bang Rak roast duck rice queue · CFMN: The same solo laps round Rajamangala Stadium, answering nobody

## 5. Style questions

These fill a style card on the member's profile and never change the type. "How you date" is romance data: it sits with the 💘 *Open to something more* (เปิดใจมากกว่าเพื่อน) setting and is cleared when that is switched off.

### 💘 Open to something more: how you date

Asked in the quiz: `ds-place-saturday`, `ds-pace-met`, `ds-ease-safe`, `ds-ask-best`. Dimensions: place, pace, ease, ask.

**💘 แมตช์กันวันพฤหัส บ่ายวันเสาร์อยากนัดเจอที่ไหน?** / You matched on Thursday. Where would you like to meet on Saturday afternoon? *(place, id `ds-place-saturday`)*

| Value | ไทย | English |
|---|---|---|
| ☕ cafe | คาเฟ่สว่าง ๆ ในอารีย์ โต๊ะริมหน้าต่างบานใหญ่ | A bright café in Ari with a big window table |
| 🌳 walk | เดินรอบสกายวอล์กสวนป่าเบญจกิติ | A loop of Benjakitti Forest Park's skywalk |
| 🍜 food | มื้อเที่ยงที่ตลาด อ.ต.ก. ชิมนิดชิมหน่อย | Lunch at Or Tor Kor Market, trying a bit of everything |
| 🖼️ culture | ดูนิทรรศการที่ BACC แล้วคุยกันต่อ | Whatever's showing at BACC, then a chat about it |

**⏳ ว่างแค่ชั่วโมงเดียวก่อนกินข้าวกับที่บ้าน นัดเจอกันครั้งแรกสั้น ๆ…** / Just one hour free before dinner with family. A quick first meet: *(place, id `ds-place-hour`)*

| Value | ไทย | English |
|---|---|---|
| 🧋 cafe | ชาไทยที่คาเฟ่ใกล้ BTS กลับตรงเวลาได้สบาย | Thai tea at a café near the BTS, easy to leave on time |
| 🦢 walk | เดินรอบบึงสวนลุมพินีหนึ่งรอบ | A lap of the lake at Lumphini Park |
| 🥭 food | ข้าวเหนียวมะม่วงร้านดัง กินกันตรงนั้นเลย | Mango sticky rice from a busy stall, eaten on the spot |
| 📚 culture | เดินดูชั้นหนังสือในห้องสมุด TCDC | A browse through the TCDC library shelves |

**🌧️ ฝนตกทั้งบ่ายในวันเดตแรก ไปไหนดี?** / Rain all afternoon on the day of your first date. Where to? *(place, id `ds-place-rain`)*

| Value | ไทย | English |
|---|---|---|
| ☕ cafe | คาเฟ่อบอุ่นที่มีบอร์ดเกมและเมนูยาว ๆ | A cosy café with board games and a long menu |
| 🌂 walk | เดินเล่นบนสกายวอล์กหลังคาคลุมจากสยามไปชิดลม | A stroll along the covered skywalk from Siam to Chit Lom |
| 🥢 food | ติ่มซำในศูนย์อาหารคนเยอะที่สามย่านมิตรทาวน์ | Dim sum at a busy Samyan Mitrtown food hall |
| 🏛️ culture | พิพิธภัณฑสถานแห่งชาติ พระนคร เงียบ ๆ ไม่เปียกฝน | The Bangkok National Museum, quiet and dry |

**📍 เขาให้คุณเป็นคนเลือกที่ คุณเลือก…** / They ask you to choose the spot. You pick: *(place, id `ds-place-new`)*

| Value | ไทย | English |
|---|---|---|
| 🥐 cafe | คาเฟ่บรันช์ร้านโปรด จะได้สบายใจ | Your favourite brunch café, so you can relax |
| 🚲 walk | ปั่นจักรยานรอบสวนรถไฟ ช้า ๆ สบาย ๆ | Bikes around Suan Rot Fai, at an easy pace |
| 🍢 food | เดินกินในตลาดวังหลัง | A snacking walk through Wang Lang Market |
| 🎨 culture | แกลเลอรีที่ Warehouse 30 ถนนเจริญกรุง | The galleries at Warehouse 30 on Charoenkrung |

**🌤️ เดตแรกเช้าวันอาทิตย์ แบบไหนฟังดีที่สุด?** / A Sunday morning first date. What sounds best? *(place, id `ds-place-morning`)*

| Value | ไทย | English |
|---|---|---|
| ☕ cafe | จิบกาแฟช้า ๆ ที่คาเฟ่มีสวน | Slow coffee at a café with a garden |
| 🌅 walk | เดินเช้าริมแม่น้ำที่ท่ามหาราช | An early walk on the riverside boardwalk at Tha Maharaj |
| 🍲 food | โจ๊กกับปาท่องโก๋ร้านเช้าเจ้าเก่า | Jok and patongko at an old breakfast shop |
| 🏠 culture | บ้านจิม ทอมป์สัน แล้วต่อกาแฟในสวน | Jim Thompson House, then a coffee in its garden |

**✨ คุยถูกคอกับใครสักคนที่โต๊ะ ต่อจากนี้แบบไหนดี?** / You clicked with someone at a Table. What feels right next? *(pace, id `ds-pace-met`)*

| Value | ไทย | English |
|---|---|---|
| 👥 group_first | เจอกันอีกที่โต๊ะครั้งหน้า และครั้งถัดไป | See them at the next Table and the one after |
| 🚶 steady | แชตกันสักอาทิตย์ แล้วค่อยนัดกาแฟ | Chat for a week, then plan a coffee |
| ☕ soon | ชวนไปกาแฟสุดสัปดาห์นี้เลย | Ask them for a coffee this weekend |

**💬 แชตกันไปได้ดี อยากเจอตัวจริงเมื่อไร?** / The chat is going well. When do you want to meet? *(pace, id `ds-pace-chat`)*

| Value | ไทย | English |
|---|---|---|
| 🍽️ group_first | เจอกันที่โต๊ะก่อน มีคนอื่นอยู่ด้วย | At a Table together first, with other people around |
| 🗓️ steady | อีกสองสามอาทิตย์ พอรู้สึกสบายใจแล้ว | In a couple of weeks, once it feels easy |
| ⚡ soon | อาทิตย์นี้เลย ตอนที่ยังคุยกันสนุก | This week, while the chat is fun |

**🔁 กาแฟครั้งแรกดีมาก ครั้งที่สองเร็วแค่ไหนดี?** / A nice first coffee. How soon is the second? *(pace, id `ds-pace-second`)*

| Value | ไทย | English |
|---|---|---|
| 👥 group_first | ชวนมาโต๊ะประจำของคุณก่อน | Bring them to your Regular Table first |
| 🚶 steady | อีกสักอาทิตย์สองอาทิตย์ ไม่ต้องรีบ | In a week or two, no rush |
| ☕ soon | ภายในอาทิตย์นี้ถ้าว่างตรงกัน | Later this week if you both can |

**🌱 กลับมาเดตอีกครั้งหลังพักไปนาน คุณอยาก…** / Dating again after a long break. You'd like to: *(pace, id `ds-pace-new`)*

| Value | ไทย | English |
|---|---|---|
| 🧺 group_first | เจอคนที่โต๊ะ แล้วดูว่าคุยถูกคอกับใคร | Meet people at Tables and see who you click with |
| 🐢 steady | ค่อย ๆ ไปทีละก้าวเล็ก ๆ | Take it one small step at a time |
| 🚀 soon | ตอบตกลงไปกาแฟกับใครสักคนภายในเดือนนี้ | Say yes to a coffee with someone this month |

**💼 เดือนนี้งานยุ่ง แล้วคนที่คุณชอบชวนเจอ…** / A busy month at work, and someone you like asks to meet: *(pace, id `ds-pace-busy`)*

| Value | ไทย | English |
|---|---|---|
| 🍜 group_first | ไปโต๊ะเดียวกันวันศุกร์ สบาย ๆ ไม่กดดัน | Join the same Table on Friday, low pressure |
| 📆 steady | นัดเดือนหน้า ตอนที่มีเวลาให้จริง ๆ | Pick a date next month when you can give it time |
| ⏰ soon | มื้อเที่ยงสั้น ๆ อาทิตย์นี้ใกล้ที่ทำงาน | A short lunch this week near work |

**🫶 ตื่นเต้นก่อนเดตแรก อะไรช่วยได้มากที่สุด?** / First-date nerves. What helps most? *(ease, id `ds-ease-nerves`)*

| Value | ไทย | English |
|---|---|---|
| 🗓️ plan | รู้แพลนและรู้ว่าจะเลิกกี่โมง | Knowing the plan and when it ends |
| ☀️ public | เจอกันตอนกลางวันในที่ที่คึกคัก | Meeting in daylight somewhere lively |
| 🎨 doing | มีอะไรให้ทำด้วยมือไปด้วย | Having something to do with your hands |
| 📍 friends | แชร์แพลนให้เพื่อนรู้ | Sharing your plans with a friend |

**🤫 บทสนทนาเงียบไปแป๊บหนึ่ง คุณสบายใจถ้า…** / A quiet moment in the conversation. You feel fine when: *(ease, id `ds-ease-quiet`)*

| Value | ไทย | English |
|---|---|---|
| 📋 plan | รู้ว่าแพลนต่อไปคืออะไร | You know what's next on the plan |
| 🏙️ public | มีถนนคึกคักให้นั่งมอง | There's a busy street to watch |
| 🧩 doing | ทั้งสองคนกำลังต่อจิ๊กซอว์หรือทำงานฝีมืออยู่ | You're both busy with a puzzle or a craft |
| 📱 friends | บอกเพื่อนไว้แล้วว่าจะทักไปหลังเดต | You've told a friend you'll text after |

**🛡️ เจอคนจากแอปครั้งแรก สิ่งที่ต้องมี…** / Meeting someone from the app for the first time. The must-have: *(ease, id `ds-ease-safe`)*

| Value | ไทย | English |
|---|---|---|
| ⏱️ plan | เวลาเริ่มและเวลาเลิกที่ตกลงกันไว้ | A set start and end time |
| 🌞 public | ที่สาธารณะในตอนกลางวัน | A public place in the daytime |
| 🏸 doing | มีกิจกรรมทำ ไม่ใช่นั่งจ้องหน้ากันอย่างเดียว | An activity, so it's not just staring across a table |
| 🔗 friends | แชร์แพลนให้คนที่ไว้ใจดู | Your live plan shared with someone you trust |

**🌈 เดตแรกที่ดีที่สุดรู้สึกสบายเพราะ…** / Your best first date ever felt easy because: *(ease, id `ds-ease-best`)*

| Value | ไทย | English |
|---|---|---|
| ✅ plan | ทุกอย่างวางแผนไว้แล้ว เลยได้สนุกเต็มที่ | Everything was planned, so you could just enjoy it |
| 🎪 public | มีผู้คนรอบตัวและมีอะไรให้ดูเยอะ | There were people around and lots to see |
| 🍳 doing | ได้ทำอาหารหรือทำอะไรสักอย่างด้วยกัน | You cooked or made something together |
| 🙌 friends | เพื่อน ๆ เคยเจอเขามาก่อนแล้ว | Your friends had met them before |

**⌛ เขามาสาย 15 นาที อะไรทำให้คุณยังใจเย็น?** / They're running 15 minutes late. What keeps you relaxed? *(ease, id `ds-ease-late`)*

| Value | ไทย | English |
|---|---|---|
| 📩 plan | ข้อความบอกเวลาใหม่ | A message with their new time |
| 👀 public | รออยู่ในที่ที่คนเยอะและสว่าง | Waiting somewhere busy and bright |
| 📖 doing | มีอะไรทำระหว่างรอ | Something to do while you wait |
| 💬 friends | มีเพื่อนให้แชตคุยระหว่างนี้ | A friend to chat with in the meantime |

**💌 มีคนอยากชวนคุณไปเดต แบบไหนดีที่สุด?** / Someone wants to ask you out. The best way: *(ask, id `ds-ask-best`)*

| Value | ไทย | English |
|---|---|---|
| 💬 direct | พูดมาตรง ๆ ทางแชตเลย | Just say it plainly in a message |
| 📌 plan | เสนอที่และเวลามาเลย | Suggest a real place and a time |
| 🐢 slow | แชตกันสักพักก่อน แล้วค่อยชวน | Chat for a while first, then ask |
| 🍽️ table | ชวนไปโต๊ะที่ทั้งสองคนน่าจะชอบ | Invite you to a Table you'd both enjoy |

**📱 ข้อความแบบไหนทำให้คุณยิ้ม?** / Which message would make you smile? *(ask, id `ds-ask-message`)*

| Value | ไทย | English |
|---|---|---|
| 😊 direct | "ชอบคุยกับคุณนะ อยากเจอกันไหม?" | "I like talking to you. Want to meet?" |
| 🗺️ plan | "เสาร์นี้บ่ายสอง กาแฟที่อารีย์ไหม?" | "Coffee at Ari on Saturday at 2?" |
| 🌙 slow | "ไม่รีบนะ เล่าเรื่องอาทิตย์นี้ให้ฟังหน่อย" | "No rush. Tell me more about your week first." |
| 🎲 table | "วันศุกร์มีโต๊ะบอร์ดเกม ไปด้วยกันไหม?" | "There's a board game Table on Friday. Come?" |

**🙋 ถ้าคุณเป็นคนชวน คุณน่าจะ…** / You're the one asking. You'd most likely: *(ask, id `ds-ask-you`)*

| Value | ไทย | English |
|---|---|---|
| 💬 direct | ส่งข้อความสั้น ๆ ตรง ๆ | Send a short, honest message |
| 📌 plan | ส่งแพลน บอกที่และเวลา | Send a plan with a place and a time |
| 🐢 slow | รอจนแชตกันมาสักพัก | Wait until you've chatted for a while |
| 🍽️ table | ชวนมาโต๊ะครั้งหน้าของคุณ | Invite them to your next Table |

**🤔 ชอบใครสักคน แต่ไม่แน่ใจว่าเขาคิดเหมือนกันไหม คุณอยากให้เขา…** / You like someone but you're not sure they feel the same. You'd want them to: *(ask, id `ds-ask-unsure`)*

| Value | ไทย | English |
|---|---|---|
| 🗣️ direct | บอกกันตรง ๆ ไม่ว่าจะทางไหน | Tell you clearly either way |
| 📅 plan | เสนอแพลนมา จะได้ตอบตกลงหรือปฏิเสธได้ง่าย | Suggest a plan, so you can say yes or no easily |
| 🌱 slow | แชตกันต่อไปจนรู้สึกใช่ | Keep chatting until it feels right |
| 👥 table | เจอกันอีกที่โต๊ะ แล้วดูว่าเป็นยังไง | Meet again at a Table and see how it goes |

**🙂 คุณปฏิเสธได้ง่ายที่สุดเมื่อเขาชวนแบบ…** / Saying no is easiest for you when they ask: *(ask, id `ds-ask-no`)*

| Value | ไทย | English |
|---|---|---|
| 💬 direct | ข้อความตรง ๆ ที่ตอบกลับได้ตรง ๆ | In a plain message you can answer plainly |
| 📌 plan | แพลนเดียวชัด ๆ ให้ตอบตกลงหรือไม่ | With one clear plan to say yes or no to |
| 🐢 slow | หลังจากรู้จักกันสักพักแล้ว | After a while, once you know each other |
| 🍽️ table | เป็นคำชวนไปโต๊ะกลุ่ม ไม่กดดัน | As an invite to a group Table, no pressure |

### 🍽️ Table Host: how you host

Asked in the quiz: `hs-welcome-first`, `hs-include-quiet`. Dimensions: welcome, include, plan.

**🍽️ โต๊ะประจำของคุณมา 6 คน มีคนใหม่ 2 คน คุณเริ่มยังไง?** / Six people at your Regular Table, two of them new. How do you start? *(welcome, id `hs-welcome-first`)*

| Value | ไทย | English |
|---|---|---|
| 🎲 game | เกมจำชื่อ 2 นาที จะได้ไม่มีใครลืมชื่อใคร | A two-minute name game so nobody forgets a name |
| 🥟 food | สั่งอาหารมาแบ่งกันก่อน ยังไม่ต้องคุยก็ได้ | Order plates to share before anyone has to talk |
| 🧺 task | ให้ทุกคนมีงานเล็ก ๆ เช่น เลือกเมนูคนละจาน | Give everyone a small job, like picking a dish |
| 👋 hello | ทักทุกคนที่หน้าร้านพร้อมเรียกชื่อ | Greet each person at the door by name |

**🚪 คนใหม่มาสาย 20 นาที ท่าทางไม่แน่ใจ คุณ…** / Someone new arrives 20 minutes late, looking unsure. You: *(welcome, id `hs-welcome-late`)*

| Value | ไทย | English |
|---|---|---|
| 🎲 game | ชวนเข้ามาเล่นเกมที่โต๊ะกำลังเล่นอยู่ | Pull them into the game the table is playing |
| 🍢 food | เลื่อนจานที่อร่อยที่สุดไปให้ | Slide the best plate their way |
| 📸 task | ขอให้ช่วยถ่ายรูปกลุ่ม | Ask them to take the group photo |
| 🙂 hello | ลุกไปทัก แล้วแนะนำทุกคนให้รู้จัก | Stand up, say hello and introduce everyone |

**🧊 สิบนาทีแรกยังเกร็ง ๆ คุณจะทำยังไง?** / The first ten minutes feel stiff. Your move: *(welcome, id `hs-welcome-icebreak`)*

| Value | ไทย | English |
|---|---|---|
| 🃏 game | เกมไพ่ง่าย ๆ ที่เรียนรู้ได้ในหนึ่งนาที | A quick card game everyone can learn in a minute |
| 🧋 food | สั่งชาไทยให้ทั้งโต๊ะ | A round of Thai tea for the table |
| 🗺️ task | แจกเควสต์เล็ก ๆ ให้ทำเป็นคู่ | Hand out a mini quest to do in pairs |
| 💬 hello | ถามทีละคน คนละคำถามง่าย ๆ | Go round and ask each person one easy question |

**🌱 ขาประจำรู้จักกันหมดแล้ว มีคนใหม่มาร่วม คุณจะดูให้…** / Your regulars all know each other. A newcomer joins. You make sure: *(welcome, id `hs-welcome-regulars`)*

| Value | ไทย | English |
|---|---|---|
| 🎲 game | กิจกรรมแรกเป็นเกมที่ไม่มีมุกวงใน | The first activity is a game with no inside jokes |
| 🍲 food | เขาได้เลือกเมนูแรก | They choose the first dish to order |
| 🧭 task | เขาได้นำส่วนเล็ก ๆ ของแพลน | They lead one small part of the plan |
| 🤝 hello | ให้นั่งข้างขาประจำที่เป็นกันเองที่สุด | You sit them next to your friendliest regular |

**🤫 มีคนหนึ่งแทบไม่ได้พูดเลยทั้งคืน คุณ…** / One person hasn't said much all evening. You: *(include, id `hs-include-quiet`)*

| Value | ไทย | English |
|---|---|---|
| ❓ ask | ถามเรื่องง่าย ๆ เกี่ยวกับอาทิตย์นี้ของเขา | Ask them an easy question about their week |
| 🤝 pair | จับคู่ให้คุยกับคนที่ชอบอะไรเหมือนกัน | Pair them with someone who shares an interest |
| 🎯 job | ให้ช่วยนับแต้มในเกม | Ask them to keep score in the game |
| 🪑 beside | ย้ายไปนั่งข้าง ๆ สักพัก | Move your seat next to them for a while |

**📣 สองคนพูดอยู่ฝ่ายเดียว จะเปิดวงยังไงดี?** / Two people are doing all the talking. To open it up: *(include, id `hs-include-loud`)*

| Value | ไทย | English |
|---|---|---|
| 🙋 ask | เปลี่ยนเรื่องที่คุยเป็นคำถามให้ทั้งโต๊ะ | Turn the topic into a question for the whole table |
| 🔀 pair | สลับที่นั่งให้ได้คุยคู่ใหม่ | Swap seats so new pairs can talk |
| 🎤 job | ให้คนที่เงียบกว่าได้เลือกหัวข้อต่อไป | Give the quieter ones a turn to pick the next topic |
| 🪑 beside | ไปนั่งฝั่งโต๊ะที่เงียบกว่า | Sit with the quieter end of the table |

**🗣️ มีคนในโต๊ะถนัดอีกภาษามากกว่า คุณ…** / Someone at your Table is more at home in another language. You: *(include, id `hs-include-language`)*

| Value | ไทย | English |
|---|---|---|
| ❓ ask | ถามเรื่องที่ตอบได้ด้วยคำไม่กี่คำ | Ask them something they can answer in a few words |
| 🤝 pair | จับคู่กับคนที่พูดได้ทั้งสองภาษา | Pair them with someone who speaks both |
| 📸 job | ให้เป็นช่างภาพประจำโต๊ะ | Make them the Table's photographer |
| 🪑 beside | นั่งข้าง ๆ แล้วแปลมุกตลกให้ฟัง | Sit beside them and translate the funny bits |

**🗓️ วางแผนเดือนหน้าให้โต๊ะประจำ คุณ…** / Planning next month for your Regular Table. You: *(plan, id `hs-plan-month`)*

| Value | ไทย | English |
|---|---|---|
| 📋 detail | จองที่และเวลาไว้ทุกนัดล่วงหน้าหลายอาทิตย์ | Book every place and time weeks ahead |
| 🌊 loose | กำหนดวันไว้ แล้วค่อยเลือกที่ใกล้ ๆ วัน | Set the dates and decide places nearer the day |
| 🗳️ vote | ตั้งโพลให้คนในโต๊ะเลือก | Post a poll and let the Table choose |
| 🔁 ritual | วันเดิม ที่เดิม | Keep the same day and the same spot |

**🌧️ ฝนตกในวันที่โต๊ะนัดกันกลางแจ้ง คุณ…** / Rain on the day of your outdoor Table. You: *(plan, id `hs-plan-rain`)*

| Value | ไทย | English |
|---|---|---|
| ☂️ detail | เปลี่ยนไปที่ในร่มที่เตรียมไว้แล้ว | Switch to the indoor backup you planned already |
| 🌊 loose | หาที่หลบฝนใกล้ ๆ ตอนนั้นเลย | Find somewhere dry nearby on the spot |
| 🗳️ vote | ถามในแชตโต๊ะว่าอยากไปไหนแทน | Ask the Table chat what they'd like instead |
| 🔁 ritual | ย้ายไปคาเฟ่ที่ไปประจำเวลาฝนตก | Move to the café you always fall back on |

**✨ คนในโต๊ะอยากลองอะไรใหม่ ๆ คุณ…** / Your Table wants to try something new. You: *(plan, id `hs-plan-new`)*

| Value | ไทย | English |
|---|---|---|
| 📋 detail | หาข้อมูล จองให้ แล้วแชร์แพลนทั้งหมด | Research it, book it and share the full plan |
| 🧭 loose | เลือกย่านหนึ่ง แล้วเดินสำรวจด้วยกัน | Pick a neighbourhood and wander together |
| 🗳️ vote | ให้ทุกคนเสนอคนละไอเดีย แล้วโหวต | Let each person suggest one idea, then vote |
| 🔁 ritual | เพิ่มอย่างใหม่หนึ่งอย่างในนัดประจำ | Add one new thing to your usual night |

## 6. The full scenario bank

198 scenarios. Each has an answer for every one of the 16 types; a question shows four of them (two opposite pairs). Grouped by kind of moment. Labels: context (who it's with), set (only some members), audience (written for some groups), months (seasonal), twin (the same question in other words).

### Everyday Bangkok (90)

#### 🌤️ A free Saturday afternoon. Where do you end up?

บ่ายวันเสาร์ว่าง ๆ สุดท้ายคุณไปโผล่ที่ไหน?  
`saturday` · context: friends · twin: `longweekend`

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกแก๊งปั่นจักรยานเลาะซอยสตรีทอาร์ตเจริญกรุง ตามล่าป๊อปอัปเดือนนี้ | Bike Charoenkrung's mural lanes with the gang, hunting this month's pop-ups |
| BDMH | แก๊งเดินกุฎีจีนกันครั้งแรก ตามกลิ่นร้านขนมฝรั่งเจ้าเก่า | The gang's first walk through Kudi Chin, sniffing out old bakeries |
| BDSN | ยกแก๊งไปนั่งเต็มคาเฟ่ถนนเจริญนคร ร้านเพิ่งเปิดเมื่อเดือนที่แล้ว | The crew fills a Charoen Nakhon café that opened last month |
| BDSH | ยกแก๊งไปกินไล่ถนนทรงวาด เมนูจีนอ่านไม่ออกสักคน | Eat down Song Wat with the gang. Nobody can read the menus |
| BFMN | เล่นฟริสบีกับชมรมที่สวนเบญจกิติ ทุกเสาร์ตั้งแต่มีนาคม | Frisbee games at Benjakitti with the club, every Saturday since March |
| BFMH | ปั่นรอบเกาะรัตนโกสินทร์กับแก๊งเก่า จากเสาชิงช้าไปสนามหลวง | Bike Rattanakosin with the old crew, Giant Swing to Sanam Luang |
| BFSN | ทั้งแก๊งนั่งโต๊ะประจำชั้นบนสุดของเดอะ คอมมอนส์ ทองหล่อ | The whole gang at your table on The Commons' top floor, Thonglor |
| BFSH | ก๋วยเตี๋ยวเรือแถวอนุสาวรีย์ชัยฯ ทั้งแก๊งนั่งร้านประจำ ซ้อนชามสูงเป็นตั้ง | Boat noodles by Victory Monument, the gang at your stall stacking bowls |
| CDMN | เดินซอกซอยอารีย์กับเพื่อนสักคน ไปหาร้านดีไซน์ที่มีคนบอกต่อมา | Walk Ari's sois with one friend to a design shop someone mentioned |
| CDMH | เดินเลาะทางริมคลองลัดมะยมกับเพื่อนสักคน ได้มาสักที | Wander the Lat Mayom canal paths with one friend. Finally |
| CDSN | หนังอินดี้ที่เฮาส์ สามย่านกับเพื่อนสักคน เลือกเรื่องหน้าเคาน์เตอร์แบบไม่คิดเยอะ | Indie film at House Samyan with one friend, picked on a whim |
| CDSH | นั่งกินขนมไทยช้า ๆ ที่ตลาดนางเลิ้งกับเพื่อนสักคน ได้มาซะที | Slow Thai sweets at Nang Loeng with one friend, about time |
| CFMN | ปั่นจักรยานในสวนรถไฟกับเพื่อนสักคน จังหวะชิล ๆ เหมือนเดิมตั้งแต่สมัยเรียน | Cycling Rot Fai Park with one friend, same easy pace since uni |
| CFMH | ทุกเสาร์ เดินรอบสวนหลวง ร.9 กับพ่อแม่ | Every Saturday, a lap of Suan Luang Rama IX with your parents |
| CFSN | มุมประจำในห้องสมุด TCDC มีเพื่อนสักคนนั่งอ่านอยู่ฝั่งตรงข้าม | Your corner of the TCDC library, one friend reading across the table |
| CFSH | ข้าวแกงในตลาดวังหลังกับคุณตาคุณยาย นั่งเก้าอี้สองตัวเดิม | Wang Lang Market curry with your grandparent, the same two stools |

#### 📱 Friday, 7 pm, your phone buzzes. Which invite gets a yes?

วันศุกร์ 1 ทุ่ม มือถือสั่น คำชวนไหนที่คุณตอบตกลง?  
`friday` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกแก๊งไปเต้นหน้าเวทีที่ไบเทค ศิลปินที่ยังไม่มีใครเคยดูสดสักคน | A BITEC gig nobody's seen live, the whole crew dancing up front |
| BDMH | ทัวร์ปั่นจักรยานกลางคืนผ่านวัดเปิดไฟในเมืองเก่า ไปกับคนแปลกหน้าทั้งกลุ่ม | A night bike tour past the old town's lit temples, with strangers |
| BDSN | คืนเปิดงานที่เดอะ แจม แฟคทอรี่ นั่งคุยกับคนรู้จักครึ่งค่อนเมือง | Opening night at The Jam Factory, chatting with half your contacts |
| BDSH | ทั้งแก๊งตระเวนหาร้านเก่าแถวแฟลตดินแดง | The gang hunting the old stalls round the Din Daeng flats |
| BFMN | แก๊งศุกร์ทักมา ไปเต้นที่ RCA จนดึกอีกรอบ | The Friday crew texts: dancing at the RCA clubs till late, again |
| BFMH | แก๊งเก่าชวนไปเดินงานวัดบางเขน ปาลูกโป่งกันมือไม่ว่าง | Walking Bang Khen's temple fair with the old gang, darts in hand |
| BFSN | รูฟท็อปย่านสาทรกับเพื่อนกลุ่มเดิม ดนตรีสด ม็อกเทลเย็น ๆ | Your Sathon rooftop with the same crowd, live band, mocktails |
| BFSH | โต๊ะใหญ่ของแก๊งริมคลองอ่อนนุช ลุงเจ้าของร้านปิ้งหมูรอไว้แล้ว | Big gang table by the On Nut canal, the uncle already grilling |
| CDMN | เพื่อนสักคนชวนเดินสวนคลองช่องนนทรีตอนค่ำ ได้มาเดินสักที | One friend, an after-dark walk through Chong Nonsi Canal Park. Finally |
| CDMH | เดินตรอกหลังตลาดน้อยตอนค่ำกับเพื่อนสักคน ไม่เปิดแผนที่เลย | Walking Talat Noi's back lanes after dark with one friend, no map |
| CDSN | แจ๊สสดที่บราวน์ชูการ์ สองที่นั่ง อยากไปมานานแล้ว | Live jazz at Brown Sugar for two. You've been meaning to go |
| CDSH | มื้อค่ำโต๊ะริมน้ำหันหน้าหาวัดอรุณกับเพื่อนสักคน ได้ชิมอาหารสูตรเก่าครั้งแรก | Dinner facing Wat Arun with one friend, an old recipe, first taste |
| CFMN | วิ่งเย็นประจำสัปดาห์รอบอุทยาน 100 ปี จุฬาฯ กับเพื่อนสนิท ก้าวไปพร้อมกัน | Your weekly evening jog round Chula Centenary Park, one friend in step |
| CFMH | เดินรอบบึงสวนเสรีไทยกับพี่น้อง ฝูงเป็ดยังรออยู่ที่เดิม | Walking the Seri Thai lake with your sibling, the ducks still waiting |
| CFSN | เพื่อนสนิทหนึ่งคนกับมุมประจำในร้านกาแฟที่เกตเวย์ แอท บางซื่อ | One friend and your corner of the café at Gateway at Bangsue |
| CFSH | ข้าวมันไก่ตลาดพลูกับเพื่อนเก่า เจ้าของร้านโบกมือทักแต่ไกล | Talat Phlu khao man gai with an old friend, the owner waves |

#### ☀️ Sunday morning, no alarm. What gets you out of the house?

เช้าวันอาทิตย์ ไม่ต้องตั้งนาฬิกาปลุก อะไรทำให้คุณออกจากบ้าน?  
`sunday` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | โผล่ไปร่วมทริปปั่นกลุ่มใหญ่รอบสวนรถไฟ ครั้งแรก | A big group ride round Rot Fai Park, your first time joining |
| BDMH | เดินทัวร์ริมน้ำจากวัดบางปะกอก ไปกับคนแปลกหน้าอีกสิบกว่าคน | A riverside walking tour from Wat Bang Pakok, a dozen strangers along |
| BDSN | ป๊อปอัปบรันช์คนแน่นที่ทรู ดิจิทัล พาร์ค นั่งเบียดไหล่กับคนแปลกหน้า | Packed brunch pop-up at True Digital Park, elbow to elbow with strangers |
| BDSH | ได้มาตลาดเก่ามีนบุรีสักที คนเดินกันขวักไขว่ ชิมไล่ไปทีละร้าน | Min Buri's old market in full bustle. Finally. Snacking stall to stall |
| BFMN | รันคลับเช้าวันอาทิตย์ที่สวนหลวง ร.9 เพซเซอร์รู้จังหวะคุณดี | Run club at Suan Luang Rama IX. The pacer knows your pace |
| BFMH | รำไทเก๊กเช้าวันอาทิตย์กับคนกลุ่มใหญ่ที่สวนลุมพินี จุดของคุณใต้ต้นไม้ต้นเดิม | Tai chi in Lumphini's big crowd, your spot under the same tree |
| BFSN | บรันช์ที่อารีย์ โต๊ะของคุณต้องต่ออีกสองตัวเพราะเพื่อนทยอยมา | Ari brunch, your table pushed against two more as friends arrive |
| BFSH | จตุจักรคนแน่นวันอาทิตย์ แวะร้านไอติมกะทิเจ้าประจำเหมือนเคย | Chatuchak's Sunday crowds, then your coconut ice cream stall, as ever |
| CDMN | เดินเล่นคนเดียวในซอยแถวพระราม 3 ไปคาเฟ่ที่เพิ่งเปิด | Wander the sois off Rama III alone to a just-opened café |
| CDMH | เดินสำรวจสวนริมคลองบางบอนคนเดียว ช้า ๆ ไม่รีบ | Explore Bang Bon's canal-side gardens alone, slowly |
| CDSN | คาเฟ่ในช่างชุ่ยที่เพิ่งได้ยินชื่อ นั่งริมหน้าต่างกางสมุดสเก็ตช์ | A Chang Chui café you just heard about, sketchbook out |
| CDSH | มื้อเช้าคนเดียวที่ร้านกาแฟโบราณในตลาดบางแค ร้านไม่มีป้ายชื่อ | Breakfast alone at a Bang Khae market kopi shop with no signboard |
| CFMN | โยคะคนเดียวบนสนามหญ้าเบญจกิติ จุดประจำริมบึง | Solo yoga on the Benjakitti lawn, your spot by the lake |
| CFMH | ทุกวันอาทิตย์ เดินเงียบ ๆ ใต้ต้นจามจุรีเก่าย่านดุสิต | Every Sunday, a quiet walk under Dusit's old rain trees |
| CFSN | คาเฟ่ในแฟชั่นไอส์แลนด์ที่เก็บที่นั่งริมหน้าต่างไว้ให้คุณ นิยายเล่มใหม่ในมือ | The Fashion Island café that saves your window seat, a fresh novel |
| CFSH | มื้อเช้าปาท่องโก๋กับน้ำเต้าหู้ที่ตลาดพรานนก ร้านที่กินมาตั้งแต่สมัยเรียน | Patongko and soy milk breakfast at Talat Phran Nok, loved since school |

#### 💬 You've just met someone you'd like to see again. What do you suggest?

เพิ่งเจอคนที่อยากเจออีก คุณจะชวนไปไหน?  
`newfriend` · context: date

*As a friend meetup (members without 💘):* You've just met someone you'd like to be friends with. What do you suggest? / เพิ่งเจอคนที่อยากเป็นเพื่อนด้วย คุณจะชวนไปไหน?

| Type | ไทย | English |
|---|---|---|
| BDMN | คอนเสิร์ตที่บางกอกอารีนา ศิลปินที่ทั้งสองคนไม่รู้จัก เต้นไปกับคนเป็นพัน | A Bangkok Arena gig, a band neither of you knows, thousands dancing |
| BDMH | ปั่นจักรยานกับกลุ่มเลียบคลองย่านจอมทอง ครั้งแรกของทั้งสองคน | Group bike ride along Chom Thong's canal lanes, a first for both |
| BDSN | ไปจ๊อดแฟร์กับเพื่อนที่รู้จักร่วมกัน สั่งเมนูที่กำลังดังสัปดาห์นี้ | Jodd Fairs food with mutual friends, ordering whatever's trending this week |
| BDSH | ตลาดนัดเลียบด่วน รามอินทรา คนแน่น สั่งเมนูที่ทั้งสองคนเรียกชื่อไม่ถูก | The busy Liab Duan market, ordering dishes neither of you can name |
| BFMN | ชวนมาวิ่งกับก๊วนประจำสัปดาห์ที่ศูนย์เยาวชนไทย-ญี่ปุ่น | Bring them to the crew's weekly run at the Thai-Japanese Sports Centre |
| BFMH | ชวนไปเดินงานเกษตรแฟร์กับแก๊งให้ครบทุกแถว ไปกันทุกปี | Every row of the Kasetsart Fair with your gang, a yearly walk |
| BFSN | โต๊ะประจำที่ร้านบรันช์ในสุขุมวิท 49 เพื่อน ๆ ขยับที่ให้แล้ว | Your table at a Sukhumvit 49 brunch place, friends already making room |
| BFSH | ร้านประจำที่ลาดพร้าว 101 เพื่อน ๆ ลากเก้าอี้มาต่อโต๊ะ | Your stall on Lat Phrao 101, friends pulling up stools |
| CDMN | เดินสำรวจแกลเลอรีใน MOCA ด้วยกัน แล้วไปต่อที่ไหนก็ได้ที่น่าสนใจ | Explore MOCA's galleries together, then wherever looks good |
| CDMH | เดินสำรวจตรอกริมคลองบางหลวงด้วยกัน ไปจนถึงตลาดวัดกำแพง | Explore Khlong Bang Luang's lanes together to the Wat Kamphaeng market |
| CDSN | คาเฟ่ดีไซน์แถวสะพานควายที่ยังไม่มีรีวิว จิบกาแฟช้า ๆ กันสองคน | Saphan Khwai design café with no reviews yet, slow coffee for two |
| CDSH | มื้อเที่ยงช้า ๆ ริมคลองที่ตลาดใหม่ดอนเมือง ครั้งแรกของทั้งสองคน | Slow canal-side lunch at Talat Mai Don Mueang, a first for both |
| CFMN | ปั่นจักรยานตอนพระอาทิตย์ตกที่สวนหลวง ร.9 เส้นที่คุณปั่นทุกสัปดาห์ | Sunset on the Suan Luang Rama IX loop you ride every week |
| CFMH | เดินเล่นเส้นที่คุณเดินเสมอในย่านดุสิต ไปจบที่คลองหน้าวัดเบญจฯ | The Dusit stroll you always take, ending at the Marble Temple's canal |
| CFSN | บรันช์ที่คาเฟ่โปรดในทรู ดิจิทัล พาร์ค ร้านที่คุณบอกต่อทุกคน | Brunch at your favourite True Digital Park café, the one you recommend |
| CFSH | มื้อเที่ยงสบาย ๆ แถววัดกัลยาณมิตร ร้านที่กินมาตั้งแต่เด็ก | Lunch near Wat Kalayanamit at the shop you grew up on |

#### 🍲 Sunday lunch with family, and you get to pick. Where?

มื้อเที่ยงวันอาทิตย์กับครอบครัว คุณเป็นคนเลือกร้าน ไปไหนดี?  
`familylunch` · context: family · twin: `parentsvisit`

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกทั้งบ้านไปเดินชิมช่างชุ่ย ครั้งแรกของทุกคน | The whole family grazing Chang Chui on foot, a first for everyone |
| BDMH | พาทั้งบ้านเดินเลียบคลองบางหลวง เจอร้านไหนน่ากินก็แวะ | The whole family wandering Khlong Bang Luang, stalls picked on a hunch |
| BDSN | ญาติ ๆ มากันครบ ที่ร้านในวัน แบงค็อกที่ลูกพี่ลูกน้องโพสต์ไม่หยุด | All the relatives at the One Bangkok restaurant a cousin keeps posting |
| BDSH | พาทั้งบ้านไปกินข้าวมันไก่ประตูน้ำร้านพนักงานเสื้อชมพู ได้ไปสักที | The whole family at the pink-shirt Pratunam chicken rice. Finally |
| BFMN | ทุกวันอาทิตย์ ทั้งบ้านไปปีนผนังโบลเดอริงที่เดอะ ปาร์ค แล้วค่อยไปกินข้าว | Every Sunday the whole family climbs The PARQ's bouldering studio, then lunch |
| BFMH | เดินตลาดน้ำตลิ่งชันกันทั้งบ้าน ป้า ๆ แม่ค้าโบกมือทักกันใหญ่ | Walking Taling Chan Floating Market as a family. The aunties wave |
| BFSN | ลูกพี่ลูกน้องกับตายายนั่งเบียดกันที่โต๊ะประจำ ชั้นศูนย์อาหารเทอร์มินอล 21 | Cousins and grandparents squeezed round your table at Terminal 21's food floor |
| BFSH | สิบสองคนนั่งโต๊ะในห้องแถวแถวสำเพ็ง เป็ดย่างมาเสิร์ฟโดยไม่ต้องสั่ง | Twelve at a Sampeng shophouse table, roast duck arriving without asking |
| CDMN | เดินริมคลองลาดพร้าวกับญาติสักคน ไปคาเฟ่ที่เพิ่งเห็นในเน็ต | Walk Khlong Lat Phrao with one relative to a café just spotted |
| CDMH | เดินช้า ๆ กับตายายในตลาดเก่ามีนบุรี ตรอกที่ทั้งสองคนไม่เคยเข้า | Slow steps with a grandparent down Min Buri market lanes neither knows |
| CDSN | ร้านบรันช์แถวสนามเป้าที่เพื่อนเชียร์นักหนา ไปแค่คุณกับลูกพี่ลูกน้อง | Sanam Pao brunch a friend swears by, just you and one cousin |
| CDSH | มื้อเที่ยงแกงสูตรโบราณย่านบ้านบาตรกับญาติสักคน ทุกจานไม่เคยลองมาก่อน | Ban Bat's old-recipe curry lunch with one relative, every dish a first |
| CFMN | ตีแบดกับลูกพี่ลูกน้องทุกสัปดาห์ที่ศูนย์กีฬาทุ่งครุ ก่อนไปกินข้าว | Weekly badminton with one cousin at the Thung Khru sports centre |
| CFMH | เดินรอบบึงหนองบอนเส้นที่ตายายชอบ แล้วไปกินผัดไทยโบราณ | A grandparent's favourite Nong Bon lake lap, then old-style pad thai |
| CFSN | มุมประจำที่เดอะ แจม แฟคทอรี่ กับพี่หรือน้องสักคน นั่งคุยไปกินเค้กไป | Your corner at The Jam Factory with one sibling, talking over cake |
| CFSH | ร้านข้าวแกงตลาดบางแคที่กินมาตั้งแต่เด็ก ไปกับพ่อหรือแม่ | Bang Khae market's rice-and-curry stall you grew up on, with one parent |

#### 🎂 Your grandparent is turning 80. What do you suggest for the day?

ตายายหรือปู่ย่าของคุณจะอายุครบ 80 ปี วันนั้นคุณจะชวนทำอะไรดี?  
`grandparent-birthday` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | คลาสแต่งเค้กที่เอ็มสเฟียร์ ครั้งแรกของทั้งบ้าน ให้เจ้าของวันเกิดเป็นกรรมการ | A cake-decorating class at EmSphere, the whole family's first, birthday star judging |
| BDMH | ทั้งบ้านนั่งเรือหางยาวไปตลาดคลองลัดมะยม แล้วเดินสำรวจทีละร้าน | Everyone off a long-tail, exploring Khlong Lat Mayom market stall by stall |
| BDSN | ญาติทั้งหมดไปร้านริมน้ำถนนเจริญนคร ที่เพิ่งเห็นเมื่ออาทิตย์ก่อน | All the relatives at a Charoen Nakhon riverside restaurant spotted last week |
| BDSH | ยกญาติทั้งหมดไปกินอาหารทะเลที่บางขุนเทียน ชายฝั่งเดียวของกรุงเทพฯ ได้ไปสักที | Seafood with all the relatives on Bangkok's only coast. About time |
| BFMN | ทั้งบ้านไปโบว์ลิ่งที่เมเจอร์ รัชโยธินอีกครั้ง ให้เจ้าของวันเกิดโยนลูกแรก | The whole family bowling at Major Ratchayothin again, the grandparent first |
| BFMH | ทั้งบ้านเดินตลาดศรีย่านหาขนมวันเกิด เริ่มจากร้านโปรดของตายายก่อน | Everyone walking Si Yan market for birthday sweets, grandparent's favourite stalls first |
| BFSN | เค้ก เพลง ลูกพี่ลูกน้องมาครบ ที่โต๊ะประจำของบ้านในแฟชั่นไอส์แลนด์ | Cake, songs and all the cousins at your table in Fashion Island |
| BFSH | ยกทั้งตระกูลไปภัตตาคารย่านทรงวาด กินซาลาเปาลูกท้อเหมือนทุกวันเกิด | The whole clan's Song Wat banquet, peach buns like every birthday |
| CDMN | เดินช้า ๆ ในตลาดต้นไม้จตุจักรกับตายาย ครั้งแรกของทั้งคู่ | A slow first wander through Chatuchak's plant market with your grandparent |
| CDMH | เดินเล่นริมทุ่งนาลำปลาทิว ที่ที่ตายายอยากมาดูสักครั้ง | Walk Lam Pla Thio's rice fields, somewhere your grandparent meant to see |
| CDSN | จิบชากับตายายสองคน ที่คาเฟ่สวนย่านสายไหมที่เห็นในเน็ต | Tea for two at a Sai Mai garden café spotted online |
| CDSH | พาตายายไปพิพิธภัณฑ์เรือพระราชพิธี ครั้งแรกของทั้งสองคน แล้วฟังเรื่องแม่น้ำที่ตายายเล่า | Royal Barges Museum, a first for both, then your grandparent's river stories |
| CFMN | เดินวนในห้างเอ็มโพเรียมแอร์เย็น ๆ เส้นที่คุณสองคนเดินประจำ ฉบับวันเกิด | The air-conditioned Emporium mall loop you two always walk, birthday edition |
| CFMH | ตายายรำไทเก๊กที่สวนนวมินทร์ภิรมย์ทุกเช้า วันนี้คุณไปรำด้วย | Your grandparent's daily tai chi at Nawamin Phirom Park, you along today |
| CFSN | เดินดูภาพที่ตายายชอบใน MOCA ก่อน แล้วนั่งกินเค้กกันสองคน | Cake for two at MOCA's café, your grandparent's favourite paintings first |
| CFSH | มื้อเที่ยงที่ตลาดนางเลิ้ง ร้านที่เรียกชื่อตายายได้ | A Nang Loeng lunch where they greet your grandparent by name |

#### 🧒 A whole day out with your 7-year-old cousin, niece or nephew. What's the plan?

ได้พาหลานหรือลูกพี่ลูกน้องวัย 7 ขวบไปเที่ยวทั้งวัน จะพาไปไหนดี?  
`kids-day` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | เล่นสไลเดอร์น้ำที่สวนสยามกับแก๊งลูกพี่ลูกน้อง ทุกคนมาครั้งแรก | Water slides at Siam Amazing Park, a pack of cousins, all first-timers |
| BDMH | พาแก๊งหลาน ๆ เดินสำรวจตลาดวันหยุดริมคลองบางหลวงแถววัดกำแพง แล้วดูหุ่นละครที่บ้านศิลปิน | Cousins exploring the weekend market by Wat Kamphaeng, then Baan Silapin's puppets |
| BDSN | ละครเพลงเด็กรอบเปิดตัวที่ศูนย์วัฒนธรรมฯ ลูกพี่ลูกน้องนั่งเรียงแถวเดียวกัน | Opening week of a kids' musical, the cousins watching in a row |
| BDSH | แก๊งหลาน ๆ แบ่งกันชิมขนมไทยโบราณแถวเทเวศร์ ไม่มีใครรู้ชื่อสักอย่าง | Cousins sharing old Thai sweets at Thewet, nobody knows the names |
| BFMN | ทุกวันเสาร์ที่สวนรถไฟ หลาน ๆ ปั่นจักรยานเช่าโย้เย้เป็นแถว | Every Saturday at Rot Fai Park, cousins wobbling along on rented bikes |
| BFMH | ทุกปิดเทอมต้องมาสวนรมณีนาถ หลาน ๆ วิ่งแข่งกันเลียบกำแพงคุกเก่า | Every school holiday at Rommaninat Park, cousins racing past old prison walls |
| BFSN | ไปซาฟารีเวิลด์อีกรอบ ทั้งบ้านนั่งแถวหน้าดูโชว์ | Safari World again, the whole family watching shows from the front row |
| BFSH | ทั้งบ้านนั่งกินบนแพตลาดน้ำตลิ่งชัน ปลาเผากับขนมที่หลานชอบ | Everyone at Taling Chan floating market: grilled fish, the kid's favourite kanom |
| CDMN | ปั่นจักรยานกับหลานผ่านทุ่งลาดกระบัง ไปคาเฟ่ที่สุ่มเจอ | Cycling with the kid past Lat Krabang's fields to a random café |
| CDMH | พาหลานเดินสำรวจซอยเล็ก ๆ ในกุฎีจีน แล้วกินขนมฝรั่งกุฎีจีน | Exploring Kudi Chin's tiny lanes with the kid, Portuguese-style cake after |
| CDSN | พาหลานดูแกลเลอรีครั้งแรกที่หอศิลป์กรุงเทพฯ (BACC) แล้วนั่งจิบมิลค์เชกคุยกันเรื่องรูป | The kid's first gallery at BACC, then milkshakes and talking it over |
| CDSH | พาหลานช่างสงสัยไปพิพิธภัณฑ์กองทัพอากาศ นั่งอ่านเรื่องของเครื่องบินทีละลำ | The Air Force Museum with a curious kid, reading each plane's story |
| CFMN | ว่ายน้ำกับหลานที่สระสนามกีฬาแห่งชาติทุกเสาร์ กิจกรรมโปรด | Saturday swim with the kid at the National Stadium pool, a favourite |
| CFMH | เดินริมน้ำวัดอรุณกับหลาน ยังนับเรือทุกลำเหมือนเดิม | Walking the Wat Arun riverside with the kid, still counting every boat |
| CFSN | นมชมพูกับหนังสือของหลาน ที่มุมประจำในร้านหนังสือย่านประดิพัทธ์ | The kid's pink milk and books, your corner at a Pradiphat bookshop |
| CFSH | วุ้นมะพร้าวให้หลาน จากร้านในตลาดบางแคที่คุณชอบตอนเจ็ดขวบ | Coconut jelly for the kid from the stall you loved at seven |

#### 🧑‍🤝‍🧑 A free weekend with your siblings or cousins. What do you do together?

เสาร์อาทิตย์ว่าง ๆ กับพี่น้องหรือลูกพี่ลูกน้อง ทำอะไรด้วยกันดี?  
`siblings` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | พี่น้องกับลูกพี่ลูกน้องยกแก๊งไปเต้นคลับย่าน RCA ที่เพื่อนเชียร์ จนดึก | Siblings, cousins, an RCA club a friend swears by, dancing till late |
| BDMH | พี่น้องทั้งแก๊งปั่นจักรยานลัดเลาะซอยเกาะรัตนโกสินทร์ เจอร้านเก่าร้านไหนก็แวะ | All of you cycling Rattanakosin's back lanes, stopping at whichever old shop |
| BDSN | ทั้งแก๊งขึ้นมหานคร สกายวอล์กเป็นครั้งแรก แล้วต่อมื้อเย็นยาว ๆ | All of you up the MahaNakhon SkyWalk, a first, then dinner |
| BDSH | พี่น้องทุกคนตระเวนกินสตรีทฟู้ดลาดพร้าว 101 ชี้สั่งเมนูที่ไม่รู้จัก | The siblings on Lat Phrao 101's street food, pointing at unknown dishes |
| BFMN | เตะฟุตซอลวันเสาร์แถวราชมังคลาฯ พี่น้องกับลูกพี่ลูกน้องเจอคู่แข่งหน้าเดิม | Saturday futsal by Rajamangala, siblings and cousins versus the same rivals |
| BFMH | ทริปปั่นประจำปีของพี่น้อง ผ่านสวนริมคลองทวีวัฒนา ทุกคนเรียงแถวยาว | All of you on the yearly ride past Thawi Watthana's canal farms |
| BFSN | ทุกคนนั่งโต๊ะประจำหน้าเวทีแซกโซโฟน ร้องตามทุกเพลง | Everyone at your table by Saxophone's stage, singing every word |
| BFSH | พี่น้องทั้งแก๊งไปร้านปิ้งย่างห้องแถวถนนศรีวรา ร้านที่จำคุณได้ | The whole gang at a Sriwara Road shophouse grill that knows you |
| CDMN | เช่าจักรยานกับพี่หรือน้องสักคน ปั่นหาร้านดีไซน์ในซอยลึกเอกมัย | Bikes with one sibling, hunting design shops down Ekkamai's back sois |
| CDMH | เดินเงียบ ๆ ผ่านบ้านริมคลองสะพานสูงเป็นครั้งแรก แค่คุณกับพี่หรือน้อง | First walk along Saphan Sung's canal homes, just you and one sibling |
| CDSN | ดูหนังอินดี้ที่พารากอน ซีนีเพล็กซ์กับพี่หรือน้อง เลือกเรื่องแบบสุ่ม | An indie film at Paragon Cineplex with one sibling, picked at random |
| CDSH | ได้ไปกินก๋วยเตี๋ยวเรือที่ตลาดน้ำขวัญ-เรียมสักที กับพี่หรือน้อง | Boat noodles at Khwan Riam floating market, finally, with one sibling |
| CFMN | ไถสเก็ตวนในลานเรดบูลในร่มกับพี่หรือน้องสักคน ทุกสัปดาห์ | Skate laps at the indoor Red Bull park, one sibling, every week |
| CFMH | ปั่นจักรยานผ่านทุ่งนาหนองจอก คุณสองคนปั่นกันมาตั้งแต่เด็ก | Nong Chok's rice fields by bike, you two, since childhood |
| CFSN | ชานมไข่มุกในห้างไอทีสแควร์ หลักสี่กับพี่หรือน้อง ที่มุมประจำ | Bubble tea at IT Square Lak Si mall, one sibling, your corner |
| CFSH | ข้าวมันไก่ตลาดใหม่ดอนเมือง ที่คุณสองคนกินมาตั้งแต่เด็ก | The Talat Mai Don Mueang chicken rice you two grew up on |

#### 🏡 A holiday with your chosen family: housemates or closest friends. How do you spend it?

วันหยุดนี้อยู่กับครอบครัวที่คุณเลือกเอง คนร่วมบ้านหรือเพื่อนสนิท ใช้วันหยุดยังไงดี?  
`chosen-family` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งเดินตรอกริมคลองอ่อนนุช ตามล่าร้านป๊อปอัป | The whole crew walking the On Nut canal lanes, hunting pop-up stalls |
| BDMH | ทั้งแก๊งขึ้นเจดีย์วัดธรรมมงคล ครั้งแรกของทุกคน | The whole crew climbing Wat Thammamongkhon's chedi, everyone's first look |
| BDSN | โต๊ะยาวบนรูฟท็อปย่านสาทรที่ใคร ๆ ก็พูดถึง สั่งม็อกเทลกันทั้งแก๊ง | A long table on a Sathon rooftop everyone's talking about, mocktails |
| BDSH | ร้านอาหารทะเลดังในโซเชียลแถวสุขสวัสดิ์ ส่งจานกันทั้งแก๊งทั้งคืน | Plates passed round all night at a viral Suk Sawat seafood spot |
| BFMN | ทุกวันหยุด แก๊งต้องมาเล่นฟริสบีบนสนามหญ้าสวนจตุจักร | Every holiday: the crew's frisbee game on Chatuchak Park's big lawn |
| BFMH | ธรรมเนียมวันหยุดของแก๊ง เดินตรอกเก่าถนนพระอาทิตย์ไปสวนสันติชัยปราการ | The crew's holiday tradition: walking Phra Athit's old lanes to Santichaiprakarn Park |
| BFSN | คอนเสิร์ตที่ไบเทคแบบที่แก๊งไปทุกวันหยุดยาว ร้องตามทุกเพลง | The whole crew singing along at a BITEC concert, every long weekend |
| BFSH | โต๊ะประจำที่ตลาดนัดเลียบด่วน หมูปิ้งให้ทุกคน | Your table at the Liab Duan night market, moo ping for everyone |
| CDMN | แค่คุณกับเพื่อนร่วมบ้าน ปั่นเลียบคลองประเวศ ตามหาคาเฟ่ | Just you and a housemate cycling the Prawet canal side, café hunting |
| CDMH | เดินตามคลองรอบวัดบางบอนกับเพื่อนสนิท ไม่ต้องเปิดแผนที่ | Walking Wat Bang Bon's canals with your best friend, no map |
| CDSN | นั่งคุยกับเพื่อนสนิทที่คาเฟ่ถนนเจริญนคร ที่เพิ่งเปิดอาทิตย์นี้ | Your best friend and a Charoen Nakhon café that opened this week |
| CDSH | จิตรกรรมฝาผนังวัดช่องนนทรีที่คุณสองคนอยากไปดูมานาน แล้วนั่งกินก๋วยเตี๋ยวช้า ๆ | Wat Chong Nonsi's old murals you've both meant to see, then noodles |
| CFMN | เดินริมน้ำเอเชียทีคกับเพื่อนร่วมบ้านตอนพลบค่ำ ยังเดินกันทุกวันหยุด | The Asiatique riverfront walk you and your housemate still take at dusk |
| CFMH | ปั่นเลียบคลองไปวัดหนองแขม คุณสองคนปั่นทุกวันหยุด | The canal ride to Wat Nong Khaem, you two, every holiday |
| CFSN | ดูหนังที่ลิโด้ คอนเน็คท์กับเพื่อนร่วมบ้าน แล้วกินของหวานร้านเดิมในสยามสแควร์ | Lido Connect film with your housemate, then the same Siam Square dessert |
| CFSH | มื้อเย็นอาหารเจกับเพื่อนร่วมบ้าน ร้านเดิมแถววัดหลักสี่ | Jay supper by Wat Lak Si with your housemate, as always |

#### 💬 First date with someone from the app, and you're picking the plan:

เดตแรกกับคนที่เจอในแอป คุณเป็นคนเลือกที่ไป:  
`firstdate` · context: date · twin: `seconddate`

*As a friend meetup (members without 💘):* First meetup with someone from the app, just the two of you. You pick: / นัดเจอคนจากแอปครั้งแรก แค่สองคน คุณเป็นคนเลือกที่ไป:

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินถ่ายรูปด้วยกล้องฟิล์มในซอยลึก ๆ ย่านสีลม ทั้งกลุ่มเป็นคนแปลกหน้า | A film-camera photo walk round Silom's back sois, all strangers |
| BDMH | เดินถนนทรงวาดที่คึกคักตอนห้าโมงเย็น ได้ส่องร้านเครื่องเทศเก่า ๆ สักที | Song Wat's busy lanes at five, exploring those old spice shops |
| BDSN | คืนเปิดป๊อปอัปโชว์ที่ ICS คนแน่นเต็มโถง | Opening night of a pop-up show at ICS, the whole atrium packed |
| BDSH | รถเข็นกุ้งอบวุ้นเส้นดาวคะนองที่ใคร ๆ ก็โพสต์ นั่งเบียดกันศอกชนศอก | Dao Khanong's glass-noodle prawn cart everyone keeps posting, elbow to elbow |
| BFMN | ตีพิกเคิลบอลบนรูฟท็อปซอยสุขุมวิท 16 แก๊งของคุณมาทุกสัปดาห์ | Rooftop pickleball games on Sukhumvit 16, your crew there every week |
| BFMH | เดินเล่นตลาดวังหลังที่คึกคัก ป้า ๆ โบกมือเรียกคุณ | Strolling busy Wang Lang Market, the aunties waving you over |
| BFSN | ร้องคาราโอเกะกับแก๊งเก่าแถวอนุสาวรีย์ชัย มีไมค์รอเขาอยู่แล้ว | Karaoke with the old crew by Victory Monument, a mic for them |
| BFSH | สตรีทฟู้ดแฟลตดินแดง เก้าอี้ตัวประจำของคุณข้างเตาปิ้งเสียงดัง | Din Daeng flats street food, your stool by the noisy grill |
| CDMN | เดินดูภาพวาดริมคลองโอ่งอ่าง แล้วแวะคาเฟ่ที่ไม่มีป้ายชื่อ | Walking the Khlong Ong Ang murals, then a café with no signboard |
| CDMH | เดินเล่นซอยเงียบ ๆ ในตลาดพลูริมทางรถไฟเก่า ได้มาสักที | Wandering quiet Talat Phlu lanes by the old railway. Finally |
| CDSN | ร้านหนังสือในประดิพัทธ์ที่เพื่อนเชียร์นักหนา นั่งอ่านนั่งคุยกันจนร้านปิด | A Pradiphat bookshop a friend swears by, reading and talking till close |
| CDSH | เรือนไม้สักบ้านเจ้าพระยาบดินทรเดชาที่มีคนเคยเล่าให้ฟัง แล้วนั่งคุยกันในสวน | The old Bodindecha teak houses someone mentioned, then talking in the garden |
| CFMN | ตีแบดสบาย ๆ ที่คอร์ตโปรดในศูนย์เยาวชนไทย-ญี่ปุ่น | A friendly game on your favourite court at the Thai-Japanese Sports Centre |
| CFMH | เดินรอบบึงหนองบอนตอนเย็น แล้วไปกินชาไทยที่ร้านประจำของคุณ | Evening laps round Nong Bon lake, then Thai tea at your stall |
| CFSN | ดูหนังรอบดึกที่เอ็มบาสซี ดิโพลแมท สกรีน พนักงานทักชื่อคุณ | A late film at Embassy Diplomat Screens, staff greeting you by name |
| CFSH | นั่งกินขนมไทยแถววงเวียน 22 กรกฎา ร้านตึกแถวที่คุณกินมาตั้งแต่สมัยเรียน | Sitting over Thai sweets by Wongwian 22, a shophouse loved since school |

#### 💞 The first date went well. Where does the second one go?

เดตแรกผ่านไปด้วยดี เดตที่สองไปไหนกันดี?  
`seconddate` · context: date · twin: `firstdate`

*As a friend meetup (members without 💘):* You clicked at your first meetup with someone from the app. Where to next? / เจอคนจากแอปครั้งแรกแล้วคุยกันถูกคอ นัดที่สองไปไหนกันดี?

| Type | ไทย | English |
|---|---|---|
| BDMN | ไปเต้นที่คลับย่าน RCA ที่เลือกเอาตามดวง ฟลอร์แน่นเต็ม | Dancing at an RCA club you picked on a hunch, floor packed |
| BDMH | ขอแจมทัวร์เดินชมบ้านไม้ริมคลองบางกอกใหญ่ | Tagging along on a walking tour of Khlong Bangkok Yai's canal homes |
| BDSN | ทอล์กศิลปินที่หอศิลป์จิม ทอมป์สัน คนแน่นห้อง นิทรรศการเพิ่งเปิดเมื่อสัปดาห์ก่อน | Packed artist talk at Jim Thompson Art Center, show opened last week |
| BDSH | ร้านอาหารทะเลริมทะเลบางขุนเทียน โต๊ะเต็มทุกตัว ได้มาสักที | Packed seafood tables by the sea in Bang Khun Thian. Finally |
| BFMN | ชวนไปคลาสเต้นของคุณที่เอกมัย ทุกคนโบกมือทักทาย | Bring them to your Ekkamai dance class, where everyone waves hello |
| BFMH | เดินขึ้นบันไดภูเขาทองที่คนเยอะอีกรอบ ชี้หลังคาบ้านที่คุณชอบให้ดู | Up the busy Golden Mount steps again, pointing out your favourite rooftops |
| BFSN | บรันช์วันหยุดกับแก๊งของคุณที่สุขุมวิท 49 โต๊ะประจำเก็บไว้ให้แล้ว | Weekend brunch with your crew on Sukhumvit 49, your table saved |
| BFSH | ข้าวหมกร้านในบ้านครัวที่คนแน่น ลุงนับจานให้คุณแล้ว | Khao mok at busy Ban Khrua, the uncle already counting your plates |
| CDMN | เดินเล่นสวนศิลปะแปลก ๆ ที่ช่างชุ่ย อยากรู้ว่าเลี้ยวมุมไหนจะเจออะไร | Wandering Chang Chui's odd art garden, curious what's round each corner |
| CDMH | เดินสำรวจซอยเงียบ ๆ ริมคลองลัดมะยม หลงทางกันแบบไม่รีบ | Exploring the quiet canal lanes off Khlong Lat Mayom, happily lost |
| CDSN | คาเฟ่ริมถนนเจริญนครที่เพิ่งเปิดเดือนที่แล้ว นั่งแลกเพลย์ลิสต์กันทั้งบ่าย | A Charoen Nakhon café that opened last month, swapping playlists all afternoon |
| CDSH | ได้ไปดูพิพิธภัณฑ์เรือพระราชพิธีสักที แล้วนั่งกินก๋วยเตี๋ยวช้า ๆ ริมคลอง | Finally seeing the Royal Barges, then slow noodles by the canal |
| CFMN | ปั่นจักรยานรอบมหาวิทยาลัยเกษตรศาสตร์ เส้นวันเสาร์ที่คุณปั่นมาตั้งแต่สมัยมหาลัย | Bikes round Kasetsart's campus, the Saturday loop you've ridden since uni |
| CFMH | เดินเล่นผ่านวัดเบญจมบพิตรไปแผงต้นไม้เทเวศร์ ป้า ๆ พยักหน้าทักทาย | Strolling past Wat Benchamabophit to the Thewet plant stalls, the aunties nodding |
| CFSN | นั่งอ่านหนังสือข้างกันที่มุมประจำของคุณในห้องสมุดเนียลสัน เฮส์ | Side by side with books in your corner of Neilson Hays Library |
| CFSH | ร้านตึกแถวในเยาวราชที่คุณกินมาตั้งแต่เด็ก สั่งได้โดยไม่ต้องดูเมนู | The Yaowarat shophouse you grew up on, ordering without the menu |

#### 💍 One year together. How do you two celebrate?

ครบ 1 ปีที่คบกัน คุณสองคนจะฉลองกันยังไง?  
`anniversary` · context: date

*As a friend meetup (members without 💘):* One year since you met your closest friend in Bangkok. How do you two celebrate? / ครบ 1 ปีที่ได้รู้จักเพื่อนสนิทที่สุดในกรุงเทพฯ คุณสองคนจะฉลองกันยังไง?

| Type | ไทย | English |
|---|---|---|
| BDMN | ลงเล่นบาสขาจรกับคนแปลกหน้าที่สนามในศูนย์เยาวชนหนองจอก | A pick-up game with strangers on the Nong Chok Youth Centre courts |
| BDMH | เดินสำรวจตลาดไม้เก่าหัวตะเข้ วันเสาร์คนคึกคัก | Exploring Hua Takhe's old wooden market, busy on a Saturday |
| BDSN | มื้อค่ำร้านริมน้ำย่านเจริญนครที่ใคร ๆ ก็พูดถึง คนคึกคัก | Dinner at a buzzing Charoen Nakhon riverside spot everyone's talking about |
| BDSH | ร้านอาหารทะเลเสียงดังริมถนนสุขสวัสดิ์ที่อยากลองกันมานาน | A noisy Suk Sawat seafood stall you've both been meaning to try |
| BFMN | โบว์ลิ่งที่เมเจอร์ รัชโยธินที่เสียงดังคึกคัก เลนประจำของคุณ ใครแพ้เลี้ยงของหวาน | Bowling at a noisy Major Ratchayothin, your lane, loser buys dessert |
| BFMH | กลับไปเดินถนนพระอาทิตย์เก่าแก่ที่คึกคัก ย้อนทางเดินเมื่อปีที่แล้ว | Back along busy old Phra Athit, retracing last year's walk |
| BFSN | สีลมซอย 4 ที่คึกคัก วงประจำร้านยังเล่นเพลงของคุณสองคน | Busy Silom Soi 4, the house band still playing your song |
| BFSH | โต๊ะประจำของคุณที่ร้านอาหารทะเลเสียงดังบนถนนรามอินทรา เพื่อน ๆ ทยอยมาเต็ม | Your table at a noisy Ram Inthra seafood shop, friends piling in |
| CDMN | เดินตอนค่ำไปงานเปิดแกลเลอรีเล็ก ๆ ในซอยสาทร 1 | A night walk to a small gallery opening off Sathon Soi 1 |
| CDMH | เดินช้า ๆ ในวัดราชโอรสารามเงียบ ๆ ตอนโพล้เพล้ ครั้งแรกของทั้งสองคน | A first slow wander round Wat Ratchaorasaram's quiet grounds at dusk |
| CDSN | สองที่นั่งหน้าเคาน์เตอร์เชฟเล็ก ๆ ย่านทองหล่อ ทุกคอร์สเซอร์ไพรส์ | Two seats at a tiny Thonglor chef's counter, every course a surprise |
| CDSH | นั่งจิบชาริมคลองที่บ้านศิลปิน ดูหุ่นละครเล็กด้วยกันครั้งแรก | Tea by the canal at Baan Silapin, your first puppet show together |
| CFMN | ทางวิ่งริมคลองลาดพร้าวที่คุณสองคนวิ่งด้วยกันมาตั้งแต่วันแรก | The Khlong Lat Phrao canal path you've run together since day one |
| CFMH | เดินผ่านสนามหญ้าเก่าในจุฬาฯ อีกรอบ ผ่านม้านั่งที่ทุกอย่างเริ่มต้น | Walking Chula's old campus lawns again, past the bench where it started |
| CFSN | กลับไปร้านเบเกอรี่อินดี้เล็ก ๆ ในสามเสนในที่เจอกันครั้งแรก | Back to the little indie bakery in Samsen Nai where you met |
| CFSH | มื้อค่ำที่ร้านตึกแถวในตลาดน้อย เจ้าของยกเมนูเดิมมาให้โดยไม่ต้องสั่ง | Dinner at your Talat Noi shophouse, dishes arriving without asking |

#### 🪙 A really good date for under 300 baht each. Where do you go?

เดตดี ๆ ในงบไม่เกินคนละ 300 บาท ไปไหนกันดี?  
`budget-date` · context: date

*As a friend meetup (members without 💘):* An afternoon out with a new friend, under 300 baht each. Where do you go? / ออกไปเที่ยวบ่ายนี้กับเพื่อนใหม่ ไม่เกินคนละ 300 บาท ไปไหนกันดี?

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินสำรวจป๊อปอัปฟรีช่วงวันหยุดรอบเซ็นทรัล บางนา ท่ามกลางผู้คน | Exploring the free weekend pop-ups round Central Bangna with the crowd |
| BDMH | ลงรถไฟฟ้าสายสีชมพู เดินตะลุยหาของกินชิ้นละ 50 บาทในตลาดเก่าที่คึกคัก | Off the Pink Line into the busy old market, hunting 50-baht snacks |
| BDSN | งานเปิดนิทรรศการภาพถ่ายถนนปั้นที่คนคึกคัก แล้วต่อชาไทยแก้วละ 40 บาท | A busy photo gallery opening on Pan Road, then 40-baht Thai tea |
| BDSH | จานถูก ๆ ในตลาดย่านประชาอุทิศที่คนคึกคัก สั่งอะไรก็ได้ที่น่ากิน | Cheap plates at a buzzing Pracha Uthit market, ordering whatever looks good |
| BFMN | แอโรบิกฟรีที่สวนเสรีไทย คนทั้งลานรู้จักคุณแล้ว | Free aerobics at Seri Thai Park, where the crowd already knows you |
| BFMH | เดินเลือกของในตลาดบางแคที่คึกคัก ขนมชิ้นละ 20 บาทจากป้า ๆ ที่รู้จักคุณ | Browse busy Bang Khae market, 20-baht snacks from aunties who know you |
| BFSN | แก๊งนั่งเต็มโต๊ะประจำของคุณในห้างเดอะสตรีท รัชดา จานละ 50 บาท | The crew at your table in The Street Ratchada mall, 50-baht plates |
| BFSH | ร้านในตลาดโชคชัย 4 ที่เก็บโต๊ะใหญ่ไว้ให้คุณ จานละ 50 บาท | The Chokchai 4 stall that saves you the big table, 50-baht plates |
| CDMN | เดินสำรวจทรู ดิจิทัล พาร์คขึ้นไปถึงสวนดาดฟ้า แล้วต่อกาแฟแก้วละ 60 บาท | Exploring True Digital Park up to the rooftop garden, then 60-baht coffee |
| CDMH | ปั่นจักรยานเลียบคลองและสวนย่านบางบอน เลี้ยวตามใจ ไม่เสียสักบาท | Cycling Bang Bon's canal and farm lanes on a hunch, costing nothing |
| CDSN | บิงซู 90 บาทในร้านของหวานดีไซน์เก๋แถวสนามเป้าที่เพิ่งเห็น | A 90-baht bingsu at a design-led Sanam Pao dessert shop, just spotted |
| CDSH | เข้าพิพิธภัณฑ์กองทัพอากาศฟรีเป็นครั้งแรก แล้วต่อก๋วยเตี๋ยว 40 บาท | A first look round the free Air Force Museum, then 40-baht noodles |
| CFMN | กลับไปห้องทดลองที่คุณชอบในศูนย์วิทยาศาสตร์เพื่อการศึกษา เอกมัย | Back to your favourite hands-on rooms at the Ekkamai Science Centre |
| CFMH | ไปแผงต้นไม้ในตลาดสะพานใหม่อีกรอบ เลือกต้นไม้ราคา 50 บาทด้วยกัน 1 ต้น | Saphan Mai market's plant stalls again, picking one 50-baht plant together |
| CFSN | หนังวันพุธราคาถูกที่เมเจอร์ รัชโยธิน นั่งแถวที่คุณเลือกทุกครั้ง | Cheap Wednesday film at Major Ratchayothin, the seats you always pick |
| CFSH | ก๋วยเตี๋ยว 50 บาทแถววัดหลักสี่ ยังไม่ทันสั่ง ชามก็มาแล้ว | 50-baht noodles by Wat Lak Si, bowls up before you order |

#### 🎂 You're throwing your own birthday. What's the plan?

วันเกิดปีนี้ คุณจัดเอง จะจัดแบบไหน?  
`birthday-host` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทั้งแก๊งไปเต้นที่คลับย่าน RCA ที่เพิ่งเปิดเดือนที่แล้ว | The whole crew dancing at an RCA club that opened last month |
| BDMH | ยกแก๊งปั่นจักรยานตามซอยริมคลองตลิ่งชัน เพื่อนแนะนำมา | The gang cycling Taling Chan's canal lanes, a tip from a friend |
| BDSN | จองโต๊ะยาวที่ร้านในซีคอนสแควร์ ที่เพิ่งเปิดสัปดาห์นี้ | A long table at the Seacon Square restaurant opening this week |
| BDSH | โต๊ะจีนตัวใหญ่ที่ร้านซีฟู้ดไม่มีป้ายในเยาวราช | A big round table at a Yaowarat seafood shop with no signboard |
| BFMN | ตีแบดคู่วันเกิดกับก๊วนที่ตีด้วยกันทุกสัปดาห์ แล้วตัดเค้กข้างคอร์ต | Birthday doubles with the crew you play every week, cake courtside |
| BFMH | ยกแก๊งเดินกินตลาดนางเลิ้งมื้อเที่ยงวันเกิด ทำกันมาตั้งแต่สมัยมหาลัย | The gang's birthday lunch walk through Nang Loeng Market, since uni |
| BFSN | ยึดรูฟท็อปร้านโปรดย่านสาทร ม็อกเทลพร้อม ชวนเพื่อนมาให้หมด | Take over your favourite Sathon rooftop, mocktails and every friend invited |
| BFSH | พาทั้งแก๊งไปกินมื้อเย็นที่ร้านห้องแถวในซอยรางน้ำ ร้านที่จำหน้าคุณได้ | The gang's dinner at the Soi Rang Nam shophouse that knows you |
| CDMN | ถือกล้องฟิล์มเดินถ่ายรูปย่านพระโขนงกับเพื่อนสนิท ได้ไปสักที | A film-camera photo walk with your best friend through Phra Khanong, finally |
| CDMH | เดินสำรวจซอยตึกแถวเก่าในตลาดพลูกับเพื่อนสักคน ได้มาสักที | Exploring Talat Phlu's old shophouse lanes with one friend, finally |
| CDSN | ดินเนอร์สองคนที่ร้านเล็ก ๆ ย่านลาดพร้าว ที่เห็นในเน็ตแล้วอยากไป | Dinner for two at a tiny Lat Phrao bistro you spotted online |
| CDSH | ขนมจีนสองที่ ร้านห้องแถวไม้ริมคลองแสนแสบ ลองเสี่ยงดู | Khanom jeen for two, a wooden Saen Saep shophouse, on a hunch |
| CFMN | คลาสบาร์เร่วันเกิดกับเพื่อนสองคน แล้วต่อด้วยสมูทตี้ร้านโปรด | Birthday barre class with two friends, your favourite smoothies after |
| CFMH | เดินเช้าริมคลองที่วัดหนองแขมกับพี่น้อง ทำแบบนี้ทุกวันเกิด | Morning canal walk at Wat Nong Khaem with your sibling, every birthday |
| CFSN | กินบิงซูกับเพื่อนสองคนแถวประดิพัทธ์ เจ้าของร้านเก็บโต๊ะริมหน้าต่างไว้ให้ | Bingsu with two friends in Pradiphat, the owner saves you the window |
| CFSH | มื้อเย็นกับพ่อแม่ ก๋วยเตี๋ยวเรือบางขุนนนท์ ร้านรู้ว่าจะสั่งอะไรโดยไม่ต้องบอก | Dinner with your parents, Bang Khun Non boat noodles ordered without asking |

#### ✈️ A friend is moving abroad, and the send-off is yours to organise. What's the plan?

เพื่อนกำลังจะย้ายไปต่างประเทศ คุณเป็นคนจัดงานส่ง จะจัดแบบไหน?  
`farewell` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทั้งกลุ่มไปลองคลาสเต้นที่สตูดิโอย่านเอกมัย ครั้งแรกของทุกคน | A group dance class at an Ekkamai studio, a first for everyone |
| BDMH | พาทั้งกลุ่มเดินสำรวจซอยริมคลองบางกอกน้อย ไปจบที่วังหลัง | The whole group exploring Bangkok Noi's canal lanes, ending at Wang Lang |
| BDSN | ดินเนอร์ทั้งแก๊งที่ร้านในเอ็มสเฟียร์ ร้านที่ใคร ๆ ก็โพสต์ | Dinner for the whole crew at that EmSphere spot everyone keeps posting |
| BDSH | ยกแก๊งไปเลี้ยงส่งที่ร้านห้องแถวแถวเสาชิงช้า ร้านที่ยังไม่มีใครเคยลอง | Send-off feast at a Giant Swing shophouse nobody's tried, the whole gang |
| BFMN | เล่นบาสเกมสุดท้ายกับก๊วนประจำแถวหัวหมาก | One last pick-up basketball game with your crew in Hua Mak |
| BFMH | เดินถนนทรงวาดกับแก๊งอีกสักรอบ ก่อนเขาบินไป | The gang's Song Wat Road walk one more time before they fly |
| BFSN | คาราโอเกะห้องเดิมที่สยามสแควร์ที่จองทุกที ปิดท้ายด้วยเพลงของเขา | Karaoke at the Siam Square room you always book, their song last |
| BFSH | ยกแก๊งไปร้านประจำในตลาดสะพานควาย สั่งทุกจานที่เขาชอบ | The gang at your stall in Saphan Khwai, every dish they love |
| CDMN | เดินสำรวจซอยเงียบ ๆ ย่านสาทรกับเขา ครั้งแรกของทั้งสองคน | Exploring Sathon's quiet sois on foot with them, a first for both |
| CDMH | เดินเล่นวัดราชโอรสารามกับเขา วัดที่ทั้งสองคนยังไม่เคยมา | Wandering Wat Ratchaorasaram with them, a temple neither of you knows |
| CDSN | กาแฟสองแก้วที่เดอะ แจม แฟคทอรี่ ได้มาสักที แลกเพลย์ลิสต์ไว้ให้เขาฟังบนเครื่อง | Coffee for two at The Jam Factory, finally, swapping flight playlists |
| CDSH | ใช้บ่ายกับเขาที่พิพิธภัณฑ์ชาวบางกอก ครั้งแรกของทั้งสองคน | An afternoon with them at the Bangkokian Museum, a first for both |
| CFMN | ตีปิงปองกับเขาแถวโชคชัย 4 อย่างที่ตีกันทุกสัปดาห์ เกมสุดท้ายก่อนเขาไป | Your weekly table tennis with them off Chokchai 4, one last game |
| CFMH | เดินตอนเช้ามืดกับเขาผ่านสวนเก่าบางมด เหมือนทุกวันอาทิตย์ | Sunrise walk with them through the Bang Mot orchards, every Sunday |
| CFSN | ดูหนังที่เมเจอร์ รัชโยธิน แค่สองคน นั่งแถวเดิมที่เลือกทุกที | Just you two at Major Ratchayothin, the seats you always pick |
| CFSH | ข้าวมันไก่ร้านโปรดของเขาแถวรามคำแหง ลุงโบกมือเรียกทั้งสองคนเข้าร้าน | Their favourite chicken rice near Ramkhamhaeng, the uncle waving you both in |

#### 🥳 You just got great news and want to celebrate tonight. What do you do?

เพิ่งได้ข่าวดีสุด ๆ อยากฉลองคืนนี้เลย จะทำอะไร?  
`good-news` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN | เรียกทุกคนไปเต้นที่ร้านนั้นในสีลมซอย 4 ได้ไปสักที | Round everyone up to dance at that Silom Soi 4 spot, finally |
| BDMH | พาแก๊งเดินสำรวจซอยเก่าแถวพลับพลาไชยตอนโพล้เพล้ ครึ่งแก๊งเพิ่งเคยมา | Exploring Phlapphla Chai's old lanes at dusk, half the gang's first time |
| BDSN | ทักทุกคน แล้วไปนั่งโต๊ะยาวที่เดอะสตรีท รัชดา ได้ไปสักที | Message everyone: a long table at The Street Ratchada, finally |
| BDSH | ยกแก๊งไปกินเลี้ยงที่เพิงไม่มีป้ายริมชายฝั่งเดียวของกรุงเทพฯ | The gang feasting at an unmarked seaside shack on Bangkok's only coast |
| BFMN | เตะบอลกับแก๊งเก่าใต้ไฟสนาม แล้วไปกินข้าวกันทั้งแก๊ง | Football with the old crew under the lights, then dinner for everyone |
| BFMH | พาแก๊งเดินเลียบคลองบางกอกใหญ่ ไปจบที่ไอติมกะทิร้านโปรด | The gang strolls Khlong Bangkok Yai to your favourite coconut ice cream |
| BFSN | ฟังดนตรีสดในซอยนานา ย่านเยาวราช ใครว่างมาได้หมด นักดนตรีรู้จักคุณ | Live music on Chinatown's Soi Nana, anyone welcome, the band knows you |
| BFSH | เรียกทุกคนมาตลาดนัดปัฐวิกรณ์ เจ้าของร้านเรียกชื่อคุณได้ | Call everyone to Pattavikorn Market, the stall owners know you by name |
| CDMN | เดินเล่นตอนค่ำกับเพื่อนสักคนตามซอยแยกย่านสีลม เพิ่งเคยมาครั้งแรก | A night walk with one friend through Silom's side sois, first look |
| CDMH | เดินตอนโพล้เพล้กับเพื่อนสักคนผ่านทุ่งนาลาดกระบัง อยากมานาน ได้มาสักที | Dusk walk with one friend past Lat Krabang's rice fields, about time |
| CDSN | ดินเนอร์สองคนที่เดอะ แจม แฟคทอรี่ มาครั้งแรก คุยยาวจนดึก | Dinner for two at The Jam Factory, first visit, talking till late |
| CDSH | มื้อเย็นริมน้ำกับเพื่อนสักคนแถววัดบางปะกอก ลองเสี่ยงร้านที่ไม่รู้จัก | Riverside dinner with one friend near Wat Bang Pakok, on a hunch |
| CFMN | พิลาทิสที่อารีย์กับเพื่อนสักคน ครูจำคุณได้อยู่แล้ว | Pilates in Ari with one friend, the instructor already knows you |
| CFMH | บอกข่าวดีพ่อแม่ระหว่างเดินเล่นทุกเย็นริมคลองข้างวัดเบญจมบพิตร | Telling your parents on your daily walk by the Marble Temple canal |
| CFSN | เค้กจากร้านเบเกอรี่โปรดบนสุขุมวิท 101 แบ่งกินกับเพื่อนร่วมห้อง | Cake from your favourite bakery on Sukhumvit 101, shared with your flatmate |
| CFSH | มื้อเย็นกับพ่อแม่ที่ร้านแถวมีนบุรีที่กินมาตั้งแต่เด็ก | Dinner with your parents at the Min Buri shop since childhood |

#### 🍽️ You're joining a Table: dinner with five people you haven't met. Where do you hope it is?

คุณเข้าโต๊ะมื้อเย็นกับอีก 5 คนที่ยังไม่รู้จัก อยากให้นัดที่ไหน?  
`stranger-dinner` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | มื้อเย็นที่ช่างชุ่ย แล้วพากันเดินสำรวจงานศิลป์ทั้ง 6 คน | Dinner at Chang Chui, then all six exploring the art together |
| BDMH | 6 คนแปลกหน้าเดินกินเยาวราช ไล่ไปทีละร้าน | Six strangers walking Yaowarat, eating stall to stall |
| BDSN | โต๊ะยาวแบ่งกันทุกจาน ที่ร้านเปิดล่าสุดในแฟชั่นไอส์แลนด์ | A long table sharing every plate at Fashion Island's latest opening |
| BDSH | ข้าวหมกสำหรับ 6 คน ที่ร้านบนถนนเพชรบุรีที่เพื่อนเชียร์ | Khao mok for six on Phetchaburi Road, a friend swears by it |
| BFMN | ทั้ง 6 คนเตะฟุตซอลที่สนามประจำทุกสัปดาห์แถวมหาวิทยาลัยรามคำแหง แล้วไปกินข้าวกัน | All six at your weekly futsal pitch near Ramkhamhaeng University, then dinner |
| BFMH | เดินกินไล่ร้านในงานเกษตรแฟร์ด้วยกัน ประเพณีประจำปี | Grazing the Kaset Fair stalls together, a yearly tradition |
| BFSN | 6 คนที่ร้านโปรดในสุขุมวิท 49 พนักงานจำคุณได้ | Six at your favourite Sukhumvit 49 restaurant, the staff know you |
| BFSH | เก้าอี้พลาสติก 6 ตัวที่ร้านประจำข้างแฟลตเก่า | Plastic stools for six at your stall by the old flats |
| CDMN | มื้อเย็นเงียบ ๆ ที่ร้านแถวสะพานควายที่เพิ่งเปิดสัปดาห์นี้ แล้วเดินเล่นต่อ | Quiet dinner somewhere near Saphan Khwai that opened this week, then walking |
| CDMH | มื้อเย็นสบาย ๆ ใกล้วัดอรุณ แล้วเดินสำรวจซอยหลังบ้านฝั่งบางกอกใหญ่ | A calm dinner near Wat Arun, then exploring Bangkok Yai's back lanes |
| CDSN | ร้านเล็ก ๆ บนถนนเจริญนครที่มีคนบอกต่อ เงียบพอให้ได้คุยกันจริง ๆ | A tiny Charoen Nakhon bistro someone mentioned, quiet enough to actually talk |
| CDSH | ไปร้านเก่าแก่เงียบ ๆ ย่านประชาอุทิศครั้งแรก เจ้าของเล่าเรื่องเก่าให้ฟัง | A quiet old Pracha Uthit shop, first visit, the owner telling stories |
| CFMN | เดินรอบสวนคลองช่องนนทรีเหมือนทุกวัน แล้วไปนั่งคาเฟ่เงียบ ๆ | Your daily lap of Chong Nonsi Canal Park, then a quiet café |
| CFMH | เดินเล่นตอนเย็นริมคลองประเวศเหมือนเคย แล้วไปกินก๋วยเตี๋ยว | Your evening walk by Khlong Prawet, as ever, then noodles |
| CFSN | จานเล็ก ๆ ที่คาเฟ่โปรดย่านลาดพร้าว โต๊ะมุมเงียบ ๆ | Small plates at your favourite Lat Phrao café, a quiet corner table |
| CFSH | ร้านก๋วยเตี๋ยวเงียบ ๆ แถวบางซื่อ ที่ลวกให้โดยไม่ต้องสั่ง | A quiet Bang Sue noodle shop that starts your bowl without asking |

#### 🧑‍🤝‍🧑 Your team gets a free afternoon off together. How do you spend it?

ทีมได้หยุดบ่ายพร้อมกันหนึ่งวัน คุณจะใช้บ่ายนั้นยังไง?  
`team-outing` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | เล่นสไลเดอร์ที่สวนสยาม ครึ่งทีมเพิ่งเคยมาครั้งแรก | Water slides at Siam Amazing Park, a first for half the team |
| BDMH | พาทั้งทีมเดินสำรวจสวนผลไม้เก่าย่านบางระมาด ยังไม่มีใครเคยมา | The whole team exploring Bang Ramat's old orchards on foot, nobody's been |
| BDSN | พาทีมไปงานเปิดนิทรรศการที่ Warehouse 30 แล้วนั่งกาแฟกันยาว ๆ | The team at a Warehouse 30 exhibition opening, then long coffees |
| BDSH | มื้อเที่ยงยาว ๆ ของทีมที่ร้านตึกแถวในสำเพ็ง ที่ใคร ๆ ก็พูดถึง | The team's long lunch at a Sampeng Lane shophouse everyone's talking about |
| BFMN | บ่ายประจำปีของทีมที่ซาฟารีเวิลด์ เดินกันทั่วสวน | The team's yearly Safari World afternoon, walking the whole park |
| BFMH | บ่ายประจำปีของทีมที่หนองจอก ตกปลาแล้วเดินเล่นทุ่งนา | The team's yearly Nong Chok afternoon, fishing ponds and a rice-field walk |
| BFSN | ทั้งทีมไปร้านโปรดในเค วิลเลจ มีเพลงคลอ | The whole team at your favourite K Village spot, music playing |
| BFSH | ไปกินซีฟู้ดบางขุนเทียนกันอีกรอบ โต๊ะยาวโต๊ะเดียวทั้งทีม | Bang Khun Thian seafood again, one long table for the team |
| CDMN | เดินสำรวจทางเดินกลางแจ้งในเซ็นทรัล อีสต์วิลล์กับเพื่อนร่วมทีมสักคน ครั้งแรก | Exploring Central EastVille's open-air lanes with one teammate, a first look |
| CDMH | เดินสำรวจซอยริมคลองย่านสะพานสูง กับเพื่อนร่วมทีมที่บ้านอยู่แถวนั้น | Exploring the Saphan Sung canal lanes with one teammate who lives nearby |
| CDSN | ไปดูงานศิลป์ที่บ้านศิลปินกับเพื่อนร่วมทีมสักคน ได้มาสักที แล้วนั่งริมคลอง | The Artist House galleries with one teammate, finally, sitting by the canal |
| CDSH | ไปพิพิธภัณฑ์กองทัพอากาศครั้งแรก กับเพื่อนร่วมทีมสักคน | A first look round the Air Force Museum with one teammate |
| CFMN | พายคายัคที่บึงหนองบอนตามเคย มีเพื่อนร่วมทีมสักคนพายคู่กัน | Your Nong Bon paddle as always, one teammate keeping pace |
| CFMH | เดินเล่นทุ่งนาลาดกระบังกับเพื่อนร่วมทีมสักคน ทุกครั้งที่ได้บ่ายว่าง | Walking Lat Krabang's rice fields with one teammate, like every afternoon off |
| CFSN | คาเฟ่ริมสวนจตุจักรที่จำเมนูคุณได้ ชวนเพื่อนร่วมทีมสักคนไปด้วย | The café by Chatuchak Park that knows your order, one teammate along |
| CFSH | มื้อเที่ยงสองคนที่ตลาดคลองเตย ป้าเจ้าของร้านจำเมนูคุณได้ | Lunch for two where the Khlong Toei Market aunty knows your orders |

#### 🥗 Lunch with a coworker who just started. Where do you take them?

เพื่อนร่วมงานคนใหม่เพิ่งเริ่มงาน คุณพาไปกินมื้อเที่ยงที่ไหน?  
`new-coworker` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | พาเขากับเพื่อนร่วมทีมเดินฟู้ดฮอลล์ในเอ็มโพเรียม สุ่มเลือกร้านกัน | Walk them and the team through Emporium's food hall, picking at random |
| BDMH | พาทั้งทีมเดินลุยซอยหลังตลาดประตูน้ำ ทุกคนอยากรู้ว่าจะเจออะไร | Lead the whole team through Pratunam market's back sois, everyone curious |
| BDSN | พาทั้งทีมไปร้านริมน้ำย่านคลองสานที่เพิ่งเปิดเมื่อสัปดาห์ก่อน | The team at a Khlong San riverside restaurant that opened last week |
| BDSH | ยกทีมไปร้านก๋วยเตี๋ยวแถวอุดมสุข คนขับแท็กซี่แนะนำมา | Udom Suk noodles with the team, a tip from a taxi driver |
| BFMN | พาเขาเดินรอบแฟชั่นไอส์แลนด์กับทีมเหมือนทุกวันตอนพักเที่ยง แล้วกินสลัด | The team's daily lunchtime lap of Fashion Island, then salads |
| BFMH | เดินพาเขาไปซอยก๋วยเตี๋ยวเรืออนุสาวรีย์ชัยฯ มื้อเที่ยงประจำของทีม | Walk them to the Victory Monument noodle alley, the team's ritual |
| BFSN | โต๊ะยาวของทีมที่คาเฟ่แถวสนามเป้า บาริสต้ารู้จักทุกคนอยู่แล้ว | The team's Sanam Pao café table, the barista already knows everyone |
| BFSH | พาทั้งทีมไปร้านเก่าบนถนนศรีวรา ย่านทาวน์อินทาวน์ สั่งเหมือนทุกครั้ง | The whole team at the old Sriwara Road shop, ordering like always |
| CDMN | เดินไปด้วยกันที่คาเฟ่ในเกตเวย์ แอท บางซื่อ ที่เพิ่งเห็น | A walk together to the Gateway at Bangsue café you just spotted |
| CDMH | เดินผ่านตลาดเทเวศร์ไปร้านก๋วยเตี๋ยวริมน้ำ ที่ทั้งสองคนไม่เคยไป | Walk past Thewet flower market to a riverside noodle shop neither knows |
| CDSN | มื้อเที่ยงเงียบ ๆ สองคนที่ร้านในเซ็นทรัล พระราม 9 ที่ทั้งคู่ยังไม่เคยลอง | Quiet lunch for two in Central Rama 9, somewhere new to both |
| CDSH | ร้านเงียบ ๆ อายุหลายสิบปีใกล้วัดยานนาวา ที่อยากลองมานาน | A quiet decades-old shop near Wat Yannawa you've meant to try |
| CFMN | พาเดินรอบเซ็นทรัล พระราม 3 ตามที่เดินประจำ แล้วไปร้านสลัดที่เลือกทุกที | Central Rama 3 laps, then the salad place you always pick |
| CFMH | เดินเล่นรอบวัดธรรมมงคล แล้วไปกินก๋วยเตี๋ยวร้านลุงที่รู้จักกัน | A stroll round Wat Thammamongkhon, then noodles from the uncle you know |
| CFSN | มื้อเที่ยงสองคนที่โต๊ะมุมประจำในร้านเงียบ ๆ ที่วัน แบงค็อก | Lunch for two, your corner table in a quiet One Bangkok bistro |
| CFSH | ข้าวแกงร้านแถวบางเขน ยังไม่ทันสั่ง สองจานก็มาวางแล้ว | Bang Khen curry and rice, two plates ready before you order |

#### 🌆 Friday after work, a coworker asks what's next. What do you suggest?

เย็นวันศุกร์หลังเลิกงาน เพื่อนร่วมงานถามว่าไปไหนต่อ คุณเสนออะไร?  
`after-work` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทั้งทีมไปปีนผาจำลองครั้งแรกที่ร็อกโดเมน บางนา | The whole team's first climbing session at Rock Domain, Bang Na |
| BDMH | พาทีมปั่นจักรยานตอนค่ำ สำรวจซอยเก่าตลาดน้อย | The team on bikes after dark, exploring Talat Noi's old lanes |
| BDSN | พาทีมไปร้านเปิดล่าสุดที่เอเชียทีค แล้วขึ้นชิงช้าสวรรค์ | The team at Asiatique's latest opening, then the Ferris wheel |
| BDSH | ยกทีมไปร้านห้องแถวแถวคลองจั่นที่เพื่อนเชียร์นักหนา | The team at a Khlong Chan shophouse kitchen a friend swears by |
| BFMN | ซัลซ่าคืนวันศุกร์ที่ทองหล่อกับทีม ครูรู้จักทุกคน | Friday salsa dancing in Thonglor with the team, the teacher knows you |
| BFMH | เตะตะกร้อเย็นวันศุกร์ที่สวนสันติชัยปราการกับทีม ทุกสัปดาห์ | Friday takraw at Santichaiprakarn Park with the team, every week |
| BFSN | โต๊ะวันศุกร์ของทีมที่เดอะ พรอมานาด มีเพลงคลอเหมือนเคย | The team's Friday table at The Promenade, music on, as always |
| BFSH | โต๊ะซีฟู้ดของทีมที่ตลาดกลางคืนห้วยขวาง ลุงเจ้าของร้านรออยู่แล้ว | The team's seafood table at Huai Khwang night market, the uncle waiting |
| CDMN | ปั่นจักรยานตอนพระอาทิตย์ตกรอบสวนหลวง ร.9 กับเพื่อนร่วมงานสักคน รอบแรก | Sunset ride round Suan Luang Rama IX with one teammate, first lap |
| CDMH | เดินเล่นตลาดไม้เก่ากับเพื่อนร่วมงานสักคน ไม่ดูแผนที่ | Wandering an old wooden market with one teammate, no map |
| CDSN | ดูหนังเรื่องไหนก็ได้กับเพื่อนร่วมงานสักคนที่เดอะมอลล์บางกะปิ | A random film with one teammate at The Mall Bang Kapi |
| CDSH | มื้อเย็นสองคนที่ร้านริมถนนสุขสวัสดิ์ ที่ใคร ๆ ก็โพสต์ | Dinner for two at a Suk Sawat stall everyone keeps posting |
| CFMN | เดินรอบสวนธนบุรีรมย์เย็นวันศุกร์ กับเพื่อนร่วมงานคนเดิม จังหวะเดิม | Friday evening laps of Thonburirom Park, one teammate, same pace |
| CFMH | เดินริมคลองบางบอนที่เดินทุกวัน วันนี้มีเพื่อนร่วมงานสักคนเดินด้วย | The Bang Bon canal walk you take daily, one teammate along tonight |
| CFSN | เพื่อนร่วมงานหนึ่งคน หนังสือสองเล่ม ที่นั่งประจำในคาเฟ่สวนย่านสายไหม | One teammate, two books, your seat at a Sai Mai garden café |
| CFSH | ข้าวต้มแถวตลาดบางแคกับเพื่อนร่วมงานสักคน ป้าเจ้าของร้านรู้จักคุณ | Rice soup at Bang Khae market, one teammate, the aunty knows you |

#### 🗓️ A long weekend, nothing booked, and your friends are all free. Where does it take you?

วันหยุดยาว ไม่ได้จองอะไรไว้ แถมเพื่อน ๆ ว่างกันหมด สุดท้ายไปจบที่ไหน?  
`longweekend` · context: friends · twin: `saturday`

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกแก๊งปั่นจักรยานไปช่างชุ่ย ดูป๊อปอัปที่มาใหม่สัปดาห์นี้ | The gang bikes to Chang Chui for this week's pop-ups |
| BDMH | ยกแก๊งไปเล่นว่าวกลางทุ่งนาโล่ง ๆ ชานเมือง ครั้งแรกของทุกคน | Fly kites with the gang over open rice fields, everyone's first time |
| BDSN | ยกแก๊งเดินข้ามสวนลอยฟ้าเจ้าพระยา แล้วไปกินข้าวร้านที่ยังไม่มีใครเคยลอง | Over Chao Phraya Sky Park with the crew, lunch nobody's tried |
| BDSH | ยกแก๊งไปตระเวนกินร้านอาหารฮาลาลย่านแสนแสบ ไม่มีใครเคยไปสักคน | The gang eats through Saen Saep's halal kitchens. Nobody's been |
| BFMN | ฟุตซอลประจำสัปดาห์กับแก๊งในโกดังโรงงานยาสูบเก่า วันหยุดยาวเลยเตะเพิ่มอีกหลายเกม | The crew's weekly futsal in the old tobacco warehouse, extra holiday games |
| BFMH | ปั่นไปตลาดน้ำคลองลัดมะยมกับแก๊ง ธรรมเนียมหยุดยาวของพวกคุณ | Bike to Lat Mayom floating market with the gang, a long-weekend tradition |
| BFSN | โต๊ะบรันช์ยาวโต๊ะประจำแถวเจริญกรุง 103 เพื่อน ๆ ยังทยอยมาเรื่อย ๆ | Your long brunch table on Charoen Krung 103, friends still trickling in |
| BFSH | ป้าร้านในตลาดวังหลังจำได้หมดว่าทั้งแก๊งกินอะไร | The aunty at Wang Lang Market already knows the whole gang's order |
| CDMN | ชวนเพื่อนสักคนไปเดินดูตึกใน มจธ. บางมด อยากไปมานาน ได้ไปสักที | With one friend, finally walk the KMUTT Bang Mot campus buildings |
| CDMH | เดินเลาะชุมชนริมทางรถไฟสายแม่กลองที่ตลาดพลูกับเพื่อนสักคน ได้มาสักที | Walk Talat Phlu's old Maeklong rail lanes with one friend, finally |
| CDSN | นั่งกินบรันช์ยาว ๆ กับเพื่อนสักคน ร้านแถวพระโขนงที่เพิ่งเปิดเดือนที่แล้ว | Slow brunch with one friend, a Phra Khanong spot opened last month |
| CDSH | ได้ไปพิพิธภัณฑ์ชาวบางกอกสักที นั่งเล่นในสวนบ้านเก่ากับเพื่อนสักคน | Finally, the Bangkokian Museum with one friend, lingering in its garden |
| CFMN | โยคะตอนเช้าที่สวนปทุมวนานุรักษ์ กับเพื่อนสองคนเดิม | Morning yoga at Pathum Wan Anurak Park with the same two friends |
| CFMH | ทุกวันหยุด ต้องได้เดินเลียบคลองบางกอกใหญ่กับเพื่อนเก่า | Every holiday, the Khlong Bangkok Yai canal walk with an old friend |
| CFSN | เล่นบอร์ดเกมกับเพื่อนสองคนที่โต๊ะประจำในร้านเบเกอรีแถวสนามเป้า | Two friends, board games, your table at a Sanam Pao bakery |
| CFSH | กินข้าวเที่ยงกับเพื่อนสักคนในห้องแถวเก่าแถวโบ๊เบ๊ เจ้าของร้านจำเมนูของคุณได้ | Lunch with one friend in an old Bobae shophouse, your order remembered |

#### 💬 The group chat wants a plan for this weekend, and everyone is waiting on your idea:

กรุ๊ปแชตถามหาแพลนเสาร์อาทิตย์นี้ ทุกคนรอไอเดียจากคุณ:  
`group-chat` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนทุกคนเดินเซ็นทรัล พระราม 3 ตามล่าป๊อปอัปสุดสัปดาห์นี้ | Walk Central Rama 3 with everyone, hunting this weekend's pop-ups |
| BDMH | ได้ยกแก๊งไปเดินสะพานไม้ในป่าชายเลนบางขุนเทียนริมทะเลสักที | Finally, everyone walking the Bang Khun Thian mangrove boardwalk by the sea |
| BDSN | จองโต๊ะยาวที่รูฟท็อปย่านสาทรที่ใคร ๆ ก็พูดถึง | A long table at that Sathon rooftop everyone's talking about |
| BDSH | พาทั้งแชตไปแพร่งภูธร ลองของกินในห้องแถวเก่าที่ยังไม่มีใครเคยกิน | Everyone to Phraeng Phuthon's old shophouses for dishes nobody's tried |
| BFMN | แอโรบิกที่สวนจตุจักรทุกเสาร์ 6 โมงเย็น ใครในแชตอยากมาก็มาได้เลย | Chatuchak Park aerobics every Saturday at six, anyone in the chat welcome |
| BFMH | ทุกคนปั่นจักรยานเส้นเดิมผ่านทุ่งนาแถวซาฟารีเวิลด์ แวะร้านก๋วยเตี๋ยวร้านเดิม | Everyone on the paddy bike loop past Safari World, same noodle stop |
| BFSN | ห้องคาราโอเกะห้องใหญ่ที่ยูเนี่ยน มอลล์ ห้องโปรดของทั้งแชต | The big karaoke room at Union Mall, the whole chat's favourite |
| BFSH | ยกทั้งแชตไปจ๊อดแฟร์ ร้านประจำกันโต๊ะยาวไว้ให้แล้ว | The whole chat at Jodd Fairs, your stall saving the long table |
| CDMN | เสนอเดินกันสองคนในย่านบางโพ ตามหาคาเฟ่ลับ ๆ | Pitch a walk for two through Bang Pho, hunting a hidden café |
| CDMH | คุณกับเพื่อนอีกคน ไปเดินสำรวจตรอกเก่าหลังตลาดใหม่ดอนเมือง | With one friend, exploring the old lanes behind Talat Mai Don Mueang |
| CDSN | ไปกันแค่สองคน ป๊อปอัปขนมหวานบนถนนศรีวราที่มีคนบอกต่อมา | Just two of you at a Sriwara Road dessert pop-up someone mentioned |
| CDSH | ชวนเพื่อนสองคนไปพิพิธภัณฑ์เรือพระราชพิธี ครั้งแรกของทั้งสามคน | Offer two friends the Royal Barges museum, a first for all three |
| CFMN | คลาสโยคะแถวไอทีสแควร์ หลักสี่ ที่ครูจำชื่อคุณกับเพื่อนอีกสองคนได้ | The yoga class by IT Square that knows you three by name |
| CFMH | เดินรอบสวนนวมินทร์ภิรมย์กับเพื่อนเก่าสองคนที่มาทุกครั้ง | The Nawamin Phirom Park loop with two old friends who always come |
| CFSN | มุมประจำในคาเฟ่ย่านเจริญกรุง นั่งสเก็ตช์ภาพกันสองสามคน | Your corner of a Charoenkrung café, a couple of you sketching |
| CFSH | โจ๊กแถวศรีนครินทร์ กับเพื่อนคนเดียวที่ตื่นเช้าเสมอ | Jok on Srinakarin with the one friend always up early |

#### 🌤️ A random weekday off, just you. How do you spend it?

จู่ ๆ ได้หยุดวันธรรมดา มีแค่คุณคนเดียว จะใช้วันนี้ยังไง?  
`weekday-off` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | แวะลองปีนผาที่เดอะ แร็กเก็ต คลับ ทั้งห้องมีแต่คนไม่รู้จัก | Drop-in climbing at The Racquet Club's walls, a room full of strangers |
| BDMH | เดินสำรวจตลาดไม้เก่าชานเมืองฝั่งตะวันออก ทักทายแม่ค้าทุกร้าน | Explore an old wooden market out east, chatting with every vendor |
| BDSN | ไปงานเปิดนิทรรศการที่ TCDC คุยกับนักออกแบบและคนแปลกหน้า | Opening night of a TCDC show, chatting with designers and strangers |
| BDSH | ไปซอยก๋วยเตี๋ยวเรืออนุสาวรีย์ชัยครั้งแรก นั่งคุยกับคนแปลกหน้า | A first visit to Victory Monument's boat noodle alley, chatting with strangers |
| BFMN | เช้าวันธรรมดาไปพายเรือกับชมรมที่บึงหนองบอน กลับมาอีกครั้ง | Weekday morning with the Nong Bon paddle club, back again |
| BFMH | ปั่นกับก๊วนจักรยานผ่านสวนกล้วยไม้ทวีวัฒนา ยังเป็นเส้นโปรดเสมอ | The bike club's orchid farm ride in Thawi Watthana, still your favourite |
| BFSN | ฟู้ดคอร์ตซีคอนสแควร์ ที่นั่งประจำของคุณที่โต๊ะใหญ่ที่นั่งรวมกับคนอื่น | Seacon Square's food court, your seat at the big shared table |
| BFSH | ที่นั่งประจำข้างเวทีมวยลุมพินี รามอินทรา คืนมวยไทย นั่งคุยกับคอมวยรุ่นเก่า | Your seat ringside at Lumpinee's packed Muay Thai night, old fans chatting |
| CDMN | นั่งรถไฟฟ้าสายสีชมพูคนเดียว สุ่มลงสักสถานีแล้วเดินสำรวจ | Ride the Pink Line alone, hop off somewhere random and walk |
| CDMH | เดินตลาดเช้าโชคชัย 4 คนเดียว อยากรู้จักทุกแผงที่ผ่าน | Walk the Chokchai 4 morning market alone, curious about every stall |
| CDSN | ร้านเบเกอรีย่านสายไหมที่ใคร ๆ ก็โพสต์ หยิบหนังสือมานั่งยาว ๆ | That Sai Mai bakery everyone keeps posting, a book, a long sit |
| CDSH | ร้านริมน้ำราษฎร์บูรณะที่เพิ่งเจอ นั่งดูเรือผ่านไปเป็นชั่วโมง | A Rat Burana riverside stall you just found, watching boats for hours |
| CFMN | วิ่งรอบสวนลุมพินีวันธรรมดา ทักตัวเงินตัวทองตัวเดิม | Weekday laps of Lumphini, saying hi to the same monitor lizard |
| CFMH | รำไทเก๊กตอนเช้าในซอยแถวอ่อนนุช ยังมีเพื่อนบ้านข้าง ๆ รำด้วยเหมือนเดิม | Morning tai chi in your On Nut soi, still with the neighbour |
| CFSN | ดูหนังรอบบ่ายวันธรรมดาที่เซ็นทรัล บางนา ที่นั่งประจำริมทางเดิน | A weekday matinee at Central Bangna's cinema, your seat on the aisle |
| CFSH | ข้าวต้มร้านแถวเทเวศร์ที่จำเมนูคุณได้ แล้วหิ้วดอกไม้กลับบ้าน | Rice soup at the Thewet shop that knows your order, then flowers |

#### ⏰ A meetup with new people, and you pick the time. When?

นัดเจอคนใหม่ ๆ แล้วคุณได้เลือกเวลา ตอนไหนดี?  
`meetup-slot` · context: meetup · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌅 | ปั่นเป็นกลุ่ม 7 โมงเช้าเลียบคลองลาดกระบัง ไปคาเฟ่ป๊อปอัป | A 7am group ride along Lat Krabang canals to a pop-up café |
| BDMH 🌙 | 3 ทุ่ม เดินทัวร์ซอยเก่าชุมชนเจริญไชยกับคนแปลกหน้าทั้งกลุ่ม | 9pm, strangers on a walking tour of Charoen Chai's old lanes |
| BDSN 🌙 | 4 ทุ่ม โต๊ะ 12 คนที่ฟู้ดฮอลล์ล่าสุดในทองหล่อ | 10pm, a table for twelve at Thonglor's newest food hall |
| BDSH 🌙 | โต๊ะยาว 3 ทุ่มที่ร้านข้าวต้มถนนประชาสงเคราะห์ ได้มาสักที | 9pm long table at a Pracha Songkhro khao tom stall. Finally |
| BFMN 🌙 | ฟุตซอล 3 ทุ่มประจำสัปดาห์แถวถนนมิตรไมตรี ยินดีต้อนรับคนมาใหม่ | The weekly 9pm futsal kickabout off Mit Maitri Road, newcomers welcome |
| BFMH 🌅 | กลุ่มเดินประจำสัปดาห์ 6 โมงเช้าผ่านวัดเบญจมบพิตร โบกมือชวนคนแปลกหน้าเข้ากลุ่ม | The weekly 6am walking group past Wat Benchamabophit waves strangers in |
| BFSN 🌅 | บรันช์ 10 คนตอน 8 โมงเช้าที่เดอะ คอมมอนส์ บาริสต้ารู้ว่าคุณสั่งอะไร | 8am brunch for ten at The Commons. The barista knows your order |
| BFSH 🌙 | มวยไทยรอบดึกกับคนดูแน่นเวทีมวยลุมพินี รามอินทรา ลุงจองที่นั่งไว้ให้ | Late Muay Thai with the Lumpinee Stadium crowd. The uncle saves seats |
| CDMN 🌅 | 7 โมงเช้า เดินกันสองคนเลียบคลองแถวตลิ่งชัน ไปคาเฟ่ที่เพิ่งเจอ | 7am, two of you walking Taling Chan's canals to a just-found café |
| CDMH 🌙 | 3 ทุ่ม คุณกับคนแปลกหน้าอีกคนเดินสำรวจซอยเก่าย่านบางลำพู | 9pm, you and one stranger exploring Bang Lamphu's old lanes |
| CDSN 🌙 | งานเปิดนิทรรศการรอบดึกที่แกลเลอรีย่านคลองสาน คุณกับคนแปลกหน้าอีกหนึ่งคน | Late at a Khlong San gallery's exhibition opening, you and one stranger |
| CDSH 🌅 | มื้อเช้าสองคน 7 โมงที่แผงริมถนนสุวินทวงศ์ มีคนบอกต่อมา | 7am breakfast for two at a Suwinthawong roadside stall. Someone mentioned it |
| CFMN 🌅 | 6 โมงครึ่ง เดินรอบสกายวอล์กราชประสงค์กับคนแปลกหน้าอีกคน เส้นทางประจำของคุณ | 6:30am laps of the Ratchaprasong skywalk with one stranger, your route |
| CFMH 🌅 | 6 โมงเช้า พาคนแปลกหน้าเดินเล่นแถวบางค้อ ย่านที่คุณโตมา | 6am stroll with one stranger through Bang Kho, where you grew up |
| CFSN 🌅 | บรันช์สองคน 8 โมงเช้าแถวสุขุมวิท 101 พนักงานเก็บมุมประจำไว้ให้ | 8am brunch for two off Sukhumvit 101, the staff save your corner |
| CFSH 🌙 | ก๋วยเตี๋ยว 3 ทุ่มที่บางแค ร้านเจ้าประจำ พาคนแปลกหน้าสองคนไปด้วย | 9pm noodles in Bang Khae. Your stall, two strangers in tow |

#### 👨‍👩‍👧 Out with family, one relative or the whole lot. What time?

ออกไปเที่ยวกับครอบครัว จะญาติคนเดียวหรือยกทั้งบ้านก็ได้ ไปตอนไหน?  
`family-outing-time` · context: family · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌅 | 9 โมงเช้าที่ซาฟารีเวิลด์ ลูกพี่ลูกน้องวิ่งแข่งกันไปให้อาหารยีราฟ มาครั้งแรก | 9am at Safari World, cousins racing to feed the giraffes. First time |
| BDMH 🌙 | 3 ทุ่ม พาทั้งบ้านเดินสำรวจซอยคึกคักรอบวัดมังกร | 9pm, the whole family exploring the busy lanes round Wat Mangkon |
| BDSN 🌅 | มื้อเช้า 8 โมงของทั้งบ้านในสถานีกลางกรุงเทพอภิวัฒน์ ได้เห็นข้างในครั้งแรก | The whole clan's 8am breakfast inside Krung Thep Aphiwat station. First look |
| BDSH 🌙 | 3 ทุ่ม ทั้งบ้านเดินกินแผงลอยแถวเดอะมอลล์บางกะปิ ได้มาสักที | 9pm, the whole family grazing stalls by The Mall Bang Kapi. Finally |
| BFMN 🌅 | แบดมินตันครอบครัว 7 โมงเช้าที่คอร์ตแถวบางกะปิ เจอครอบครัวหน้าเดิมทุกเดือน | 7am family badminton at a Bang Kapi court, same families every month |
| BFMH 🌙 | งานเกษตรแฟร์ทุกปี ทั้งบ้านเดินดูร้านจนถึง 4 ทุ่ม | Kaset Fair every year, the whole family walking the stalls till 10pm |
| BFSN 🌅 | บรันช์ 8 โมงเช้าที่เอกมัย ลูกพี่ลูกน้องนั่งเต็มโต๊ะประจำ พนักงานจำคุณได้ | 8am Ekkamai brunch, cousins round your table, the staff know you |
| BFSH 🌙 | ข้าวต้ม 3 ทุ่มแถววัดหลักสี่ ญาติ ๆ นั่งเต็มโต๊ะประจำ | 9pm khao tom by Wat Lak Si, relatives packing your table |
| CDMN 🌅 | ปั่นกับพี่หรือน้อง 7 โมงเช้าเลียบคลองแถวหนองแขม ตามหาร้านป๊อปอัป | 7am ride with your sibling by Nong Khaem's canals, hunting a pop-up |
| CDMH 🌙 | 3 ทุ่ม พาตายายเดินสำรวจซอยเก่าแถวสะพานพระราม 8 ฝั่งธนฯ | 9pm with a grandparent, exploring the old lanes by Rama VIII Bridge |
| CDSN 🌅 | ติ่มซำมื้อเช้า 7 โมงกับพ่อแม่แถวซอยเซนต์หลุยส์ ร้านที่เพิ่งเจอ | 7am dim sum breakfast with your parents off Saint Louis, just found |
| CDSH 🌙 | มื้อดึก 3 ทุ่มริมน้ำบางคอแหลมกับตายาย ได้มาสักที | A 9pm riverside supper in Bang Kho Laem with a grandparent. Finally |
| CFMN 🌅 | ทุกวันอาทิตย์ 6 โมงเช้า ตีแบดกับพี่หรือน้องที่คอร์ตประจำแถวศรีนครินทร์ | 6am badminton with a sibling at your Srinakarin court, every Sunday |
| CFMH 🌙 | 3 ทุ่ม เดินเล่นตามแผงอาหารรามคำแหง 2 กับพ่อแม่ ทำแบบนี้มาตั้งแต่เด็ก | 9pm stroll along Ramkhamhaeng 2's food stalls with your parents, since childhood |
| CFSN 🌅 | ขนมปังปิ้งกับชา 8 โมงเช้ากับพ่อแม่แถวสามเสนใน มุมประจำของคุณ | 8am toast and tea with your parents in Samsen Nai, your corner |
| CFSH 🌙 | ก๋วยเตี๋ยวริมคลอง 3 ทุ่มที่สะพานสูงกับพ่อหรือแม่ เจ้าของร้านโบกมือทัก | 9pm canal-side noodles in Saphan Sung with a parent. The owner waves |

#### 🙌 You want to meet new people through the app this week. How do you end up at a meetup?

สัปดาห์นี้อยากเจอเพื่อนใหม่ผ่านแอป สุดท้ายจะไปกิจกรรมแบบไหน?  
`meetup-signup` · context: meetup · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🗓️ | ลงชื่อตั้งแต่วันจันทร์ เสาร์นี้เดินถ่ายรูปกับคนแปลกหน้ารอบสถานีกลางกรุงเทพอภิวัฒน์ | Sign up Monday: Saturday photo walk with strangers round Krung Thep Aphiwat |
| BDMH 🎲 | กดเข้าร่วมทริปเดินกลุ่มวันนี้เลย เมืองตลาดเก่าริมคลองแสนแสบ ไปครั้งแรก | Same-day group walk: an old Saen Saep market town, first look |
| BDSN 🎲 | คว้าที่นั่งนาทีสุดท้าย ซัปเปอร์คลับกับคนแปลกหน้าแถวประดิพัทธ์ | Grab a last-minute seat at a strangers' supper club off Pradiphat |
| BDSH 🗓️ | จองล่วงหน้า 1 อาทิตย์ ทัวร์ชิมกับคนแปลกหน้า 6 คน ร้านเก่า 8 ร้านรอบตลาดน้อย | Booked a week out: six strangers, eight old stalls round Talat Noi |
| BFMN 🎲 | โผล่ไปรันคลับที่สวนลุมพินีแบบไม่บอกล่วงหน้า คนคุมเพซรู้จักคุณดี | Show up unannounced at the Lumphini run club. The pacers know you |
| BFMH 🗓️ | ลงชื่อแต่เนิ่น ๆ ทริปปั่นกลุ่มรายเดือนเลียบคลองบางกอกใหญ่ | Sign up early: the monthly group ride along Khlong Bangkok Yai |
| BFSN 🗓️ | ตอบรับแต่เนิ่น ๆ บอร์ดเกมที่เดอะ แจม แฟคทอรี่ แก๊งเดิมกับหน้าใหม่ | RSVP early: Jam Factory board games, the old crew plus newcomers |
| BFSH 🎲 | แวะโต๊ะประจำแถวแผงอาหารสะพานใหม่ แล้วชวนคนในแอปที่อยู่แถวนั้นมานั่งด้วย | Drop into your table by the Saphan Mai stalls, invite whoever's nearby |
| CDMN 🗓️ | ลงชื่อไว้แต่เนิ่น ๆ ไปเล่นนิทรรศการลงมือทำที่ศูนย์วิทยาศาสตร์เพื่อการศึกษา กับคนแปลกหน้า 3 คน | Sign up early: three strangers, the Science Centre's hands-on floors |
| CDMH 🎲 | ทริปปั่นสามคนวันนี้เลย ไปดูสวนกล้วยไม้ทวีวัฒนาเป็นครั้งแรก | A same-day ride for three, first look at Thawi Watthana's orchid nurseries |
| CDSN 🎲 | เห็นมีตอัปบอร์ดเกม 2 ที่นั่งใกล้ BTS บางจาก ไปเลยตอนนี้ | Spotted: a two-seat board game meetup by BTS Bang Chak. Go now |
| CDSH 🗓️ | จองล่วงหน้า 2 อาทิตย์ จิบชากัน 4 คนที่พิพิธภัณฑ์ชาวบางกอก ได้ไปสักที | Booked two weeks ahead: tea for four at the Bangkokian Museum. Finally |
| CFMN 🎲 | ตอบรับนัดวิ่งตัวต่อตัวที่สวนหลวง ร.9 ทันที ยังไงก็วิ่งที่นี่ทุกอาทิตย์อยู่แล้ว | Say yes to a one-on-one jog at Suan Luang, there weekly anyway |
| CFMH 🗓️ | ลงชื่อล่วงหน้า 1 อาทิตย์ รำไทเก๊กสองคน ที่ประจำของคุณในสวนสันติชัยปราการ | A week ahead: tai chi for two, your spot at Santichaiprakarn |
| CFSN 🗓️ | จองที่นั่งของคุณไว้หลายอาทิตย์ บุ๊กคลับกลุ่มเล็กแถวประดิพัทธ์ | Weeks ahead, reserve your seat at the small Pradiphat book club |
| CFSH 🎲 | นัดกินข้าวสองคนแบบวันนี้เลย ที่ร้านประจำของคุณแถวแฟลตดินแดง | Same-day lunch for two at your stall by the Din Daeng flats |

#### 💞 A second date is happening this week. How does it come together?

สัปดาห์นี้มีเดตครั้งที่สอง จะนัดกันแบบไหน?  
`date-plan` · context: date · kind: plan

*As a friend meetup (members without 💘):* You're meeting your buddy for the second time this week. How does it come together? / สัปดาห์นี้นัดเจอบัดดี้เป็นครั้งที่สอง จะนัดกันแบบไหน?

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | นัดเจอที่ RCA แล้วเข้าคลับไหนก็ได้ที่เสียงดังสุด ไปเต้นกัน | Meet at RCA, then dance at whichever club is loudest |
| BDMH 🗓️ | วางแผนไว้ล่วงหน้า พายเรือคลองลัดมะยมครั้งแรก แล้วต่อตลาดน้ำที่คนแน่น | Planned ahead: a first paddle on Lat Mayom, then the busy market |
| BDSN 🎲 | ทักไปว่า “คืนนี้ว่างไหม” แล้วไปร้านคนแน่นในเอ็มโพเรียมที่ใคร ๆ ก็โพสต์ | Text 'free tonight?', then the packed Emporium restaurant everyone keeps posting |
| BDSH 🗓️ | จองโต๊ะร้านเก่าคนแน่นบนถนนรางน้ำ ร้านที่เพื่อนเชียร์นักหนา | Book the packed old Rang Nam Road shop a friend swears by |
| BFMN 🗓️ | จองเลนโบว์ลิ่งคืนวันศุกร์ที่เมเจอร์ รัชโยธิน แก๊งเก่าครบ บวกอีกหนึ่งคน | Book Friday bowling at Major Ratchayothin: the old crew, plus one |
| BFMH 🎲 | ทักไปเช้าวันนั้นเลย มาเดินตลาดศรีย่านกับแก๊งไหม ไปกันทุกสุดสัปดาห์ | Ask that morning: walk Si Yan Market with the gang, every weekend |
| BFSN 🎲 | บอกว่า “มาเลยตอนนี้” โต๊ะประจำที่เดอะ สตรีท รัชดา แก๊งนั่งรออยู่แล้ว | 'Come now': your table at The Street Ratchada, the gang already there |
| BFSH 🗓️ | จองล่วงหน้า 1 อาทิตย์ โต๊ะประจำร้านอาหารทะเลถนนเจริญนคร ชวนแก๊งมาครบ | Booked a week ahead: your table, Charoen Nakhon seafood, the whole gang |
| CDMN 🎲 | สุ่มลงรถไฟฟ้าสายสีชมพูสักสถานีแถวหลักสี่ แล้วเดินสำรวจกันสองคน | Off the Pink Line at a random stop, exploring on foot |
| CDMH 🗓️ | วางแผนไว้ก่อน เดินช้า ๆ ในตรอกเก่าย่านช่องนนทรี ได้ไปสักที | Planned ahead: a slow walk through the old Chong Nonsi lanes, finally |
| CDSN 🗓️ | จองตั๋วสองที่ไว้ล่วงหน้าที่ลิโด้ คอนเน็คท์ วงอินดี้เล่นโชว์แรก | Two seats booked at Lido Connect for an indie band's first show |
| CDSH 🎲 | ไม่วางแผนอะไร นั่งร้านขนมฝรั่งกุฎีจีนร้านแรกที่เดินผ่าน | No plan: sit in the first khanom farang bakery in Kudi Chin |
| CFMN 🎲 | ทักไปก่อนแค่ชั่วโมงเดียวว่า “ไปเดินไหม” เดินรอบวัดปริวาสเหมือนทุกที | Ping 'walk?' an hour before. Round Wat Pariwat, as always |
| CFMH 🗓️ | วางแผนปั่นวันอาทิตย์ 7 โมงเช้า ผ่านตรอกสวนเก่าในจอมทอง เส้นโปรดของคุณ | Plan Sunday's 7am ride through Chom Thong's orchard lanes, still your favourite |
| CFSN 🎲 | ชวนแบบปุบปับ บิงซูสองคน ที่มุมประจำของคุณแถวสนามเป้า | Ask on the spot: bingsu for two, your corner by Sanam Pao |
| CFSH 🗓️ | จองมุมประจำของคุณไว้ก่อน มื้อเที่ยงที่ร้านข้าวต้มเก่าแถวหลานหลวง | Book your corner for lunch: the old khao tom shop, Lan Luang |

#### 🚐 A family day trip without leaving Bangkok. How does it come together?

ทริปครอบครัวหนึ่งวันแบบไม่ต้องออกนอกกรุงเทพฯ จะจัดกันยังไง?  
`family-trip` · context: family · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🗓️ | ซื้อตั๋วล่วงหน้า พาทั้งบ้านเดินอุโมงค์ใต้น้ำซีไลฟ์ แบงคอกเป็นครั้งแรก | Tickets bought ahead: the whole clan's first walk through Sea Life's tunnel |
| BDMH 🗓️ | วางแผนตามเวลาน้ำขึ้นน้ำลง พาลูกพี่ลูกน้องไปเดินสะพานไม้ในป่าชายเลนครั้งแรก | Planned around the tides: the cousins' first walk on the mangrove boardwalk |
| BDSN 🗓️ | จองไว้แล้ว มื้อเที่ยงโต๊ะใหญ่ริมน้ำครั้งแรกของบ้านแถวสะพานพระราม 8 เช็กทางลาดให้ตายายไว้แล้ว | Booked: the family's first riverside lunch by Rama VIII Bridge, ramps checked |
| BDSH 🎲 | ขนทุกคนขึ้นรถ แล้วแวะร้านไหนก็ได้แถวลาดกระบังที่หอมที่สุด | Everyone in the car, then whichever Lat Krabang stall smells best |
| BFMN 🎲 | ตัดสินใจเช้านั้นเลย ไปซาฟารีเวิลด์อีกรอบ หลาน ๆ วิ่งแข่งกันไปให้อาหารยีราฟ | Decide that morning: Safari World again, the cousins race to feed giraffes |
| BFMH 🎲 | กินข้าวเช้าอยู่ก็ “ไปกันเลย” พาลูกพี่ลูกน้องไปเก็บผลไม้ที่สวนเดิมอีกรอบ | 'Let's go' at breakfast: cousins fruit picking at the farm, again |
| BFSN 🗓️ | จองล่วงหน้า 1 อาทิตย์ โต๊ะประจำ 12 คนที่พาราไดซ์ พาร์ค แล้วดูหนังต่อ | A week ahead: your table for twelve at Paradise Park, film after |
| BFSH 🎲 | ไม่ต้องวางแผน ใครตื่นแล้วก็ขึ้นรถ ไปก๋วยเตี๋ยวตลาดใหม่ดอนเมือง ลุงโบกมือทัก | No plan, whoever's awake: Don Mueang market noodles, the uncle waves |
| CDMN 🗓️ | จองไว้แต่เนิ่น ๆ คุณกับหลานหนึ่งคน ไปปีนผาที่ร็อคโดเมนครั้งแรก | Booked early: you, one cousin, a first climb at Rock Domain |
| CDMH 🎲 | ชวนตายายตอนกินข้าวเช้า เดินไปพิพิธภัณฑ์เรือพระราชพิธี ได้ไปสักที | Ask a grandparent at breakfast: the Royal Barges on foot, finally |
| CDSN 🗓️ | วางแผนไว้ก่อน ไปดูนิทรรศการที่เพิ่งเปิดอาทิตย์ก่อนที่หอศิลป์จิม ทอมป์สัน กับหลานหนึ่งคน | Planned ahead: one cousin, the Jim Thompson show that opened last week |
| CDSH 🗓️ | วางแผนไว้ก่อน พาตายายไปลองก๋วยเตี๋ยวเรือถนนศรีวรา ย่านทาวน์อินทาวน์ ครั้งแรก | Planned ahead: a grandparent's first bowl of Sriwara Road boat noodles |
| CFMN 🗓️ | จองพายคายักรอบประจำเดือนที่บึงหนองบอน คุณกับหลานหนึ่งคน | Monthly kayak slot booked at Nong Bon lake: you and one cousin |
| CFMH 🎲 | นึกขึ้นได้ก็ชวนตายายเดินเล่นตรอกเก่าแถวจอมทอง ย่านที่ตายายโตมา | On a whim, walk the old lanes where a grandparent grew up |
| CFSN 🎲 | ตัดสินใจตอนกินข้าวเช้า ไปกับพี่น้องหนึ่งคน ชาไทยเย็น มุมประจำในยูเนี่ยน มอลล์ | Decided at breakfast: a sibling, Thai tea, your corner at Union Mall |
| CFSH 🎲 | ไม่ได้นัดอะไร พาตายายไปกินก๋วยเตี๋ยวเรือในคลองภาษีเจริญ ลำเดิมยังอยู่ | Unplanned, with a grandparent: the Khlong Phasi Charoen noodle boat, still there |

#### 🗓️ The weekend is free and so are your friends. How does it go?

สุดสัปดาห์นี้ว่าง เพื่อนก็ว่าง สุดท้ายไปทำอะไรกัน?  
`friends-weekend` · context: friends · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | ยกแก๊งไปเซ็นทรัล อีสต์วิลล์ แบบไม่ได้นัด ตามล่าป๊อปอัปของอาทิตย์นี้ | Turn up with the gang at Central EastVille, hunting this week's pop-ups |
| BDMH 🗓️ | วางแผนล่วงหน้า 1 อาทิตย์ พาแก๊งไปเดินย่านค้าไม้บางโพครั้งแรก | Planned a week out: the gang's first Bang Pho woodworking street walk |
| BDSN 🗓️ | จองโต๊ะ 10 คนล่วงหน้าที่ร้านในเอกมัยที่ใคร ๆ ก็พูดถึง | Book a table for ten at the Ekkamai place everyone's talking about |
| BDSH 🎲 | ใครว่างก็ขึ้นรถมา ไล่กินร้านริมถนนสุขสวัสดิ์ ร้านที่ยังไม่เคยลองทั้งนั้น | Whoever's free piles in: a Suk Sawat stall crawl, all firsts |
| BFMN 🎲 | “อีกชั่วโมงเตะฟุตซอลไหม” แก๊งเก่ามาเต็มคอร์ตอีกรอบ | 'Futsal in an hour?' The old crew fills the court again |
| BFMH 🗓️ | ทริปปั่นรายเดือนของแก๊ง ลงปฏิทินไว้แล้ว ตรอกเก่าแถวเชิงสะพานพระราม 8 | The gang's monthly ride, in the calendar: old lanes by Rama VIII |
| BFSN 🎲 | ทักไปว่า “ที่เดิมไหม” แล้วแก๊งก็ไปนั่งเต็มโต๊ะที่เดอะ พรอมนาด | Text 'the old spot?' and the gang fills a Promenade table |
| BFSH 🗓️ | จองโต๊ะประจำ 12 คนที่ตลาดย่านประชาอุทิศ สั่งอาหารไว้ก่อนแล้ว | Book your table for twelve at the Pracha Uthit market, dishes pre-ordered |
| CDMN 🎲 | ชวนเพื่อนสักคนแบบนึกขึ้นได้ ไปเดินคุ้ยแผงเสื้อผ้ามือสองตลาดวงศกรครั้งแรก | On impulse: one friend, a first browse of Wongsakorn's second-hand stalls |
| CDMH 🗓️ | โหลดเส้นทางไว้แล้ว ปั่นจักรยานกับเพื่อนสักคนผ่านตรอกเก่าย่านนางเลิ้งครั้งแรก | Route downloaded: first ride with a friend through Nang Loeng's old lanes |
| CDSN 🎲 | ทักเพื่อนสักคนว่า “ตอนนี้เลยไหม” แล้วเดินแถวปุณณวิถี เจอร้านขนมไหนก่อนก็ร้านนั้น | Text one friend 'now?': first dessert shop spotted off Punnawithi wins |
| CDSH 🗓️ | จองไว้ล่วงหน้า มื้อเที่ยงสองคนที่ร้านเก่าในประตูน้ำ ร้านที่ยังไม่เคยลอง | Booked ahead: lunch for two at an old Pratunam shop, a first |
| CFMN 🗓️ | นัดวิ่งประจำทุกวันเสาร์กับเพื่อนสักคน รอบบึงสวนเสรีไทย | The standing Saturday jog with one friend, round the Seri Thai lake |
| CFMH 🎲 | โทรหาเพื่อนสักคนตอนเช้า มาเตะตะกร้อในซอยบ้านเหมือนทุกที | Call one friend that morning: takraw in your soi, as always |
| CFSN 🎲 | นึกขึ้นได้ก็ชวนเพื่อนสักคน ไปนั่งมุมประจำในร้านหนังสือแถวเดอะมอลล์บางกะปิ | On a whim: one friend, your corner at the Bang Kapi bookshop |
| CFSH 🗓️ | จองไว้ทุกเสาร์เว้นเสาร์มาหลายปี กับเพื่อนสักคน ก๋วยเตี๋ยวริมคลองย่านสะพานสูง | Booked every other Saturday for years: one friend, Saphan Sung canal noodles |

#### 🎂 A friend's birthday is coming up and you're in charge of the celebration. How does it happen?

วันเกิดเพื่อนใกล้เข้ามา และคุณเป็นคนจัดงาน จะจัดแบบไหน?  
`party-plan` · context: party · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🗓️ | จองล่วงหน้า 1 เดือน ยกเพื่อน 20 คนไปเตะฟุตซอลใต้ไฟสนามครั้งแรก | A month ahead: a first floodlit futsal match for twenty friends |
| BDMH 🎲 | คืนนั้นเลย ชวนทุกคนเดินซอยผดุงด้าว จะแวะร้านไหนค่อยเลือกตอนนั้น | That night, everyone walks Soi Phadung Dao, picking stalls on the spot |
| BDSN 🎲 | ส่งคำชวนทุกคนวันนั้นเลย โต๊ะยาวในร้านที่เพิ่งเปิดล่าสุดที่เทอร์มินอล 21 พระราม 3 | Same-day invite: a long table at Terminal 21 Rama 3's latest opening |
| BDSH 🗓️ | จองล่วงหน้าหลายอาทิตย์ โต๊ะยาวในตึกแถวย่านเจริญไชย ร้านที่ยังไม่มีใครรู้จัก | Weeks ahead: a long table at a Charoen Chai shophouse nobody knows |
| BFMN 🗓️ | วางแผนล่วงหน้า 1 เดือน โบว์ลิ่งวันเกิดประจำปีของแก๊งที่สยามพารากอน | Planned a month ahead: the crew's yearly birthday bowling at Siam Paragon |
| BFMH 🎲 | คืนนั้นเลย ชวนแก๊งเดินตรอกบางลำพู ทำแบบนี้ทุกวันเกิด | On the night: the crew walks Bang Lamphu's lanes, every birthday |
| BFSN 🗓️ | จองล่วงหน้าหลายอาทิตย์ โต๊ะประจำ 12 คนที่วัน แบงค็อก สั่งเค้กไว้แล้ว | Weeks ahead: your table for twelve at One Bangkok, cake ordered |
| BFSH 🎲 | 5 โมงเย็นส่งข้อความหาทุกคน คืนนี้เจอกันที่โต๊ะประจำริมคลองอ่อนนุช | 5pm, text everyone: tonight, your table by the On Nut canal |
| CDMN 🗓️ | วางแผนล่วงหน้าหลายอาทิตย์ เดินกลางคืนสองคนดูภาพบนกำแพงใหม่ล่าสุดในบางรัก | Weeks ahead, map a two-person night walk past Bang Rak's newest murals |
| CDMH 🎲 | คืนนั้นเลย ชวนเพื่อนเดินช้า ๆ ในตรอกเก่าแถวอิสรภาพ ครั้งแรกของคุณ | On the night: a first slow walk through old lanes by Itsaraphap |
| CDSN 🗓️ | จองที่นั่ง 3 คนล่วงหน้าที่เมเจอร์ รัชโยธิน หนังอินดี้ที่เพิ่งเข้าอาทิตย์นี้ | Book three seats ahead at Major Ratchayothin for this week's indie film |
| CDSH 🎲 | วันนั้นเลย พาเพื่อนไปร้านข้าวต้มเก่าริมน้ำในราษฎร์บูรณะ ร้านไหนก็ได้ | On the day: whichever old riverside rice soup shop in Rat Burana |
| CFMN 🎲 | วันนั้นเลย ชวนเพื่อนตีแบดสองคนที่คอร์ตประจำ แล้วค่อยกินเค้ก | On the day: badminton for two at your court, then cake |
| CFMH 🗓️ | สั่งพวงมาลัยไว้ล่วงหน้าหลายอาทิตย์ เดินเล่นย่านดุสิตสองคนเหมือนทุกปี | Weeks ahead: garland ordered, the Dusit stroll you two do every year |
| CFSN 🗓️ | จองมุมประจำที่เดอะ คอมมอนส์ ล่วงหน้าหลายอาทิตย์ มีเค้กกับของขวัญห่อไว้แล้ว | Weeks ahead: your corner at The Commons, cake and a wrapped gift |
| CFSH 🎲 | นาทีสุดท้าย หิ้วเค้กไปร้านก๋วยเตี๋ยวโปรดของเพื่อนในตลาดสะพานควาย | Last minute: cake to the friend's favourite Saphan Khwai noodle shop |

#### 🚉 The train line is down and the platform is packed. You give up on the commute and…

รถไฟฟ้าขัดข้อง ชานชาลาคนแน่น คุณเลิกพยายามไปทำงาน แล้ว…  
`ev-train-down` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | คลาสปั่นจักรยาน 9 โมงคนแน่นในสตูดิโอย่านสีลมที่มีคนโพสต์ไว้ | A packed 9 am spin class at a Silom studio someone posted |
| BDMH | ออกจากสถานีสนามไชยไปกับผู้คน เดินสำรวจซอยเก่าท่าเตียน | Out at Sanam Chai with the crowd, exploring Tha Tien's old lanes |
| BDSN | คาเฟ่ในอารีย์ที่ใคร ๆ ก็โพสต์ คนแน่น ได้ที่นั่งริมหน้าต่าง | The buzzing Ari café everyone keeps posting, a seat by the window |
| BDSH | นับเป็นมื้อสายไปเลย ร้านข้าวเช้าคนแน่นแถวอนุสาวรีย์ชัยฯ ได้กินสักที | Call it brunch: that packed Victory Monument stall, finally |
| BFMN | เปลี่ยนเป็นวิ่งกับก๊วนเดิมรอบ มจธ. แทน | A run with your crew round the KMUTT campus instead |
| BFMH | เดินทางลัดผ่านตลาดคลองเตย ฝ่าฝูงคน แม่ค้าปลาโบกมือทัก | Walk the Khlong Toei Market shortcut, crowds parting, the fishmonger waves |
| BFSN | คาเฟ่โคเวิร์กกิ้งแถวอ่อนนุชที่ทั้งร้านรู้จักคุณ | The On Nut co-working café where the whole room knows you |
| BFSH | ตลาดห้วยขวางที่คึกคัก โจ๊กมาก่อนจะทันสั่ง | Busy Huai Khwang market, jok poured before you order |
| CDMN | เดินซอยแถวพระราม 3 ไปคาเฟ่ที่ตั้งใจจะไปมานาน | Walk Rama III's sois to that café you've meant to try |
| CDMH | เดินจากบางโพเข้าย่านค้าไม้เก่า เดินสำรวจคนเดียว | Walk from Bang Pho into the old timber street, exploring alone |
| CDSN | แฟลตไวต์แก้วช้า ๆ ที่คาเฟ่ในทองหล่อที่เพื่อนเชียร์นักหนา | A slow flat white at the Thonglor café a friend swears by |
| CDSH | กาแฟโบราณคนเดียวในตึกแถวย่านเจริญไชย เลี้ยวหัวมุมแล้วเจอพอดี | Kopi alone in a Charoen Chai shophouse found round a corner |
| CFMN | ปั่นจักรยานกลับบ้านเส้นเดิมเลียบถนนริมคลองทวีวัฒนา | Bike your route home along the Khlong Thawi Watthana road |
| CFMH | เดินกลับบ้านเลียบคลองพระโขนง ทางริมคลองที่ใช้ทุกวัน | Walk home along Khlong Phra Khanong, the canal path you always take |
| CFSN | ล็อกอินทำงานจากมุมเดิมในคาเฟ่แถวเสนานิคม ใส่หูฟังเลย | Log in from your corner of a Sena Nikhom café, headphones on |
| CFSH | กลับไปร้านข้าวแกงแถวสะพานใหม่ที่จำได้ว่าคุณกินอะไร | Back to the Saphan Mai khao kaeng stall that knows your order |

#### 💸 Payday. One treat, just for you:

วันเงินออก ให้รางวัลตัวเองสักอย่าง…  
`ev-payday` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | คอนเสิร์ตที่อินดอร์สเตเดียมหัวหมาก เต้นไปกับฝูงคน ดูสดครั้งแรก | A concert at Huamark, dancing in the crowd, first time live |
| BDMH | คลาสทำอาหารไทยสูตรโบราณกับคนแปลกหน้าในตึกแถวย่านสีลม | A Thai cooking class with strangers in a Silom shophouse, old recipes |
| BDSN | เมนูชิมมังสวิรัติบนรูฟท็อปย่านเจริญกรุงที่ใคร ๆ ก็โพสต์ | A vegetarian tasting menu on a Charoenkrung rooftop everyone keeps posting |
| BDSH | ที่นั่งข้างเวทีมวยไทยราชดำเนินครั้งแรก คนดูเชียร์กระหึ่ม | First ringside seats for muay thai at Rajadamnern, the crowd roaring |
| BFMN | รองเท้าวิ่งคู่ใหม่จากเอ็มควอเทียร์ แล้ววิ่งเย็นกับก๊วนเดิม | Running shoes from EmQuartier, then your crew's evening run |
| BFMH | เดินฝ่าคนในจตุจักรหาของคราฟต์เก่า ทุกวันเงินออก | Walk the Chatuchak crowds for old crafts, every payday |
| BFSN | ดินเนอร์ร้านประจำคนแน่นในเอ็มสเฟียร์ พนักงานจำเมนูคุณได้ | Dinner at your busy EmSphere spot, the staff know your order |
| BFSH | ปูผัดที่ร้านคนแน่นในซอยเท็กซัส เจ้าของเก็บโต๊ะไว้ให้ | Crab on Soi Texas, the busy stall that saves your table |
| CDMN | เดินเล่นคนเดียวในร้านดีไซน์ของ Warehouse 30 ได้มาสักที | A solo wander through Warehouse 30's design shops, finally |
| CDMH | เดินชมศิลปะแบบจีนในวัดราชโอรสาราม ตามที่เพื่อนร่วมงานแนะนำ | Wander Wat Ratchaorasaram's Chinese-style halls, a tip from a colleague |
| CDSN | ของหวานคนเดียวที่คาเฟ่ในช่างชุ่ยที่มีคนโพสต์ไว้ คว่ำมือถือ | Dessert alone at a Chang Chui café someone posted, phone face down |
| CDSH | มื้อเที่ยงสูตรโบราณที่ร้านแถววงเวียนใหญ่ที่ตั้งใจจะลองมานาน | Old-recipe lunch at the Wongwian Yai shop you've meant to try |
| CFMN | จ่ายคลาสโยคะทั้งเดือนที่สตูดิโอแถวพระโขนงที่รู้จักคุณดี | A month of yoga at the Phra Khanong studio that knows you |
| CFMH | เรือคายักมือสองไว้พายในคลองหนองจอกที่ไปทุกสัปดาห์ | A secondhand kayak for the Nong Chok canals you paddle every week |
| CFSN | หนังสือเล่มใหม่กับที่นั่งเดิมในร้านแคนดิดที่เดอะ แจม แฟคทอรี่ | A fresh book and your seat at Candide in The Jam Factory |
| CFSH | นวดยาว ๆ ที่โรงเรียนนวดวัดโพธิ์ รางวัลประจำเดือน | A long massage at the Wat Pho school, your monthly treat |

#### 🪙 Four days to payday and not much left. A cheap weekend with friends:

อีกสี่วันเงินออก เงินเหลือไม่มาก เสาร์อาทิตย์นี้กับเพื่อนแบบประหยัด…  
`ev-month-end` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | พาแก๊งเดินดูนิทรรศการฟรีที่ BACC สัปดาห์เปิดงาน | Walk the gang through BACC's free shows, opening week |
| BDMH | พาแก๊งเดินข้ามสะพานพระราม 8 เข้าซอยฝั่งธนฯ ที่ไม่มีใครรู้จัก | Walk the gang over Rama VIII Bridge into Thonburi lanes nobody knows |
| BDSN | แก๊งแชร์จานถูก ๆ จากร้านที่กำลังดังในจ๊อดแฟร์ | The gang splits cheap plates at Jodd Fairs' trending stalls |
| BDSH | แก๊งตระเวนกินก๋วยเตี๋ยวถนนรามคำแหง 2 สุ่มเลือกร้านเอา | The gang's noodle crawl down Ramkhamhaeng 2, stalls picked at random |
| BFMN | เล่นจานร่อนฟรีกับแก๊งบนสนามหญ้าสวนเสรีไทย ทุกวันเสาร์ | Free frisbee games with the gang on Seri Thai's lawn, every Saturday |
| BFMH | แก๊งเดินเลียบคลองผดุงกรุงเกษมอีกรอบ แล้วกินก๋วยเตี๋ยวเรือถูก ๆ | The gang's walk along Khlong Phadung Krung Kasem again, cheap boat noodles |
| BFSN | แก๊งเดิมนั่งโต๊ะประจำในศูนย์อาหารยูเนี่ยน มอลล์ คุยกันยาว ๆ | Your gang's table in the Union Mall food court, talking for hours |
| BFSH | จานละ 40 บาทที่ตลาดสะพานใหม่ ธรรมเนียมปลายเดือนของแก๊ง | 40-baht plates at Saphan Mai Market, the gang's month-end ritual |
| CDMN | เดินสวนลอยฟ้าเจ้าพระยาฟรีกับเพื่อนสักคน ได้มาสักที | Walk the free Chao Phraya Sky Park with one friend, finally |
| CDMH | เดินฟรีกับเพื่อนสักคน สำรวจบ้านริมคลองย่านสะพานสูง | A free walk past Saphan Sung's canal homes with one friend, exploring |
| CDSN | ของหวานจานเดียว ช้อนสองคัน ที่คาเฟ่แถว สจล. ที่เพิ่งเจอ | One dessert, two spoons, at a KMITL café you just found |
| CDSH | กับเพื่อนสักคน ข้าวฮาลาล 50 บาทริมถนนสุวินทวงศ์ ร้านไม่มีป้าย | One friend, a 50-baht halal lunch on Suwinthawong, no signboard |
| CFMN | วิ่งเย็นรอบ มจธ. กับเพื่อนสักคน เส้นที่รู้จักดี | One friend, an evening run round KMUTT, the loop you know well |
| CFMH | เดินฟรีกับเพื่อนสักคนเลียบคลองข้างวัดเบญจฯ เส้นทางเดิม | A free walk with one friend, your route by the Marble Temple |
| CFSN | กาแฟเย็นแก้วละ 50 บาทกับเพื่อนสักคน ที่นั่งเดิมในคาเฟ่แถวรามอินทรา | 50-baht iced coffees, one friend, your seat at a Ram Inthra café |
| CFSH | ทำข้าวต้มกินเองกับเพื่อนสักคน ซื้อของจากป้า ๆ ตลาดหลักสอง | Home-cooked khao tom with one friend, groceries from the Lak Song aunties |

#### 🕐 A full hour for lunch and no meeting after. Where does it go?

ได้พักเที่ยงเต็มชั่วโมง บ่ายไม่มีประชุม ไปไหนดี?  
`ev-lunch-hour` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนคนทั้งชั้นไปเดินสำรวจฟู้ดฮอลล์สามย่านมิตรทาวน์ | Rope in the whole floor to explore Samyan Mitrtown's food hall |
| BDMH | ใครว่างก็มา เดินสำรวจซอยเก่าหลังวัดระฆัง | Whoever's free walks the old lanes behind Wat Rakhang, exploring |
| BDSN | คนครึ่งชั้นไปกินร้านเกาหลีในห้างเซ็นทรัล บางนาครั้งแรก | Half the floor's first Korean lunch at Central Bangna mall |
| BDSH | ไปกันกลุ่มใหญ่ ร้านข้าวหน้าเป็ดเก่าแถวบางรัก ได้ลองสักที | A big group at an old Bang Rak duck rice shop, finally |
| BFMN | เตะฟุตซอลช่วงพักเที่ยงกับคนทั้งชั้นแถวไบเทค ทุกวันพุธ | Lunchtime futsal with the whole floor near BITEC, every Wednesday |
| BFMH | ทีมเดินไปตลาดสะพานควาย แม่ค้าผลไม้โบกมือทัก | The team's walk to Saphan Khwai market, the fruit seller waves |
| BFSN | คนครึ่งออฟฟิศที่คาเฟ่แถวหลักสี่ ที่เก็บโต๊ะยาวไว้ให้ | Half the office at a Lak Si café that saves your table |
| BFSH | ทั้งทีมนั่งเก้าอี้เตี้ยร้านข้าวแกงแถวสาทร เหมือนเคย | The team on stools at the Sathon khao kaeng shop, as ever |
| CDMN | เดินกับเพื่อนร่วมงานสองคนไปป๊อปอัปดีไซน์ที่ช่างชุ่ย | Walk with two coworkers to a Chang Chui design pop-up |
| CDMH | เดินกับเพื่อนร่วมงานสองคนรอบสวนเขามอ สวนเต่าเก่าแก่ที่อยากเห็นมานาน | Two coworkers, a curious walk round Khao Mo's turtle garden |
| CDSN | สามคนไปคาเฟ่เล็ก ๆ ย่านพญาไทที่เพิ่งเปิด | Three of you at the tiny Phaya Thai café that just opened |
| CDSH | สามคนไปลองร้านก๋วยเตี๋ยวลับ ๆ แถววัดยานนาวา | Three of you try a hidden noodle shop by Wat Yannawa |
| CFMN | โยคะพักเที่ยงกับเพื่อนร่วมงานสองคน ครูเก็บเสื่อไว้ให้ | Lunchtime yoga with two coworkers, the teacher saves you mats |
| CFMH | เดินพักเที่ยงผ่านตลาดศรีย่านกับเพื่อนร่วมงานสองคน ทุกวัน | A lunch walk through Si Yan Market with two coworkers, daily |
| CFSN | สามคนที่ร้านเบเกอรี่แถวดอนเมือง เมนูมาโดยไม่ต้องสั่ง | Three of you at a Don Mueang bakery, orders up without asking |
| CFSH | ร้านข้าวหมกฮาลาลซอยเจริญกรุง 103 เจ้าของร้านจำได้ทั้งสามคน | The Charoen Krung 103 halal khao mok shop, owner knows you three |

#### 💻 A whole week working from home and the walls are closing in. Where does the laptop go?

ทำงานที่บ้านมาทั้งสัปดาห์ จนผนังเหมือนบีบเข้ามา จะหิ้วโน้ตบุ๊กไปไหนดี?  
`ev-wfh-escape` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | วันแรกที่ทรู ดิจิทัล พาร์คที่คนเยอะ พักเที่ยงเดินดูทั่วตึก | First day at busy True Digital Park, walking the floors at lunch |
| BDMH | เดินฝ่าความคึกคักช่วงเที่ยงของตลาดนางเลิ้ง ไปคาเฟ่ในตึกแถวสักที | Walk Nang Loeng Market's lunch bustle to a shophouse café, finally |
| BDSN | คาเฟ่โคเวิร์กกิ้งคนแน่นในห้วยขวางที่เพื่อนเชียร์ | A packed co-working café in Huai Khwang a friend swears by |
| BDSH | โน้ตบุ๊กเบียดขนมปังปิ้งกับกาแฟโบราณ ร้านในตลาดน้อยที่มีคนโพสต์ไว้ | Laptop squeezed between toast and kopi, a Talat Noi shop someone posted |
| BFMN | กลับไปเดอะ คอมมอนส์ เปิดโน้ตบุ๊ก พักเที่ยงไปวิ่งกับก๊วน | Back to The Commons, laptop up, a lunch run with the crew |
| BFMH | ปั่นเลียบคลองลาดพร้าวกับก๊วนปั่นตอนเช้า ไปร้านประจำ | Ride Khlong Lat Phrao with the morning crew to your stall |
| BFSN | คาเฟ่คนเยอะใกล้สถานีวัดพระศรีมหาธาตุ ลาเต้มาโดยไม่ต้องสั่ง | A busy café by Phra Si Mahathat station, latte made without asking |
| BFSH | ร้านก๋วยเตี๋ยวคนแน่นริมคลองหนองแขมที่จำเมนูคุณได้ | A busy Nong Khaem canal noodle shop that knows your order |
| CDMN | ปั่นจักรยานไปทางตะวันออก หาคาเฟ่เงียบ ๆ แถว สจล. อยากรู้ว่ามีอะไรบ้าง | Cycle east to a quiet café by KMITL, curious what's out there |
| CDMH | เดินสำรวจริมคลองแสนแสบ ผ่านบ้านไม้ ไปคาเฟ่ | Walk the Saen Saep canal past wooden houses to a café, exploring |
| CDSN | โต๊ะเงียบ ๆ ในคาเฟ่แถวอุดมสุข เลี้ยวหัวมุมไปเจอ | A quiet table at an Udom Suk café, round a corner |
| CDSH | ร้านกาแฟไม้เก่าริมคลองย่านบางบอน เพิ่งเจอ | An old wooden coffee shop on a Bang Bon canal, just found |
| CFMN | ว่ายน้ำที่สระแถวสะพานสูงอีกรอบ แล้วเปิดโน้ตบุ๊ก | A swim at the Saphan Sung pool again, then laptop open |
| CFMH | เดินเลียบคลองลัดมะยม แล้วนั่งทำงานที่โต๊ะริมคลองตัวเดิม | Walk Khlong Lat Mayom, then work from the same canal-side table |
| CFSN | คาเฟ่ริมน้ำถนนเจริญนครที่บาริสต้ารู้จักชื่อคุณ | A Charoen Nakhon river café where the barista knows your name |
| CFSH | ร้านกาแฟโบราณแถวถนนวังเดิม เจ้าของร้านจำเมนูคุณได้ | An old Wang Doem Road kopi shop, the owner knows your order |

#### ⏰ Big deadline week. When does the team blow off steam?

สัปดาห์ส่งงานใหญ่ ทีมจะหาเวลาผ่อนคลายกันตอนไหน?  
`ev-deadline-week` · context: coworkers · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌅 | 6 โมงครึ่ง ทั้งทีมเข้าคลาสปั่นจักรยานครั้งแรกที่สตูดิโอแถวพระราม 9 | 6:30 am, the team's first spin class at a Rama 9 studio |
| BDMH 🌙 | 4 ทุ่ม ทั้งทีมเดินสำรวจซอยไฟนีออนเยาวราช | 10 pm, the whole team down Yaowarat's neon lanes, exploring |
| BDSN 🌅 | มื้อเช้า 7 โมงของทั้งทีม ร้านบรันช์ย่านวังทองหลางที่มีคนแนะนำ | 7 am team breakfast at a Wang Thonglang brunch spot someone recommended |
| BDSH 🌙 | มื้อดึกเที่ยงคืนของทั้งทีม ที่ร้านแถวรัชดาที่ยังไม่มีใครลอง | Midnight supper, the whole team, a Ratchada stall nobody's tried |
| BFMN 🌅 | 6 โมงเช้าที่เบญจกิติ ทีมปั่นจักรยานรอบนี้กันมาตั้งแต่มกราคม | 6 am at Benjakitti, the team's cycling loop since January |
| BFMH 🌅 | ทีมเดิน 6 โมงเช้ารอบสวนหลวง ร.9 เหมือนเคย | A 6 am team walk round Suan Luang Rama IX, as ever |
| BFSN 🌙 | ทั้งทีมนั่งโต๊ะประจำฟังแจ๊สที่แซกโซโฟนเลยเที่ยงคืน | The whole team at your table for Saxophone's jazz past midnight |
| BFSH 🌙 | ของกิน 5 ทุ่มที่ตลาดนัดเลียบด่วน ป้า ๆ โบกมือเรียกทั้งทีม | 11 pm snacks at Liab Duan market, aunties waving the team in |
| CDMN 🌅 | 6 โมงเช้า ปั่นจักรยานรอบจุฬาฯ ครั้งแรกกับเพื่อนร่วมทีมสักคน | 6 am, your first bike loop round Chula with one teammate |
| CDMH 🌅 | 6 โมงเช้า เดินตลาดดอกไม้เทเวศร์กับเพื่อนร่วมทีมสักคน ได้มาสักที | 6 am, walking Thewet flower market with one teammate, finally |
| CDSN 🌙 | ของหวาน 4 ทุ่มกับเพื่อนร่วมทีมสักคน ที่คาเฟ่แถวบางกะปิที่เพิ่งเจอ | 10 pm dessert with one teammate, a Bang Kapi café just found |
| CDSH 🌙 | ข้าวต้ม 5 ทุ่มที่ตลาดพลูกับเพื่อนร่วมทีมสักคน ถึงเวลาได้ลองสักที | 11 pm khao tom in Talat Phlu with one teammate, about time |
| CFMN 🌅 | พิลาทิส 6 โมงเช้าแถวนวมินทร์กับเพื่อนร่วมทีมสักคน ครูรู้จักทั้งคู่ | 6 am Nawamin pilates with one teammate, instructor knows you both |
| CFMH 🌙 | 4 ทุ่ม เดินเลียบคลองอ่อนนุชกับเพื่อนร่วมทีมสักคนอีกรอบ | 10 pm, one teammate, the On Nut canal walk again |
| CFSN 🌅 | กาแฟ 7 โมงเช้ากับเพื่อนร่วมทีมสักคน มุมเดิมในคาเฟ่แถวโชคชัย 4 | 7 am coffee, one teammate, your corner of a Chokchai 4 café |
| CFSH 🌙 | โจ๊ก 5 ทุ่มกับเพื่อนร่วมทีมสักคน ร้านแถวบางลำพูที่จำหน้าได้ | 11 pm jok, one teammate, the Bang Lamphu stall that knows you |

#### 🛒 A Saturday of errands all over town. How do you make it a good day?

วันเสาร์ที่มีธุระต้องวิ่งทั่วเมือง จะทำให้เป็นวันดี ๆ ได้ยังไง?  
`ev-errand-saturday` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินงานป๊อปอัปวันเสาร์คนแน่นที่เดอะ มาร์เก็ต แบงคอก | Walk a packed Saturday pop-up at The Market Bangkok |
| BDMH | เดินซอยผ้าพาหุรัดที่คนพลุกพล่านครั้งแรก ถือลิสต์ไปด้วย | Walk Phahurat's busy fabric lanes for the first time, list in hand |
| BDSN | ฟู้ดฮอลล์คนแน่นในเอสพลานาดที่มีคนโพสต์ไว้ วางถุงไว้ข้างเท้า | Esplanade's buzzing food hall someone posted, bags at your feet |
| BDSH | อาหารฮาลาลร้อน ๆ ที่ร้านคนแน่นในตลาดคลองเตย ได้ลองสักที | A hot halal plate at a packed Khlong Toei Market stall, finally |
| BFMN | ปั่นจักรยานทำธุระ แล้วไปเตะบอลห้าคนกับแก๊งที่ประเวศ ทุกวันเสาร์ | Errands by bike, then the Prawet five-a-side gang, every Saturday |
| BFMH | เดินย่านค้าไม้บางโพที่คนเยอะ เจ้าของร้านเครื่องมือรู้จักคุณดี | Walk Bang Pho's busy timber street, the hardware shop owner knows you |
| BFSN | กาแฟเย็นที่เดอะ พรอมานาด ธุระเสร็จหมด คนหน้าคุ้นวันเสาร์โบกมือทัก | Iced coffee at The Promenade, errands done, the Saturday crowd waves |
| BFSH | มื้อเที่ยงที่ร้านเดิมในตลาดคนแน่นย่านบางกะปิ สั่งเมนูเดิม | Lunch at your stall in a busy Bang Kapi market, same order |
| CDMN | เดินทำธุระตามซอยย่านบางจาก เจอร้านดีไซน์โดยบังเอิญ | Walk errands down Bang Chak's side sois, a design shop just found |
| CDMH | เดินเงียบ ๆ ผ่านตลาดริมคลองเก่าแถววัดนิมมานรดี ย่านที่ไม่คุ้น | A quiet walk past Wat Nimmanoradee's fading canal market, unfamiliar ground |
| CDSN | คาเฟ่เงียบ ๆ แถวไอทีสแควร์ที่ตั้งใจจะลองมานาน ลิสต์เสร็จไปครึ่งแล้ว | A quiet IT Square café you've meant to try, list half done |
| CDSH | ก๋วยเตี๋ยวเรือคนเดียวที่ร้านไม่มีป้ายข้างท่าเรือคลองแสนแสบ | Boat noodles alone at a Saen Saep pier stall with no signboard |
| CFMN | ปั่นจักรยานทำธุระตามเส้นเดิม แล้วไปว่ายน้ำที่บึงกุ่ม | Errands by bike on your route, then a swim at Bueng Kum |
| CFMH | เดินตลาดวังหลัง แม่ค้าเลือกผลไม้ให้ก่อนจะทันถาม | A Wang Lang market walk, fruit picked out before you ask |
| CFSN | ที่นั่งเดิมในคาเฟ่ถนนนาคนิวาส ลิสต์เสร็จไปครึ่งหนึ่ง | Your seat at a Nak Niwat café, the list half done |
| CFSH | ก๋วยเตี๋ยวห้องแถวไม้ริมคลองเปรมประชากร กินมาตั้งแต่สมัยเรียน | Noodles at the wooden shophouse by Khlong Prem Prachakon, since school |

#### 👋 First week at a new job, and the team lets you pick the welcome lunch:

สัปดาห์แรกที่ทำงานใหม่ ทีมให้คุณเลือกร้านมื้อเที่ยงต้อนรับ…  
`ev-welcome-lunch` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทุกคนไปร้านปิ้งย่างที่สุขุมวิท พลาซ่าที่เพื่อนยืนยันว่าต้องลอง | Lead everyone to a Sukhumvit Plaza grill a friend swears by |
| BDMH | พาทีมเดินซอยเจริญกรุง 103 ตามหาร้านฮาลาล | Walk the team down Charoen Krung 103, hunting halal stalls |
| BDSN | โต๊ะยาวที่ร้านอาหารไทยสมัยใหม่แถวสนามเป้าที่กำลังดัง | A long table at the modern Thai place trending near Sanam Pao |
| BDSH | โต๊ะจีนตัวใหญ่ที่ร้านจีนเก่าริมถนนอิสรภาพที่ยังไม่มีใครลอง | A big round table at an old Itsaraphap Chinese restaurant nobody's tried |
| BFMN | ทั้งทีมลงมือย่างกันเองที่ร้านปิ้งย่างร้านโปรดในห้างแถวพระราม 3 | Hands-on at your favourite mall grill on Rama 3, the whole team |
| BFMH | พาทีมเดินชิมไปตามซอยเก่าบ้านบาตร ถิ่นของคุณเอง | Lead the team grazing through Ban Bat's old lanes, your home turf |
| BFSN | โต๊ะใหญ่ที่ร้านอาหารไทยในเอ็มควอเทียร์ที่จำเมนูคุณได้ | A big table at the EmQuartier Thai place that knows your order |
| BFSH | พาทั้งทีมไปร้านแกงแถวบางลำพูที่คุณรักมานาน | The team at the Bang Lamphu curry shop you've loved for ages |
| CDMN | เพื่อนโต๊ะข้าง ๆ สองคน เดินลัดสวนพลู ไปคาเฟ่ที่ยังไม่มีใครลอง | Two desk neighbours, a Suan Phlu walk, a café nobody's tried |
| CDMH | เพื่อนร่วมทีมสักคน เดินสำรวจซอยกุฎีจีนระหว่างทางไปกินข้าวเที่ยง | One teammate, exploring Kudi Chin's lanes on the way to lunch |
| CDSN | โต๊ะสามคนในคาเฟ่เงียบ ๆ แถวลาดพร้าว 101 ที่คุณเพิ่งเห็น | Table for three at a quiet Lat Phrao 101 café you spotted |
| CDSH | มื้อเที่ยงกับเพื่อนร่วมทีมสองคน ร้านริมน้ำลับ ๆ แถววัดบางปะกอก | Two teammates, lunch at a hidden riverside shop by Wat Bang Pakok |
| CFMN | เพื่อนโต๊ะข้าง ๆ สองคน เดินไปร้านสลัดที่คุณเลือกทุกที | Two desk neighbours, a walk to the salad bar you always pick |
| CFMH | พาเพื่อนร่วมทีมสองคนเดินผ่านตลาดโบ๊เบ๊ ไปร้านที่เจ้าของจำหน้าได้ | Walk two teammates through Bobae Market to the stall that knows you |
| CFSN | เพื่อนร่วมทีมสองคน มุมเดิมในคาเฟ่เงียบ ๆ ย่านบางซื่อ | Two teammates, your corner of a quiet Bang Sue café |
| CFSH | เพื่อนร่วมทีมสองคนที่ร้านข้าวมันไก่ที่คุณรักมาตั้งแต่สมัยเรียน | Two teammates at the khao man gai shop you've loved since school |

#### 🧭 A new job in a part of town you don't know. After work on day one, you…

ได้งานใหม่ในย่านที่ไม่รู้จักเลย เลิกงานวันแรก คุณ…  
`ev-new-job-area` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินตามคนเลิกงานสำรวจไอทีสแควร์ทีละชั้น | Follow the after-work crowd round IT Square, exploring floor by floor |
| BDMH | เดินตามฝูงคนตอนเย็นเข้าตลาดใหม่ดอนเมือง ด้วยความอยากรู้ | Follow the evening crowd into Talat Mai Don Mueang, curious |
| BDSN | มื้อเย็นท่ามกลางคนเลิกงานที่เซ็นทรัล ลาดพร้าว ทุกอย่างยังไม่คุ้น | Dinner amid the after-work crowd at Central Ladprao, everything unfamiliar |
| BDSH | ตลาดนัดปัฐวิกรณ์วันหยุดคนแน่น สั่งร้านที่ไม่รู้จักมาก่อนเลย | Weekend crowds at Pattavikorn Market, ordering stalls sight unseen |
| BFMN | ยิมเครือเดิมแถวเดอะมอลล์บางกะปิ เข้าคลาสที่คนแน่น | The same gym chain near The Mall Bang Kapi, a busy class |
| BFMH | แอโรบิกริมทุ่งนาคลองสามวา ทั้งคลาสโบกมือทัก | Aerobics by Khlong Sam Wa's rice fields, the whole class waves |
| BFSN | ก๊วนเดิมมาเจอกันครึ่งทางที่ศูนย์อาหารเทอร์มินอล 21 | Your crew meets you halfway at Terminal 21's food court |
| BFSH | แวะซอยก๋วยเตี๋ยวแถวอนุสาวรีย์ชัยฯ คนแน่นเหมือนเคย | Back to the noodle alley at Victory Monument, busy as ever |
| CDMN | เดินคนเดียวในซอยบางมด ตามหาคาเฟ่ที่ยังไม่มีใครโพสต์ | Walk the Bang Mot sois alone, hunting a café nobody has posted |
| CDMH | เดินสำรวจคนเดียวไปวัดลาดบัวขาวกับริมคลองใกล้ ๆ | Walk alone to Wat Lat Bua Khao and the canal side, exploring |
| CDSN | คาเฟ่เงียบ ๆ ใกล้สถานีวัดพระศรีมหาธาตุ นั่งสำรวจย่านนี้คนเดียว | A quiet café by Phra Si Mahathat station, exploring the area alone |
| CDSH | ร้านก๋วยเตี๋ยวเก่าแถววัดบางบอน เจอเพราะป้ายสีซีด | An old Wat Bang Bon noodle shop, found by its faded sign |
| CFMN | ตรงกลับบ้านไปเข้าคลาสโยคะ 1 ทุ่ม ที่เข้าทุกสัปดาห์ | Straight home for the 7 pm yoga class, a weekly fixture |
| CFMH | เดินเล่นตอนเย็นริมคลองประเวศ เพื่อนบ้านโบกมือทัก | An evening walk on the Prawet canal path, neighbours wave hello |
| CFSN | กลับไปมุมเดิมในคาเฟ่เงียบ ๆ ใกล้บ้าน | Back to your corner of a quiet café near home |
| CFSH | มื้อเย็นที่ร้านประจำในตลาดทุ่งครุพลาซ่าใกล้บ้าน | Dinner at your stall in Tungkru Plaza Market near home |

#### 🏙️ A long weekend, half of Bangkok has gone upcountry and the city is quiet. How do the plans come together?

วันหยุดยาว คนกรุงเทพฯ ครึ่งเมืองกลับต่างจังหวัด เมืองเงียบลง แผนของคุณเกิดขึ้นยังไง?  
`ev-quiet-long-weekend` · context: friends · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | นึกขึ้นได้ แก๊งปั่นจักรยานบนสีลมที่โล่ง ไปป๊อปอัปสักแห่ง | On a whim, the gang bikes empty Silom to a pop-up |
| BDMH 🎲 | นึกขึ้นได้ตอนเช้า ทั้งแก๊งไปพายเรือสำรวจคลองลัดมะยม | A morning whim: the whole gang paddles Khlong Lat Mayom, exploring |
| BDSN 🎲 | ใครตอบแชตก่อนเช้านั้นมาเลย บรันช์ที่ไอคอนสยาม ร้านที่ยังไม่มีใครลอง | Whoever replies first that morning: brunch at ICONSIAM, a place nobody's tried |
| BDSH 🎲 | ทักกลุ่มนาทีสุดท้าย แล้วไปกินอาหารทะเลย่านท่าข้าม ร้านไหนเปิดก็ร้านนั้น | Last-minute group text, then Tha Kham seafood, whichever shop is open |
| BFMN 🗓️ | นัดกันไว้ล่วงหน้าหนึ่งสัปดาห์ ก๊วนเดิมวิ่งยาวรอบสวนลุมพินี | Planned a week ahead: your crew's long run round Lumphini |
| BFMH 🗓️ | วางแผนไว้หลายสัปดาห์ ทริปปั่นประจำปีของกลุ่มผ่านทุ่งนาลาดกระบัง | Planned weeks ago: the group's yearly ride through Lat Krabang's rice fields |
| BFSN 🎲 | ไม่มีแผน แล้วแก๊งก็ไหลไปโต๊ะเดิมที่เดอะ แจม แฟคทอรี่ | No plan, then the gang drifts to the same Jam Factory table |
| BFSH 🗓️ | นัดกันไว้หลายสัปดาห์ มื้อเย็นของแก๊งที่โต๊ะเดิมริมน้ำแถววัดกัลยาณ์ | Planned weeks ago: the gang's dinner at your table by Wat Kalaya |
| CDMN 🎲 | ทักเพื่อนสักคน แล้วปั่นจักรยานไปตลาดป๊อปอัปแบบไม่ได้วางแผน | Text one friend, cycle to a pop-up market on a whim |
| CDMH 🗓️ | วางแผนกับเพื่อนสักคนไว้แล้ว เดินสวนกล้วยไม้ทวีวัฒนาสักที | Planned with one friend: a walk through Thawi Watthana's orchid farms, finally |
| CDSN 🎲 | นึกขึ้นได้ ชวนเพื่อนสักคนไปคาเฟ่ที่ใคร ๆ ก็โพสต์ วันนี้ไม่มีคิว | On a whim, one friend, the café everyone keeps posting, no queue |
| CDSH 🎲 | นึกขึ้นได้ ชวนเพื่อนสักคนไปกินข้าวร้านเก่าไม่มีป้ายในจอมทอง | On a whim, lunch for two, an old unmarked Chom Thong shop |
| CFMN 🗓️ | นัดเพื่อนสักคนไว้ล่วงหน้า ตีแบดที่คอร์ตเดิมแถวศรีนครินทร์ | Planned ahead with one friend: badminton, your court on Srinakarin |
| CFMH 🗓️ | นัดเพื่อนสักคนไว้ล่วงหน้า เดินริมน้ำผ่านวัดอรุณ ธรรมเนียมของสองคน | Planned ahead with one friend: the Wat Arun riverside walk, a ritual |
| CFSN 🗓️ | จองไว้ล่วงหน้ากับเพื่อนสักคน ที่นั่งเดิมในคาเฟ่แถวสนามเป้า | Booked ahead with one friend: your seat at a Sanam Pao café |
| CFSH 🗓️ | นัดกับเพื่อนสักคนไว้หลายสัปดาห์ ก๋วยเตี๋ยวแถวเทเวศร์ ป้า ๆ โบกมือทัก | Planned weeks ago with one friend: Thewet noodles, the aunties waving |

#### 📦 You just moved across town to a district you barely know. First weekend there…

เพิ่งย้ายข้ามเมืองมาอยู่เขตที่แทบไม่รู้จัก เสาร์อาทิตย์แรกที่นี่ คุณ…  
`eh-new-district` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ไปวิ่งกับรันคลับที่มีแต่คนแปลกหน้า ที่สวนคลองช่องนนทรี | Join a run club of strangers at Chong Nonsi Canal Park |
| BDMH | เข้าโต๊ะใหญ่ที่ชวนกันเดินสำรวจซอกซอยในตลาดเก่ามีนบุรี | Join a big Table exploring the lanes of Min Buri's old market |
| BDSN | บรันช์กับโต๊ะใหญ่ ที่คาเฟ่เอกมัยที่ใคร ๆ ก็โพสต์ | Brunch with a big Table at that Ekkamai café everyone keeps posting |
| BDSH | พารูมเมตทุกคนไปร้านในตลาดบางแค ที่เจ้าของห้องบอกว่าห้ามพลาด | All the flatmates at a Bang Khae stall the landlord swears by |
| BFMN | แก๊งที่วิ่งด้วยกันมาหลายปี ย้ายมาวิ่งริมคลองลาดพร้าวด้วยกัน | The crew that's run together for years, now along Khlong Lat Phrao |
| BFMH | เพื่อนเก่าตามมาหา เดินตลาดสะพานใหม่ด้วยกันตามธรรมเนียมวันเสาร์ | Old friends walk Saphan Mai market with you, your Saturday ritual |
| BFSN | แก๊งบรันช์ยังเจอกันทุกวันอาทิตย์ แค่ย้ายมาคาเฟ่ย่านวังทองหลาง | The brunch gang meets every Sunday, now at a Wang Thonglang café |
| BFSH | แก๊งเพื่อนขับรถมาหา กินเลี้ยงประจำเดือนกัน คราวนี้ที่ตลาดนัดปัฐวิกรณ์ | Your crew drives over for the monthly feast, Pattavikorn Market this time |
| CDMN | ใส่หูฟัง เดินสำรวจซอยลึกย่านอ่อนนุช แวะคาเฟ่ไปทีละร้าน | Headphones on, exploring On Nut's back sois café by café |
| CDMH | เดินตามคลองทับช้างแบบไม่ดูแผนที่ ไปถึงวัดลาดบัวขาว | Follow Khlong Thap Chang with no map to Wat Lat Bua Khao |
| CDSN | จับที่นั่งริมหน้าต่าง ในคาเฟ่ลับ ๆ ย่านหลักสี่ | A window seat at a hidden café in Lak Si |
| CDSH | ร้านก๋วยเตี๋ยวเก่าไม่มีป้ายชื่อ แถววัดพระศรีมหาธาตุ | An old noodle shop with no signboard, by Wat Phra Si Mahathat |
| CFMN | วิ่งรอบบึงใน สจล. ทุกเสาร์ วิ่งแบบนี้มาตั้งแต่สมัยเรียน | Saturday laps of the KMITL campus lake, your run since uni |
| CFMH | เดินหกโมงเช้าทุกวันเหมือนเดิม แค่ตอนนี้ผ่านศาลาไทยในสวนหลวง ร.9 | Your daily 6am walk, now past Suan Luang Rama IX's pavilions |
| CFSN | หาคาเฟ่แถวสะพานควายที่ฟีลเหมือนร้านเก่า แล้วจับจองที่นั่งประจำ | A Saphan Khwai café like the last one. Claim your seat |
| CFSH | ร้านก๋วยเตี๋ยวแถวลาดพร้าว 101 แค่อาทิตย์ที่สองก็จำเมนูคุณได้แล้ว | Lat Phrao 101 noodles. By week two they know your order |

#### 🙏 Your friends spent Saturday carrying your boxes up four floors. How do you thank them?

เพื่อน ๆ ช่วยแบกกล่องขึ้นตึกสี่ชั้นมาทั้งวันเสาร์ คุณจะขอบคุณยังไง?  
`eh-moving-thanks` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทั้งทีมขนของไปเต้นที่คลับในสีลมซอย 4 ที่ใคร ๆ ก็โพสต์ | The crew dancing at the Silom Soi 4 club everyone keeps posting |
| BDMH | พาแก๊งเดินลัดตรอกลับในตลาดน้อยไปกินมื้อเย็น คุณเลี้ยง | Lead the crew through Talat Noi's hidden lanes to dinner, your treat |
| BDSN | จองโต๊ะยาวให้ทุกคน ที่ร้านย่านเจริญกรุงที่เพิ่งได้ยินชื่อมา | Long table for everyone at a Charoenkrung spot you just heard about |
| BDSH | เลี้ยงข้าวหมกฮาลาลทุกคน ที่ร้านในบ้านครัวที่เพื่อนบอกว่าห้ามพลาด | Halal khao mok all round, a Ban Khrua shop someone swears by |
| BFMN | เลี้ยงโบว์ลิ่งทั้งแก๊ง เลนโปรดที่เมเจอร์ รัชโยธิน | Bowling on you, the crew's favourite lanes at Major Ratchayothin |
| BFMH | เดินเล่นริมน้ำกับแก๊งเหมือนทุกที แล้วเลี้ยงโรตีฮาลาลซอยเจริญกรุง 103 | Your gang's riverside walk, then halal roti on Charoen Krung 103 |
| BFSN | พาทุกคนกลับไปโต๊ะประจำที่ช่างชุ่ย มื้อเย็นนี้คุณเลี้ยง | Everyone back to your table at Chang Chui, dinner on you |
| BFSH | เลี้ยงทั้งแก๊งที่ร้านแถวเทเวศร์ ร้านที่จำเมนูคุณได้ | Feed the whole crew at the Thewet stall that knows your order |
| CDMN | เลี้ยงสมูทตี้สองคน แล้วเดินดูป๊อปอัปที่ทรู ดิจิทัล พาร์ค ที่กำลังดังอาทิตย์นี้ | Smoothies for two, wandering the True Digital Park pop-ups trending this week |
| CDMH | พาเพื่อนที่แบกหนักสุดไปพายเรือคลองลัดมะยมครั้งแรก | First paddle on Khlong Lat Mayom with the one who lifted most |
| CDSN | เลี้ยงของหวานสองคนที่ช่วยเยอะสุด ที่คาเฟ่แถวสุทธิสารที่เพิ่งเจอ | Dessert for your two best helpers at a Sutthisan café you found |
| CDSH | กาแฟสองแก้ว ได้ชิมขนมฝรั่งเก่าแก่ที่กุฎีจีนสักที | Coffee for two, finally trying the old cakes at Kudi Chin |
| CFMN | คอร์ตประจำ คุณเลี้ยง ตีแบดสามคนที่ศูนย์เยาวชนไทย-ญี่ปุ่น | Your court, your treat: badminton for three, Thai-Japanese Sports Centre |
| CFMH | ปั่นเส้นประจำเลียบคลองภาษีเจริญ มีเพื่อนที่ช่วยหนักสุดปั่นข้าง ๆ | Your route along Khlong Phasi Charoen by bike, one helper alongside |
| CFSN | เค้กสามที่ ที่คาเฟ่แถววังหินที่เก็บโต๊ะไว้ให้คุณเสมอ | Cake for three where the Wang Hin café saves you a table |
| CFSH | เลี้ยงก๋วยเตี๋ยวเรือสามคน ร้านประจำในซอยอนุสาวรีย์ชัยฯ | Boat noodles for three at your stall in the Victory Monument alley |

#### 🔑 Flat hunting. You test a neighbourhood by spending an afternoon there…

กำลังหาห้องใหม่ ลองใช้ชีวิตแถวนั้นสักบ่าย ด้วยการ…  
`eh-flat-hunt` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | แวะไปวิ่งกับรันคลับที่ไม่รู้จักใครเลย แถวสถานีกลางกรุงเทพอภิวัฒน์ | Drop into a run club of strangers by Krung Thep Aphiwat |
| BDMH | ไปทัวร์ตลาดเก่าริมคลองหัวตะเข้กับกลุ่ม | Join a group tour of Hua Takhe's old canal market |
| BDSN | เดินงานแฟร์คนแน่นที่ไบเทค แล้วกินมื้อเย็นร้านที่เพิ่งเห็นระหว่างทาง | A busy fair at BITEC, then dinner somewhere you just spotted |
| BDSH | กินไล่ร้านแถวรามคำแหงกับโต๊ะใหญ่ สุ่มเข้าร้านไปเรื่อย ๆ | A big Table eating round Ramkhamhaeng's stalls, picked at random |
| BFMN | พาแก๊งแบดไปลองคอร์ตแถวรามอินทรา ดูว่าย้ายนัดวันอังคารมาได้ไหม | Your crew tests a badminton court off Ram Inthra. Tuesdays could move |
| BFMH | แก๊งขาเดินตลาดตามมาด้วย เดินตลาดใหม่ดอนเมืองกัน | Your gang tags along for the market walk, Talat Mai Don Mueang |
| BFSN | มื้อเย็นวันศุกร์ของแก๊ง ย้ายมาลองที่รูฟท็อปย่านห้วยขวาง | Your crew's Friday dinner, tried out on a Huai Khwang rooftop |
| BFSH | พาแก๊งไปกินสตรีทฟู้ดแฟลตดินแดง ดูว่ามาทุกอาทิตย์ได้ไหม | Your gang eats the Din Daeng flats' stalls. Weekly material? |
| CDMN | เดินสำรวจทุกคาเฟ่ระหว่างห้องกับบีทีเอสพระโขนง | Explore every café between the flat and Phra Khanong BTS |
| CDMH | เดินไปตลาดวังหลัง ขาไปขากลับเลือกซอยไม่ซ้ำกัน | Walk to Wang Lang Market, a different soi each way |
| CDSN | นั่งทั้งบ่ายในคาเฟ่อารีย์ที่เพิ่งเจอ ดูชีวิตบนถนน | An afternoon in an Ari café you just found, watching the street |
| CDSH | กินข้าวเที่ยงร้านเก่าไม่มีป้ายบนถนนประชาอุทิศ คุยกับเจ้าของร้าน | Lunch in an unmarked old shophouse on Pracha Uthit, the owner chatting |
| CFMN | ย้ายการออกกำลังกายประจำวันมาที่ยิมในแฟชั่นไอส์แลนด์ จับเวลาเดินกลับห้อง | Your daily workout at a Fashion Island gym, timing the walk home |
| CFMH | ลองเดินชมพระอาทิตย์ตกแบบที่ทำทุกเย็น จากห้องไปริมน้ำวัดอรุณ | Test the sunset walk you take every evening: flat to Wat Arun |
| CFSN | ลองย้ายช่วงอ่านหนังสือวันเสาร์มาที่คาเฟ่หนังสือแถวสุรวงศ์ | Your Saturday reading ritual, tried at a Surawong book café |
| CFSH | สั่งข้าวขาหมูจานประจำที่ตลาดนัดปัฐวิกรณ์ จานนี้แหละตัดสินว่าจะเอาห้องไหม | Your order at Pattavikorn Market, khao kha mu, decides the flat |

#### 📍 Three months in the new flat and still no regular spot. Where do you try?

ย้ายมาสามเดือนแล้ว ยังไม่มีร้านประจำสักที คุณไปลองที่ไหน?  
`eh-new-regular` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | คืนนี้ลองคลาสเต้นในทองหล่อ ที่ไม่มีใครรู้จักสักคน | Tonight, a Thonglor dance class nobody you know goes to |
| BDMH | เดินทัวร์กับกลุ่มในตรอกตึกแถวเก่าย่านป้อมปราบ | A group walking tour of Pom Prap's old shophouse lanes |
| BDSN | โต๊ะยาวที่คาเฟ่ไหนก็ได้ที่เพิ่งเปิดอาทิตย์นี้แถวพระราม 9 | A long table at whatever café opened this week on Rama 9 |
| BDSH | ร้านซีฟู้ดคนแน่นริมน้ำพระราม 3 ที่คนขับแท็กซี่แนะนำมา | A crowded Rama III seafood shop, a tip from your taxi driver |
| BFMN | เลือกรันคลับเดียวที่เบญจกิติ ไปทุกวันอังคารจนทุกคนจำชื่อได้ | One run club at Benjakitti every Tuesday until they know your name |
| BFMH | เข้ากลุ่มเดินกลุ่มเดียวรอบวัดเบญจมบพิตร ไปทุกวันอาทิตย์ไม่มีขาด | Join one walking group round the Marble Temple, every Sunday without fail |
| BFSN | เข้าโต๊ะประจำที่คึกคัก เจอกันทุกวันพฤหัสที่คาเฟ่ในไอคอนสยาม | Join a busy Regular Table, Thursdays at an ICONSIAM café |
| BFSH | ยึดร้านข้าวคนแน่นร้านเดียวในประตูน้ำทุกวันศุกร์ จนป้า ๆ โบกมือทัก | One busy Pratunam rice shop every Friday, until the aunties wave |
| CDMN | ปั่นคนเดียวไม่ซ้ำเส้นทุกสุดสัปดาห์ คราวนี้เลียบคลองแสนแสบไปคาเฟ่ | A different solo ride each weekend, Saen Saep path to a café |
| CDMH | เดินเล่นตามซอยเก่ารอบวัดไทร อยากรู้ว่ามีอะไรบ้าง | Wander the old lanes round Wat Sai, curious what's there |
| CDSN | ภารกิจล่าคาเฟ่ยังไม่จบ คราวนี้มุมเงียบ ๆ ในเดอะ แจม แฟคทอรี่ | The café hunt goes on: a quiet corner at The Jam Factory |
| CDSH | ได้ไปกินซีฟู้ดช้า ๆ ริมชายฝั่งเดียวของกรุงเทพฯ ที่บางขุนเทียนสักที | Finally, slow seafood on Bangkok's only coast at Bang Khun Thian |
| CFMN | เลือกสตูดิโอโยคะร้านเดียวในสาทร ไปทุกวันพุธจนครูจำเสื่อคุณได้ | One Sathon yoga studio, Wednesdays, until the teacher remembers your mat |
| CFMH | เดินริมคลองแถวบางบอนทุกเย็น พร้อมรับการโบกมือจากแม่ค้าผลไม้ | Bang Bon canal walk every evening, the fruit seller's wave included |
| CFSN | คาเฟ่ร้านเดียวแถวอุดมสุข มุมเดิม ทุกเช้าวันอาทิตย์ | One Udom Suk café, the same corner seat, every Sunday morning |
| CFSH | ร้านก๋วยเตี๋ยวร้านเดียวแถววังทองหลาง ไปทุกคืน ชามมาเองไม่ต้องสั่ง | One Wang Thonglang noodle stall, every night, bowl ready without asking |

#### 🧳 Your parents come to stay for a whole week. The day they love most:

พ่อแม่มาค้างด้วยทั้งอาทิตย์ วันที่ท่านชอบที่สุดคือ…  
`eh-parents-week` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านไปซาฟารีเวิลด์ครั้งแรก เดินดูโชว์ต่อโชว์ | The whole family's first Safari World, walking show to show |
| BDMH | พิพิธภัณฑ์เรือพระราชพิธี แล้วทั้งบ้านเดินสำรวจตรอกริมคลอง | Royal Barges museum, then the whole family exploring the canal lanes |
| BDSN | ทั้งบ้านไปฟู้ดฮอลล์สยามพารากอนที่ใคร ๆ ก็โพสต์ | The whole family at the Siam Paragon food hall everyone's posting |
| BDSH | ไปกับญาติ ๆ ที่อยู่กรุงเทพฯ กินแกงฮาลาลร้านย่านบางลำพูที่มีคนโพสต์ไว้ | The Bangkok cousins, halal curry at a Bang Lamphu shop someone posted |
| BFMN | โบว์ลิ่งที่ซีคอนสแควร์ กิจกรรมประจำของบ้านทุกครั้งที่มา | Bowling at Seacon Square, the family's thing every visit |
| BFMH | ตลาดนัดจตุจักรอีกรอบ ทั้งบ้านเดินกันจนเที่ยง | Chatuchak Weekend Market again, the whole family walking until lunch |
| BFSN | มื้อเย็นที่ร้านโปรดของครอบครัวในเอ็มสเฟียร์ ทุกคนนั่งล้อมโต๊ะเดียว | Dinner at the family's favourite EmSphere restaurant, everyone round one table |
| BFSH | ซีฟู้ดมื้อใหญ่ประจำปีของทั้งบ้าน ที่บางขุนเทียน | The whole family's yearly seafood feast at Bang Khun Thian |
| CDMN | แค่สามคน ค่อย ๆ เดินสำรวจแกลเลอรีใน BACC | Just the three of you, slowly exploring the BACC galleries |
| CDMH | สามคนเดินลัดเลาะตรอกริมคลองบางกอกใหญ่ที่ซ่อนอยู่ | The three of you walking Khlong Bangkok Yai's hidden canal lanes |
| CDSN | เค้กสามชิ้นที่คาเฟ่สวนแถวพร้อมพงษ์ ที่เพื่อนบอกว่าห้ามพลาด | Cake for three, a Phrom Phong garden café a friend swears by |
| CDSH | มื้อเที่ยงเงียบ ๆ สามคน ร้านไม่มีป้ายบนถนนทรงวาด | Quiet lunch for three at a Song Wat shop with no signboard |
| CFMN | เดินรอบสวนเบญจสิริตอนเย็นทุกวันเหมือนเคย มีพ่อแม่เดินข้าง ๆ | Your daily evening lap of Benjasiri Park, parents beside you |
| CFMH | เดินรอบสวนสันติชัยปราการหกโมงเช้าเหมือนทุกวัน มีพ่อแม่เดินด้วย | The 6am Santichaiprakarn Park loop you always do, parents in tow |
| CFSN | เจ้าของคาเฟ่ย่านจรเข้บัวที่จำชื่อคุณได้ ได้เจอพ่อแม่คุณสักที | The Chorakhe Bua café owner who knows your name meets your parents |
| CFSH | ร้านข้าวขาหมูแถวตลาดสะพานควาย ยังไม่ทันสั่ง สามจานก็มาวางแล้ว | Saphan Khwai's khao kha mu stall, three plates out before you ask |

#### 📱 Your teenage cousin stays the weekend and is glued to their phone. You take them…

ลูกพี่ลูกน้องวัยรุ่นมาค้างสุดสัปดาห์ แต่ติดมือถือไม่วาง คุณพาไป…  
`eh-teen-cousin` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ญาติ ๆ ทั้งแก๊งเดินสำรวจวัน แบงค็อก หยิบมือถือแค่ตอนถ่ายรูป | All the cousins exploring One Bangkok, phones out only for photos |
| BDMH | ญาติ ๆ ทั้งแก๊งเดินดูพิพิธภัณฑ์กองทัพอากาศ ตื่นเต้นกับเครื่องบินทุกลำ | All the cousins wandering the Air Force Museum, curious about every plane |
| BDSN | ชวนเพื่อนน้องมาด้วย กินมื้อเที่ยงร้านที่กำลังดังในเทอร์มินอล 21 พระราม 3 | Their friends join, lunch somewhere trending at Terminal 21 Rama 3 |
| BDSH | ชวนเพื่อนน้องมาด้วย ตระเวนกินตลาดนัดเลียบด่วนตามที่เด็ก ๆ เจอในเน็ต | Their friends too, a Liab Duan stall crawl the kids found online |
| BFMN | แก๊งฟุตซอลวันเสาร์ย่านบางนา ให้น้องลงทีมเดียวกับคุณ | Your crew's Saturday futsal in Bang Na, the cousin on your team |
| BFMH | ปีนภูเขาทองกับทั้งบ้านเหมือนทุกครั้งที่มา ครบ 344 ขั้น | The family's Golden Mount climb, every visit, all 344 steps |
| BFSN | ดูหนังกับครอบครัวทุกวันอาทิตย์ที่สามย่านมิตรทาวน์ มือถือเก็บใส่กระเป๋า | Every Sunday, a family film at Samyan Mitrtown, phones in pockets |
| BFSH | มื้อเย็นทั้งบ้านที่ตลาดวงศกร แม่ค้าเรียกชื่อทุกคนได้หมด | Family dinner at Wongsakorn Market, the stall owner calling everyone by name |
| CDMN | แค่สองคน เดินบนพื้นกระจกมหานครครั้งแรก | Just you two, walking the MahaNakhon glass floor for the first time |
| CDMH | แค่สองคน เดินสำรวจสะพานไม้ในป่าชายเลนบางขุนเทียน | Just you two, exploring the Bang Khun Thian mangrove boardwalk |
| CDSN | ดูโชว์ท้องฟ้าจำลองที่เอกมัยสองคน ที่ที่ยังไม่เคยไปทั้งคู่ | The Ekkamai planetarium show for two, somewhere neither of you has been |
| CDSH | ขนมไทยสองที่ที่ตลาดนางเลิ้ง สุ่มเลือกเอาเลย | Thai sweets for two at Nang Loeng Market, picked at random |
| CFMN | พายคายัคสองลำที่บึงหนองบอน คนให้เช่าจำคุณได้ | Paddling two kayaks at Nong Bon, where the rental desk knows you |
| CFMH | ปั่นจักรยานเส้นประจำในเมืองเก่า แค่สองคน | Your route through the old town by bike, just you two |
| CFSN | เล่นบอร์ดเกมที่โต๊ะประจำในคาเฟ่ย่านสาทร แค่สองคน | Board games at your table in a Sathon café, just you two |
| CFSH | สองถ้วยที่ร้านขนมแถวสะพานขาว ร้านที่คุณกินมาตั้งแต่สมัยเรียน | Two bowls at the Saphan Khao dessert shop you've loved since school |

#### 🛋️ A friend from abroad sleeps on your sofa for a week. How does their week get planned?

เพื่อนจากต่างประเทศมานอนโซฟาบ้านคุณหนึ่งอาทิตย์ ทั้งอาทิตย์วางแผนกันยังไง?  
`eh-houseguest-week` · context: friends · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | ไม่วางแผน ทักกลุ่มเอา แล้วไปเต้นร้านที่เพิ่งเปิดแถวหัวหมาก | No plan. Text the group, dance wherever just opened in Hua Mak |
| BDMH 🎲 | นึกขึ้นได้ก็ไปเลย ทั้งแก๊งเดินสำรวจริมคลองแถวหนองจอก | On a whim, the whole gang explores Nong Chok's canals on foot |
| BDSN 🎲 | ไม่จองอะไรไว้ กลุ่มเจอป๊อปอัปร้านไหนแถววัดอรุณก็ไปกินที่นั่น | Nothing booked. Whatever pop-up dinner the group finds near Wat Arun |
| BDSH 🎲 | คืนนี้ใครว่างก็มา ไปเสี่ยงร้านฮาลาลแถวพระราม 3 ตามสัญชาตญาณ | Whoever's free tonight, a halal stall off Rama 3 on a hunch |
| BFMN 🎲 | เช้านั้นทักแก๊งประจำ ไปเล่นจานร่อนกันที่สนามมหาวิทยาลัยย่านลาดกระบัง | Ping your crew that morning: frisbee games on the Lat Krabang campus |
| BFMH 🗓️ | ลงชื่อให้ทุกคนล่วงหน้าหลายวัน พายเรือวันอาทิตย์กับแก๊งที่คลองลัดมะยมเหมือนทุกที | Signed up days ahead: your gang's Sunday paddle, Khlong Lat Mayom |
| BFSN 🎲 | ห้าโมงเย็นทักแก๊ง คืนนี้กินข้าวคาเฟ่ประจำถนนพระอาทิตย์ ใครว่างก็มา | Text your crew at five: Phra Athit café dinner, whoever's free |
| BFSH 🗓️ | จองโต๊ะซีฟู้ดร้านประจำของแก๊งริมถนนสุขสวัสดิ์ไว้ล่วงหน้าหนึ่งอาทิตย์ | Your gang's Suk Sawat seafood table, booked a week ahead |
| CDMN 🎲 | ตัดสินใจตอนกินข้าวเช้า ออกไปล่าคาเฟ่ริมน้ำพระราม 8 กันสองคน | Café hunting for two on the Rama VIII riverside, decided over breakfast |
| CDMH 🗓️ | วางเส้นทางไว้หลายวันก่อน เดินเลียบคลองบางหลวงที่ทั้งสองคนยังไม่รู้จัก | Mapped days ahead: a Khlong Bang Luang walk neither of you knows |
| CDSN 🎲 | ตัดสินใจนาทีสุดท้าย คว้าที่นั่งสองที่ฟังทอล์กในแกลเลอรีย่านเจริญกรุงที่เพิ่งเห็นโพสต์ | Last minute: two seats at a Charoenkrung gallery talk you just spotted |
| CDSH 🗓️ | หาไว้ตั้งแต่หลายอาทิตย์ก่อน มื้อเที่ยงสองคนที่ร้านเก่าริมคลองแถววัดหนองแขม | Found weeks ahead: an old canal-side lunch for two, Wat Nong Khaem |
| CFMN 🗓️ | จองไว้ล่วงหน้า สองเสื่อในคลาสโยคะแถวพัฒนาการที่คุณไม่เคยขาด | Booked ahead: two mats at the Phatthanakan yoga class you never miss |
| CFMH 🗓️ | วางแผนไว้หลายวัน เดินรอบสวนลุมพินีเส้นประจำ คราวนี้สองคน | Planned for days: the Lumphini walk you always do, now for two |
| CFSN 🗓️ | วางแผนไว้สองบ่าย ที่คาเฟ่แถวบางมดที่เก็บโต๊ะไว้ให้คุณเสมอ | Two afternoons planned at the Bang Mot café that saves your table |
| CFSH 🗓️ | จองโต๊ะประจำสำหรับสองคน หันหน้าเข้าวัดอรุณ ไว้คืนสุดท้าย | Your table for two facing Wat Arun, booked for the last night |

#### 🛫 A friend has a long layover at Don Mueang and six hours in the city with you. Where do you go?

เพื่อนต่อเครื่องที่ดอนเมือง มีเวลาหกชั่วโมงในเมืองกับคุณ ไปไหนดี?  
`eh-layover` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนเพื่อนอีกหลายคนมาเจอ เดินสำรวจยูเนี่ยน มอลล์ทีละชั้น | More friends join you both, exploring Union Mall floor by floor |
| BDMH | ชวนเพื่อนหลายคนไปเดินสำรวจย่านเก่ารอบวัดหลักสี่ | Round up friends to explore Wat Lak Si's old neighbourhood |
| BDSN | มื้อเที่ยงต้อนรับยาว ๆ ที่คาเฟ่แถวเกษตรนวมินทร์ที่ใคร ๆ ก็โพสต์ | A long welcome lunch at that Kaset Nawamin café everyone keeps posting |
| BDSH | พาแก๊งไปกินก๋วยเตี๋ยวเรือร้านแถวตลาดใหม่ดอนเมืองที่เพิ่งเห็น | Boat noodles with the gang at a Don Mueang stall you spotted |
| BFMN | เตะฟุตซอลกับแก๊งแถวเกษตรฯ แมตช์ที่เพื่อนขอทุกครั้งที่มา | Futsal with your crew by Kasetsart, the match they always ask for |
| BFMH | เดินเส้นเมืองเก่าประจำของแก๊ง ป้อมพระสุเมรุถึงเสาชิงช้า | Your gang's old-town loop, Phra Sumen Fort to the Giant Swing |
| BFSN | บรันช์กับแก๊งที่คาเฟ่สวนใกล้สนามบิน ทุกครั้งที่เพื่อนแวะต่อเครื่อง | Brunch with your crew at the airport garden café, every layover |
| BFSH | ร้านข้าวมันไก่ประจำของแก๊งแถวตลาดสะพานใหม่ เบียดกันนั่งโต๊ะเดียว | Your crew's khao man gai shop by Saphan Mai Market, one table |
| CDMN | แค่สองคน เดินล่าแกดเจ็ตไล่ทีละชั้นในไอทีสแควร์ | Just you two, hunting gadgets floor by floor at IT Square |
| CDMH | สองคนเดินชมวัดพระศรีมหาธาตุ บางเขน เป็นครั้งแรก | A first walk for two round Wat Phra Si Mahathat, Bang Khen |
| CDSN | คาเฟ่เงียบ ๆ แถวอนุสาวรีย์ชัยฯ ที่เพิ่งเจอ นั่งคุยกันเป็นชั่วโมง | A quiet Victory Monument café you just found, talking for hours |
| CDSH | มื้อเที่ยงช้า ๆ สองคน ร้านเก่าไม่มีป้ายริมคลองย่านสายไหม | Slow lunch for two at an unmarked canal-side shop in Sai Mai |
| CFMN | ปั่นจักรยานรอบสวนรถไฟ เส้นที่สองคนปั่นประจำ | Cycle the Rot Fai Park loop you two always ride |
| CFMH | เดินเลียบคลองเปรมประชากร เส้นที่สองคนเดินทุกครั้งที่เพื่อนมา | Khlong Prem Prachakon on foot, the walk you two do every visit |
| CFSN | มุมประจำในคาเฟ่แถวบางซื่อ นั่งคุยกันกับลาเต้เย็น | Your corner of a Bang Sue café, chatting over iced lattes |
| CFSH | ข้าวขาหมูสองจานที่ร้านประจำบนถนนแจ้งวัฒนะ | Two plates of khao kha mu at your stall on Chaeng Watthana |

#### 🏡 Friends from back home are in Bangkok, and you're hosting dinner for eight. Where?

เพื่อนจากบ้านเกิดมาเที่ยวกรุงเทพฯ คุณเป็นเจ้าภาพมื้อเย็นแปดคน พาไปไหน?  
`eh-hometown-dinner` · context: party · audience: newcomer, international

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแปดคนเดินสำรวจเอเชียทีคทีละร้าน เพื่อนคนอื่นตามมาสมทบทีหลัง | All eight exploring Asiatique stall to stall, more friends joining later |
| BDMH | ทั้งแปดคนเดินกินเยาวราชตอนค่ำ ร้านไหนกลิ่นหอมก็เข้า | All eight wandering Yaowarat after dark, following whatever smells good |
| BDSN | โต๊ะยาวแปดคนที่ร้านไหนก็ได้ที่เพิ่งเปิดอาทิตย์นี้ในเอ็มควอเทียร์ | Long table for eight at whatever opened this week in EmQuartier |
| BDSH | ซีฟู้ดโต๊ะใหญ่เสียงดังแปดคนแถวอุดมสุข ร้านที่มีคนแนะนำมา | Noisy seafood for eight in Udom Suk, a place someone recommended |
| BFMN | กินมื้อเย็นแล้วพาทั้งแปดคนไปเต้นที่ร้านประจำย่าน RCA | Dinner, then dancing with all eight at your spot on RCA |
| BFMH | พาทั้งแปดคนเดินปากคลองตลาดตอนกลางคืน ธรรมเนียมทุกครั้งที่คุณเป็นเจ้าภาพ | All eight on the Pak Khlong Talat night walk, your hosting ritual |
| BFSN | โต๊ะประจำริมน้ำพระราม 3 ใครอยากมาสมทบก็มา | Your table on the Rama III riverside, plus whoever turns up |
| BFSH | ทั้งแปดคนที่ร้านซีฟู้ดในตลาดน้อย ร้านที่จำเมนูคุณได้ | All eight at the Talat Noi seafood shop that knows your order |
| CDMN | มื้อเย็นเงียบ ๆ แล้วเดินเล่นบนสวนลอยฟ้าเจ้าพระยาครั้งแรก | Quiet dinner, then a first stroll on the Chao Phraya Sky Park |
| CDMH | มื้อเย็นเงียบ ๆ แล้วเดินสำรวจตรอกเลียบคลองโอ่งอ่าง | A quiet dinner, then exploring the lanes along Khlong Ong Ang |
| CDSN | ห้องส่วนตัวเงียบ ๆ ที่ร้านย่านสีลมที่อยากลองมานาน | A quiet private room at a Silom restaurant you've meant to try |
| CDSH | ได้นั่งโต๊ะริมน้ำเงียบ ๆ ที่ร้านเก่าบนถนนเจริญนครสักที | Finally, a quiet riverside table at that old Charoen Nakhon shop |
| CFMN | โบว์ลิ่งสบาย ๆ ที่เลนประจำในซีคอนสแควร์ แล้วขึ้นไปกินมื้อเย็นชั้นบน | Calm bowling at Seacon Square in your lane, then dinner upstairs |
| CFMH | มื้อเย็นแล้วเดินเลียบคลองแสนแสบสบาย ๆ เส้นที่เดินประจำ | Calm Saen Saep canal walk after dinner, the one you always do |
| CFSN | มื้อเย็นในห้องด้านหลังเงียบ ๆ ที่คาเฟ่ประจำแถวสุทธิสารเก็บไว้ให้เสมอ | Dinner in the quiet back room your Sutthisan café always saves |
| CFSH | มื้อเย็นรสบ้าน ๆ เงียบ ๆ ร้านแถววัดหงส์ฯ ที่คุณรักมาหลายปี | Quiet home-style dinner at the Wat Hong shop you've loved for years |

#### 🏢 Your office just moved across town. The first lunch-break adventure in the new area:

ออฟฟิศเพิ่งย้ายไปอีกฝั่งเมือง ภารกิจพักเที่ยงครั้งแรกในย่านใหม่คือ…  
`eh-office-move` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งทีมเดินสำรวจทรู ดิจิทัล พาร์ค แต่ละคนลองร้านไม่ซ้ำกัน | The whole team exploring True Digital Park, a different lunch each |
| BDMH | ทั้งทีมเดินสำรวจซอยเก่าริมน้ำแถววัดยานนาวา ร้านไหนน่ากินก็เข้า | The team explores Wat Yannawa's old riverside sois, lunch on a hunch |
| BDSN | มื้อเที่ยงยาว ๆ ทั้งทีม ที่คาเฟ่แถวอ่อนนุชที่มีคนแนะนำมา | A long team lunch at an On Nut café someone recommended |
| BDSH | ทั้งทีมหลงในตลาดคลองเตย สุ่มกินร้านไปเรื่อย ๆ | The whole team lost in Khlong Toei Market, eating at random stalls |
| BFMN | ฟุตซอลพักเที่ยงของทีมยังเตะกันเหมือนเดิม ย้ายมาสนามแถวพระราม 9 | The team's lunchtime futsal still happens, now off Rama 9 |
| BFMH | กลับมาเดินตลาดตอนพักเที่ยงกับทีมเหมือนเดิม คราวนี้ที่ประตูน้ำ | Back to the team's lunchtime market walk, Pratunam this time |
| BFSN | มื้อเที่ยงวันศุกร์ประจำของทั้งทีม ย้ายมาที่ฟู้ดคอร์ตเทอร์มินอล 21 | The whole team's Friday ritual moves to Terminal 21's food court |
| BFSH | ร้านข้าวในตึกแถวย่านบางโพ กลายเป็นโต๊ะประจำทุกวันของทีม | A Bang Pho shophouse rice shop, the team's daily table now |
| CDMN | เดินสวนคลองช่องนนทรีกับเพื่อนร่วมงานหนึ่งคน ตามหาคาเฟ่ | Walk Chong Nonsi Canal Park with one coworker, hunting a café |
| CDMH | เดินชมบ้านไม้ในพิพิธภัณฑ์ชาวบางกอกครั้งแรก กับเพื่อนร่วมงานหนึ่งคน | A first wander round the Bangkokian Museum's wooden houses with one coworker |
| CDSN | สลัดสองชามแถวศูนย์วัฒนธรรม ร้านที่กำลังดังอาทิตย์นี้ | Salad bowls for two at the Cultural Centre spot trending this week |
| CDSH | ไปกับเพื่อนร่วมงานหนึ่งคน ได้ลองข้าวหมกบ้านครัวที่ใคร ๆ พูดถึงสักที | One coworker, finally trying the Ban Khrua khao mok everyone mentions |
| CFMN | วิ่งตอนพักเที่ยงสองคนทุกวันเหมือนเดิม ตอนนี้วนรอบอุทยาน 100 ปี จุฬาฯ | The daily lunchtime run for two, now round Chula Centenary Park |
| CFMH | เดินตอนพักเที่ยงสองคนเหมือนทุกวัน คราวนี้รอบวัดเบญจมบพิตร | The lunchtime walk you two always take, now round the Marble Temple |
| CFSN | มุมประจำกับบัดดี้มื้อเที่ยง ย้ายมาอยู่คาเฟ่แถวรัชดา | Your corner and your lunch buddy, moved to a Ratchada café |
| CFSH | ร้านข้าวขาหมูเก่าริมถนนสุขสวัสดิ์ สองจานมาเองไม่ต้องสั่ง | An old Suk Sawat khao kha mu shop, two plates without asking |

#### 🛗 You keep chatting with the same friendly neighbour in your building's lift. You finally suggest meeting up at…

คุณคุยกับเพื่อนบ้านคนเดิมในลิฟต์บ่อยจนสนิท ในที่สุดคุณก็ชวนไปเจอกันที่…  
`eh-neighbour` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | คนในตึกครึ่งตึกไปเต้นคอนเสิร์ตที่บางกอกอารีนา ตามที่มีคนโพสต์ชวน | Half the building dancing at a Bangkok Arena gig someone posted |
| BDMH | ชวนเพื่อนบ้านอีกหลายคนเดินสำรวจซอยร้านผ้าในพาหุรัด | A group walk exploring Phahurat's fabric lanes with a few neighbours |
| BDSN | ไปโต๊ะที่คาเฟ่ในเดอะ พรอมานาด เพื่อนบ้านกับคนแปลกหน้าอีกไม่กี่คน | A Table at a Promenade café, the neighbour plus a few strangers |
| BDSH | เข้าโต๊ะคึกคัก ตระเวนล่าของกินในตลาดนัดปัฐวิกรณ์ด้วยกัน | A busy Table hunting through the Pattavikorn food stalls together |
| BFMN | แก๊งฟุตซอลประจำสัปดาห์ย่านทุ่งครุ ให้เพื่อนบ้านลงทีมเดียวกัน | Your crew's weekly futsal in Thung Khru, the neighbour on your team |
| BFMH | เดินตลาดโชคชัย 4 กับแก๊งทุกวันเสาร์ ชวนเพื่อนบ้านไปด้วย | Your gang's Saturday lap of Chokchai 4 market, the neighbour along |
| BFSN | เพิ่มอีกที่ในมื้อเย็นของโต๊ะประจำ ที่คาเฟ่คนเยอะแถวบางซื่อ | One more seat at your Regular Table's dinner, busy Bang Sue café |
| BFSH | ร้านก๋วยเตี๋ยวคนแน่นแถวบางบอน เจ้าของร้านจำชื่อคุณได้ มีเพื่อนบ้านนั่งข้าง ๆ | Crowded Bang Bon noodles, the owner knows your name, neighbour beside you |
| CDMN | สองคนเดินสำรวจทางริมคลองลาดกระบัง ไปจบที่คาเฟ่ | You two exploring Lat Krabang's canal path, ending at a café |
| CDMH | สองคนเดินผ่านบ้านริมคลองสะพานสูงครั้งแรก | A first walk for two past the Saphan Sung canal homes |
| CDSN | กาแฟสองแก้วที่คาเฟ่แถวบางกะปิที่ยังไม่มีใครเคยลอง | Coffee for two at a Bang Kapi café neither has tried |
| CDSH | ก๋วยเตี๋ยวฮาลาลสองชาม ร้านที่หลบมุมอยู่ในตลาดมีนบุรี | Halal noodles for two, round a corner in Min Buri market |
| CFMN | คอร์ตแบดประจำในสวนหนองจอก ตีกันสองคน | Your court at Nong Chok Park, badminton for two |
| CFMH | เส้นเดินวันอาทิตย์ประจำรอบวัดราชโอรสาราม คราวนี้เดินสองคน | Your walking route round Wat Ratchaorasaram every Sunday, now for two |
| CFSN | มุมประจำในคาเฟ่แถวนวมินทร์ คราวนี้นั่งกันสองคน | Your corner at a Nawamin café, now a table for two |
| CFSH | ข้าวมันไก่สองจานร้านแถววัดยานนาวา มาวางก่อนสั่งด้วยซ้ำ | Two chicken rice plates by Wat Yannawa, served before you ask |

#### 🧓 An afternoon out with your grandparent, who walks slowly. Where do you go?

พาตายายออกไปเที่ยวช่วงบ่าย ท่านเดินช้า ไปไหนดี?  
`eh-grandparent-afternoon` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านเดินวนชมแกลเลอรีใน BACC ช้า ๆ ครั้งแรก | The whole family's first slow loop of the BACC galleries |
| BDMH | ทั้งบ้านเดินสำรวจตลาดน้ำตลิ่งชันช้า ๆ ตามจังหวะท่าน | The whole family exploring Taling Chan Floating Market at their pace |
| BDSN | มื้อเที่ยงยาว ๆ กับทั้งบ้าน ร้านในวัน แบงค็อกที่มีคนแนะนำมา | A long family lunch at a One Bangkok restaurant someone recommended |
| BDSH | ชวนญาติ ๆ มาด้วย กินซีฟู้ดริมถนนพระราม 2 ร้านที่เพื่อนบอกว่าห้ามพลาด | The cousins too, Rama 2 seafood a friend swears by |
| BFMN | ทุกวันอาทิตย์ ทั้งบ้านเดินช้า ๆ รอบห้างพาราไดซ์ พาร์ค | Every Sunday, the whole family's slow lap of Paradise Park mall |
| BFMH | ทั้งบ้านเดินชมสวนไม้ดอกทวีวัฒนาช้า ๆ เหมือนทุกปี | The family's yearly wander through the Thawi Watthana flower farms |
| BFSN | ทุกคนนั่งล้อมโต๊ะประจำที่คาเฟ่ในศูนย์ประชุมสิริกิติ์ | Everyone round your table at a café in the Queen Sirikit Centre |
| BFSH | มื้อเที่ยงครอบครัวที่ร้านฮาลาลซอยเจริญกรุง 103 ร้านที่ท่านเลือกทุกครั้ง | Family lunch at the halal Charoen Krung 103 shop they always pick |
| CDMN | เวิร์กช็อปลงมือทำสองคนที่ Warehouse 30 ให้เขาได้ลองอะไรแปลกใหม่ | A hands-on workshop for two at Warehouse 30, something different for them |
| CDMH | ได้พาท่านเดินเล่นสั้น ๆ รอบสนามหญ้าริมน้ำสวนสันติชัยปราการสักที | Finally, a short stroll for two round Santichaiprakarn Park's riverside lawn |
| CDSN | จิบชาสองคนที่คาเฟ่ริมน้ำเชิงสะพานพระราม 8 ที่เพิ่งเจอ | Tea for two at a Rama VIII riverside café you just found |
| CDSH | ก๋วยเตี๋ยวสูตรเก่าสองชาม ร้านไม่มีป้ายในย่านแพร่งภูธร | Old-recipe noodles for two at a Phraeng Phuthon shop with no signboard |
| CFMN | เดินรอบสั้น ๆ ในสวนสันติภาพแบบที่ทำทุกครั้ง ควงแขนกันสองคน | The short Santiphap Park lap you two always do, arm in arm |
| CFMH | เดินตลาดดอกไม้เทเวศร์ช้า ๆ สองคน เส้นที่เดินประจำ | A slow Thewet flower-market walk for two, the one you always do |
| CFSN | โต๊ะเงียบ ๆ ตัวโปรดของท่านในคาเฟ่ประจำที่เอสพลานาด รัชดา ติดลิฟต์เลย | Their favourite quiet table at your Esplanade café, right by the lift |
| CFSH | ขนมหวานสองถ้วยที่ร้านแถวบางลำพูที่ท่านยังชอบอยู่ | Two bowls at the Bang Lamphu dessert shop they still love |

#### 🚧 Your usual café shuts for a month of repairs. Where do you go instead?

คาเฟ่ประจำปิดรีโนเวตหนึ่งเดือน ช่วงนี้ไปนั่งที่ไหนแทน?  
`er-cafe-closed` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ปั่นจักรยานไปคาเฟ่คนแน่นในทรู ดิจิทัล พาร์ค ที่ใคร ๆ ก็โพสต์ | Cycle to True Digital Park's buzzing café everyone keeps posting |
| BDMH | ตามหาเคาน์เตอร์กาแฟในตึกแถวเก่า ริมคลองโอ่งอ่างที่คึกคัก | Hunting a shophouse coffee counter along busy Khlong Ong Ang |
| BDSN | เปิดแล็ปท็อปในคาเฟ่คนแน่นที่สามย่านมิตรทาวน์ ร้านที่เพื่อนเชียร์สุด ๆ | Laptop open in a packed Samyan Mitrtown café a friend swears by |
| BDSH | นั่งโต๊ะหินอ่อนร่วมกับคนแปลกหน้า ในร้านโกปี้ย่านทรงวาด | Sharing a marble table with strangers at a Song Wat kopi shop |
| BFMN | เพิ่มคลาสเต้นตอนเช้ากับแก๊งเดิม ที่สตูดิโอย่านลาดพร้าว | Extra morning dance classes with your crew at a Lat Phrao studio |
| BFMH | เดินเล่นตลาดสะพานควายที่คึกคัก ป้า ๆ รินกาแฟรอไว้แล้ว | Strolling busy Saphan Khwai market, the aunties already pouring your coffee |
| BFSN | ฟู้ดฮอลล์ในห้างเอ็มโพเรียมที่คนเยอะ พนักงานจำเมนูคุณได้ | The busy Emporium mall food hall, where staff know your order |
| BFSH | ร้านโกปี้ประตูน้ำที่คนพลุกพล่าน ยังไม่ทันสั่งก็ชงมาให้ | A busy Pratunam kopi stall that pours yours before you order |
| CDMN | เดินเลียบถนนริมคลองทวีวัฒนา ไปคาเฟ่ในสวนที่ไม่มีใครพูดถึง | Walk a Thawi Watthana canal road to a farm café nobody mentions |
| CDMH | เดินเลียบคลองบางกอกใหญ่ ไปร้านกาแฟริมน้ำที่ไม่มีป้ายชื่อ | Walking Khlong Bangkok Yai to an unmarked coffee stand by the water |
| CDSN | มีคนบอกต่อคาเฟ่เล็ก ๆ ในซอยอินทามระ ได้ที่นั่งมุมเดียวพอดี | A tip leads you to a tiny Inthamara café, one corner seat |
| CDSH | ในที่สุดก็ได้นั่งร้านกาแฟเก่าข้างวัดบางปะกอก | Finally sitting down at the old coffee stall by Wat Bang Pakok |
| CFMN | วิ่งเพิ่มอีกหลายรอบที่ลู่ในแคมปัสรามคำแหง ลู่ที่วิ่งทุกเช้า | Extra laps on the Ramkhamhaeng campus track you run every morning |
| CFMH | เดินเล่นตลาดนางเลิ้ง ไปร้านกาแฟที่จำคุณได้ | Strolling Nang Loeng Market to the coffee stall that remembers you |
| CFSN | กลับไปห้องสมุด TCDC โต๊ะริมหน้าต่างยังว่างอยู่ | Back to the TCDC library, the window desk still free |
| CFSH | โกปี้ร้านเก่าในตลาดบางขุนศรี เจ้าของร้านจำชื่อคุณได้ | Kopi at old Bang Khun Si market, the owner knows your name |

#### 🛍️ Your friends suggest the same mall again. Your counter-offer?

เพื่อน ๆ ชวนไปห้างเดิมอีกแล้ว คุณเสนออะไรแทน?  
`er-same-mall` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนทั้งแก๊งพายเรือคายัคครั้งแรกที่บึงหนองบอน | The whole gang's first try at kayaking on Nong Bon lake |
| BDMH | เช่าจักรยานให้ทุกคน ไปสำรวจตรอกริมคลองลัดมะยม | Rent bikes for everyone and explore the Khlong Lat Mayom lanes |
| BDSN | ทั้งแก๊งไปคาเฟ่บอร์ดเกมย่านบางแค ร้านที่เพื่อนคนหนึ่งเชียร์สุด ๆ | The gang at a Bang Khae board-game café a friend swears by |
| BDSH | อาหารฮาลาลริมทางซอยเจริญกรุง 103 ที่ใคร ๆ ก็โพสต์ไม่หยุด | Halal street food on Charoen Krung 103 that everyone keeps posting |
| BFMN | ตีพิกเคิลบอลที่คอร์ตพระโขนงของแก๊ง ที่จองกันมาหลายปี | Pickleball rallies on your gang's Phra Khanong court, booked for years |
| BFMH | เดินกินเยาวราชร้านต่อร้านกับแก๊ง แบบที่ทำมาตั้งแต่สมัยมหาลัย | Walking Yaowarat with the gang, stall by stall since uni |
| BFSN | คาราโอเกะห้องเดิมที่แก๊งจองทุกครั้ง ย่านบางนา | Karaoke in the room the gang always books in Bang Na |
| BFSH | ข้าวหน้าเป็ดทั้งแก๊งที่ตลาดพลู ไม่ต้องสั่งก็ยกมาให้ | Duck rice for the whole gang at Talat Phlu, served without asking |
| CDMN | ปั่นจักรยานเลียบคลองสะพานสูงกับเพื่อนสักคน แวะคาเฟ่ตามดวง | Cycling Saphan Sung's canal path with one friend, café on a hunch |
| CDMH | สำรวจซอยเก่าย่านดุสิตหลังวัดเบญจฯ กับเพื่อนสักคน | Explore the old Dusit lanes behind the Marble Temple with one friend |
| CDSN | แกลเลอรีเล็ก ๆ ย่านเจริญกรุงที่มีคนโพสต์ไว้ แล้วนั่งกาแฟกับเพื่อนสักคน | A small Charoenkrung gallery someone posted, then coffee with one friend |
| CDSH | มื้อเที่ยงสามคนที่ตลาดหัวตะเข้ ตามที่คนขับแท็กซี่แนะนำ | Lunch for three at Hua Takhe, a tip from the taxi driver |
| CFMN | ปั่นจักรยานรอบ สจล. เส้นที่สองคนปั่นทุกสุดสัปดาห์ แล้วกาแฟเย็น | The KMITL bike loop you two ride every weekend, iced coffee after |
| CFMH | เดินทุ่งนาหนองจอกกับเพื่อนสักคน ที่ยังชอบมาเดินด้วยกัน | The Nong Chok rice field walk you and one friend still love |
| CFSN | บอร์ดเกมสามคนที่โต๊ะประจำในคาเฟ่ย่านอ่อนนุช | Board games for three at your table in an On Nut café |
| CFSH | ก๋วยเตี๋ยวกับเพื่อนเก่าแถวบางยี่ขัน คุยกันเหมือนสมัยก่อน | Noodles with an old friend in Bang Yi Khan, like old times |

#### 🎒 Your old school friends, all still in Bangkok, finally pick a night. Where?

เพื่อนสมัยเรียนที่ยังอยู่กรุงเทพฯ กันครบ ในที่สุดก็นัดได้สักคืน เจอกันที่ไหนดี?  
`er-school-reunion` · context: friends · audience: local

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งห้องไปเล่นพาเดลที่คลับย่านบางนาที่ใคร ๆ ก็โพสต์ | Padel for the whole class at a Bang Na club everyone's posting |
| BDMH | ทั้งห้องเดินข้ามสะพานพระราม 8 ด้วยกันเสียที | The whole class crossing Rama VIII Bridge on foot, about time |
| BDSN | โต๊ะยาวทั้งห้องที่ร้านในเซ็นทรัล อีสต์วิลล์ที่ยังไม่มีใครลอง | A long class table at an EastVille mall restaurant nobody has tried |
| BDSH | ทั้งห้องไปร้านอาหารทะเลถนนสุขสวัสดิ์ที่เพื่อนคนหนึ่งไปเจอมา | The whole class at a Suk Sawat seafood shop a friend found |
| BFMN | ทั้งห้องเตะฟุตซอลแถวดินแดง แบ่งทีมเหมือนวันกีฬาสี | Whole class at futsal in Din Daeng, same teams as sports day |
| BFMH | ทุกคนเดินตลาดเก่ามีนบุรีอีกครั้ง เหมือนตอนสอบเสร็จ | Everyone walking Min Buri's old market again, like after exams |
| BFSN | ทั้งห้องไปคาเฟ่ดนตรีสดย่านลาดพร้าว ร้านที่รักกันมาตั้งแต่สมัยเรียน | The whole class at the Lat Phrao music café, loved since school |
| BFSH | ทั้งห้องกลับไปร้านหลังเลิกเรียนในตลาดสะพานควาย | The whole class back to the Saphan Khwai market after-school stalls |
| CDMN | เดินสำรวจร้านอินดี้ในลิโด้ คอนเน็คท์กับเพื่อนคนที่คิดถึงที่สุด | Exploring Lido Connect's indie shops with the one friend you miss most |
| CDMH | เดินซอยเก่าริมน้ำย่านคลองสานครั้งแรกกับเพื่อนสนิทสองคน | First walk through Khlong San's old riverside lanes with your two closest |
| CDSN | สามคนขึ้นรูฟท็อปย่านสาทรที่เพิ่งมีคนบอกต่อมา สั่งม็อกเทล | Three of you, mocktails at a Sathon rooftop someone just heard about |
| CDSH | ร้านแกงอินเดียในพาหุรัด เมนูที่ทั้งสองคนอ่านไม่ออก | A Phahurat curry house, a menu neither of you can read |
| CFMN | วิ่งรอบสวนเสรีไทยกับเพื่อนสมัยเรียน ที่ไม่เคยขาดสักครั้ง | The Seri Thai Park jog you and one school friend never skip |
| CFMH | กับเพื่อนสนิทสองคน เดินริมคลองผ่านเรือพระราชพิธี ทางที่เดินกันมาตั้งแต่เด็ก | Your two closest, the canal walk past the Royal Barges since childhood |
| CFSN | คาเฟ่ในอารีย์ที่ทั้งสองคนยังชอบ นั่งกันแค่สองคน | The Ari café you both still love, just two of you |
| CFSH | สองคนที่ร้านเก่าในตลาดสะพานใหม่ ร้านที่ยังจำคุณได้ | Two of you at the old Saphan Mai shop that remembers you |

#### 👋 A friend of a friend just moved to Bangkok and knows nobody. You invite them to…

เพื่อนของเพื่อนเพิ่งย้ายมากรุงเทพฯ และยังไม่รู้จักใคร คุณชวนเขาไป…  
`er-friend-of-friend` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | ปั่นจักรยานกับกลุ่มเลียบคลองลาดพร้าว ที่เจอในออนไลน์ | A group ride on the Khlong Lat Phrao path you found online |
| BDMH | เดินขึ้นภูเขาทองกับกลุ่มตอนพระอาทิตย์ตก ครั้งแรกของทั้งสองคน | Group walk up the Golden Mount at sunset, both first-timers |
| BDSN | โต๊ะมื้อเย็นกับคนแปลกหน้าหกคน ที่ร้านในยูเนี่ยน มอลล์ | A dinner Table with six strangers at a Union Mall spot |
| BDSH | ข้าวหมกฮาลาลกับกลุ่มใหญ่ ที่ร้านไม่มีป้ายในบ้านครัว | Halal khao mok for a big group, an unmarked Ban Khrua shop |
| BFMN | วิ่งตอนเย็นรอบเบญจกิติกับแก๊งประจำ คนมาใหม่ต้อนรับเสมอ | Your crew's evening run round Benjakitti, newcomers always welcome |
| BFMH | เดินตรอกตลาดน้อยตอนเย็นกับแก๊งประจำ ให้เขาเดินตรงกลาง | Your crew's evening walk through Talat Noi's lanes, them in the middle |
| BFSN | คืนแจ๊สที่บราวน์ชูการ์ แนะนำเขาให้ขาประจำทุกคนรู้จัก | Jazz night at Brown Sugar, introducing them to all the regulars |
| BFSH | โต๊ะประจำที่ตลาดวงศกรอีกครั้ง ทุกคนเบียดกันนั่ง | Your table at Wongsakorn Market again, everyone squeezed in |
| CDMN | แค่สองคน เดินสำรวจตรอกริมคลองพระโขนงและภาพสตรีทอาร์ต | Just the two of you exploring Phra Khanong's canal lanes and murals |
| CDMH | สองคนเดินเล่นกุฎีจีนตอนพลบค่ำ อยากรู้จักย่านนี้ทั้งคู่ | Two of you wandering Kudi Chin at dusk, both curious |
| CDSN | สองที่นั่งที่คาเฟ่ริมน้ำใกล้เอเชียทีค เลือกตามสัญชาตญาณ | Two seats at a riverside café near Asiatique, picked on a hunch |
| CDSH | มื้อเย็นช้า ๆ สองคนที่ร้านเก่าแถวเทเวศร์ ที่มีคนแนะนำมา | Slow dinner for two at an old Thewet shop someone recommended |
| CFMN | เดินเส้นเดิมตอนเย็นในสวนคลองช่องนนทรี คราวนี้มีสองคน | The same evening loop of Chong Nonsi Canal Park, now for two |
| CFMH | เดินเล่นตอนเย็นสองคนรอบวัดพระศรีมหาธาตุ ป้า ๆ โบกมือทักทาย | Your evening stroll for two round Wat Phra Si Mahathat, aunties waving |
| CFSN | สองคนที่คาเฟ่ถนนเจริญนครที่จำเมนูคุณได้ | Two of you at the Charoen Nakhon café that knows your order |
| CFSH | มื้อเย็นสองคนที่ร้านเก่าแถวสุขสวัสดิ์ เจ้าของทักชื่อคุณ | Dinner for two at the old Suk Sawat shop, greeted by name |

#### 🎊 A coworker just got promoted. The team celebrates at…

เพื่อนร่วมงานเพิ่งได้เลื่อนตำแหน่ง ทีมไปฉลองกันที่…  
`er-promotion` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งทีมไปเต้นที่คลับบนถนนข้าวสารที่ยังไม่มีใครรู้จัก | The whole team dancing at a Khao San club nobody knows |
| BDMH | ทั้งทีมปั่นจักรยานในสวนบางมด เส้นทางที่ยังไม่มีใครรู้จัก | The whole team cycling Bang Mot's orchards, a route nobody knows |
| BDSN | โต๊ะยาวริมแม่น้ำย่านคลองสานที่ทีมเพิ่งได้ยินมา | A long riverside table in Khlong San the team just heard about |
| BDSH | ทั้งทีมกินเลี้ยงที่ตลาดใหม่ดอนเมือง สูตรเก่าที่ยังไม่มีใครลอง | A team feast at Talat Mai Don Mueang, old recipes nobody's tried |
| BFMN | โบว์ลิ่งอีกรอบที่เดอะมอลล์บางกะปิ ทั้งทีมเชียร์อยู่เลนเดียว | Bowling again at The Mall Bang Kapi, the team on one lane |
| BFMH | ทั้งทีมเดินย่านบางรักเก่า ไปร้านข้าวหน้าเป็ดร้านโปรด | The team walking old Bang Rak to its favourite duck rice shop |
| BFSN | กล่าวอวยพรกับม็อกเทลที่ร้านย่านเอกมัยที่ทีมจองทุกครั้ง | Speeches over mocktails at the Ekkamai spot the team always books |
| BFSH | มื้อเย็นปลาเผาที่ตลาดนัดเลียบด่วน ธรรมเนียมของทีมทุกสิ้นเดือน | Grilled fish dinner at Liab Duan market, the team's end-of-month ritual |
| CDMN | แค่คุณกับเพื่อนที่ได้เลื่อนตำแหน่ง เดินดูงานเปิดแกลเลอรีย่านเจริญกรุง | Just you and the promoted coworker, walking a Charoenkrung gallery opening |
| CDMH | สองคนได้ไปเดินสำรวจตรอกเก่าแพร่งภูธรเสียที | The two of you finally exploring Phraeng Phuthon's old lanes |
| CDSN | เค้กวีแกนสองที่แถวโชคชัย 4 ร้านที่เพื่อนการันตี | Vegan cake for two near Chokchai 4, a friend swears by it |
| CDSH | มื้อเย็นสองคนที่ร้านตึกแถวย่านสามเสน ที่ตั้งใจจะลองมานาน | Dinner for two at a Samsen shophouse you keep meaning to try |
| CFMN | วิ่งรอบลุมพินี แค่คุณกับเพื่อนร่วมงาน เหมือนทุกวันศุกร์ | Lumphini laps, just you and the coworker, like every Friday |
| CFMH | เดินเลียบคลองอ่อนนุช เส้นที่สองคนเดินกันทุกเย็น | The On Nut canal walk you two take every evening |
| CFSN | เค้กสามที่ ที่มุมประจำในคาเฟ่ย่านรัชดา | Cake for three at your corner of a Ratchada café |
| CFSH | ก๋วยเตี๋ยวสามคนที่ร้านแถววัดยานนาวา ร้านที่เก็บโต๊ะไว้ให้คุณ | Noodles for three at the Wat Yannawa shop that saves your table |

#### 🗓️ Your weekly catch-up with your closest friend has become routine. Next Friday is…

นัดเจอเพื่อนสนิททุกสัปดาห์เริ่มกลายเป็นกิจวัตร ศุกร์หน้าเลยเป็น…  
`er-routine-friend` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | คืนสวิงแดนซ์ย่านสีลม คนแปลกหน้าพาทั้งสองคนหมุนรอบฟลอร์ | A swing dance night in Silom, strangers twirling you both around |
| BDMH | ร่วมทัวร์เดินกลางคืนกับกลุ่ม ผ่านตรอกในเมืองเก่า | A group night walking tour through the old town's lanes |
| BDSN | โชว์เต้นคนแน่นที่ศูนย์วัฒนธรรมแห่งประเทศไทย จากคณะที่ไม่รู้จักมาก่อน | A packed Thailand Cultural Centre dance show, a troupe you don't know |
| BDSH | ไปกลางฝูงคนสตรีทฟู้ดอุดมสุข ร้านที่ทั้งสองคนยังไม่เคยลอง | The Udom Suk street-food crowd, stalls neither of you has tried |
| BFMN | ลากเพื่อนไปวิ่งวันศุกร์กับแก๊งประจำที่สวนรถไฟ | Drag them along to your crew's Friday run at Rot Fai Park |
| BFMH | แก๊งเก่ากลับมาเดินตลาดคลองเตยตอนกลางคืนอีกครั้ง | The old gang wandering Khlong Toei Market at night again |
| BFSN | ทั้งแก๊งไปแซกโซโฟน ที่วงดนตรีจำชื่อคุณได้ | The whole gang at Saxophone, where the band knows you by name |
| BFSH | โต๊ะประจำที่ตลาดนัดปัฐวิกรณ์ ชวนทุกคนที่ทั้งสองคนรู้จัก | Your table at Pattavikorn Market, everyone you both know invited |
| CDMN | เดินลอดสะพานพระราม 8 ไปคาเฟ่ที่ทั้งสองคนยังไม่รู้จัก | Walk under Rama VIII Bridge to a café neither of you knows |
| CDMH | เดินแถวท่าเรือวัดเทพลีลาตอนพลบค่ำ ครั้งแรกของทั้งสองคน | A first dusk walk for two by the Wat Thepleela pier |
| CDSN | สองคนไปคืนเปิดงานที่ Warehouse 30 ไม่รู้มาก่อนว่าจัดอะไร | Two of you at a Warehouse 30 opening night, sight unseen |
| CDSH | มื้อเย็นช้า ๆ สองคนริมคลองแถววัดหนองแขม นึกอยากไปก็ไปเลย | Slow canal-side dinner for two near Wat Nong Khaem, on a whim |
| CFMN | วิ่งสองคนรอบทรู ดิจิทัล พาร์ควันศุกร์ แล้วต่อด้วยสมูทตี้ตามธรรมเนียม | The Friday True Digital Park jog for two, then the smoothie ritual |
| CFMH | กลับไปเดินเย็นรอบภูเขาทองเหมือนเดิม แค่สองคน | Back to your evening Golden Mount walk, just two of you |
| CFSN | มุมประจำในคาเฟ่แถวบางซื่อ แต่คราวนี้วาดรูปกันและกัน | Your corner of the Bang Sue café, sketching each other this time |
| CFSH | ร้านเจเก่าแถวพรานนก ยังไม่ทันสั่งก็จัดมาให้สองจาน | The old Phran Nok jay shop, two plates set before you order |

#### 👫 Your sibling has a free evening, and you haven't properly talked in months. What do you suggest?

พี่น้องของคุณว่างเย็นนี้ และไม่ได้คุยกันจริงจังมาหลายเดือนแล้ว คุณชวนไปไหน?  
`er-sibling-evening` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | พาญาติ ๆ ไปวิ่งกับรันคลับตอนเย็นที่ราชมังคลาฯ ที่มีคนโพสต์ไว้ | Cousins in tow, an evening run club at Rajamangala someone posted |
| BDMH | ไปสำรวจตลาดใหม่ดอนเมืองริมคลองกับญาติ ๆ ทุกคน | Exploring Talat Mai Don Mueang by the canal with all the cousins |
| BDSN | พี่น้องกับญาติ ๆ ไปร้านในแฟชั่นไอส์แลนด์ที่ยังไม่มีใครลอง | Sibling, cousins and a Fashion Island restaurant nobody has tried |
| BDSH | โต๊ะครอบครัวเสียงดังที่ร้านข้าวมันไก่ประตูน้ำ ที่ใคร ๆ ก็โพสต์ | A noisy family table at the Pratunam chicken rice everyone keeps posting |
| BFMN | แอโรบิกตอนเย็นกับกลุ่มเดิมที่สวนเสรีไทย พาพี่น้องไปด้วยอีกครั้ง | The evening aerobics crowd at Seri Thai Park, sibling in tow again |
| BFMH | ทั้งบ้านเดินตลาดสะพานใหม่ตอนเย็น ชิมไปตลอดทางเหมือนเคย | The family's evening walk through Saphan Mai Market, grazing like always |
| BFSN | มื้อเย็นพิซซ่าที่ซีคอนสแควร์ ร้านโปรดของครอบครัว ญาติ ๆ มากันครบ | Pizza dinner at Seacon Square, the family's favourite, cousins and all |
| BFSH | พี่น้องกับญาติ ๆ นั่งกินที่ร้านในตลาดบางแคที่รู้จักพวกคุณดี | Sibling and cousins eating at the Bang Khae shop that knows you |
| CDMN | คุณกับพี่น้องไปเดินสำรวจงานดีไซน์แฟร์ที่ไบเทค | You and your sibling exploring a design fair at BITEC |
| CDMH | เดินริมคลองภาษีเจริญเส้นที่ทั้งสองคนยังไม่เคยเดิน | A Khlong Phasi Charoen canal walk neither of you has done |
| CDSN | ของหวานสองที่ที่คาเฟ่แถวไอทีสแควร์ที่เพิ่งเห็นในออนไลน์ | Dessert for two at a café near IT Square you spotted online |
| CDSH | มื้อเย็นฮาลาลสองคนที่ซอยเจริญกรุง 103 ร้านที่ญาติคนหนึ่งเชียร์สุด ๆ | Charoen Krung 103 halal dinner for two, a cousin swears by it |
| CFMN | วิ่งเลียบถนนริมคลองทวีวัฒนา เส้นที่สองคนยังวิ่งด้วยกันอยู่ | The Thawi Watthana canal road jog you two still do |
| CFMH | เดินริมน้ำข้างวัดราษฎร์บูรณะ เส้นที่เดินกันมาตั้งแต่เด็ก | The Wat Rat Burana riverside walk you two have done since childhood |
| CFSN | มุมประจำที่ช่างชุ่ยกับพี่น้อง คุยกันจนร้านปิด | Your corner of Chang Chui with your sibling, talking till closing |
| CFSH | ร้านเก่าแถวบางโพที่ที่บ้านไปกินประจำ มื้อเย็นสองคน | The Bang Pho shop your family always went to, dinner for two |

#### 🕐 You're hungry at the 'wrong' hour. Where do you end up?

หิวผิดเวลา สุดท้ายไปจบที่ไหน?  
`er-odd-hour-hunger` · context: solo · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | 5 ทุ่มเดินกลางฝูงคนที่จ๊อดแฟร์ รัชดา ตามหาร้านที่เห็นในออนไลน์ | 11 pm in the Jodd Fairs Ratchada crowd, hunting stalls spotted online |
| BDMH 🌅 | 6 โมงเช้าเดินตลาดหนองจอกที่คึกคัก อะไรน่ากินก็ลองหมด | 6 am wandering busy Nong Chok market, trying whatever looks good |
| BDSN 🌙 | ตีหนึ่งในคาเฟ่ 24 ชั่วโมงแถวอโศกที่คนยังแน่น ร้านที่กำลังเป็นกระแส | 1 am in a buzzing 24-hour café off Asok that's trending |
| BDSH 🌙 | ตีหนึ่งกินอาหารอีสานที่ร้านคนแน่นย่านห้วยขวาง ลองครั้งแรก | 1 am Isan food at a packed Huai Khwang stall, first try |
| BFMN 🌙 | 4 ทุ่มเตะฟุตซอลกับแก๊งประจำแถวหลักสี่ แล้วหาของกินตอนเที่ยงคืน | 10 pm futsal with your crew in Lak Si, then midnight snacks |
| BFMH 🌅 | ตีสี่เดินปากคลองตลาดที่คึกคัก แม่ค้าจำหน้าคุณได้ | 4 am, walking busy Pak Khlong Talat, sellers know your face |
| BFSN 🌙 | โต๊ะประจำตอนเที่ยงคืนย่าน RCA เพลงยังไม่หยุด เพื่อน ๆ อยู่ครบ | Your midnight table on RCA, music still going, everyone around |
| BFSH 🌙 | ก๋วยเตี๋ยวเที่ยงคืนในซอยรามคำแหงที่คึกคัก เจ้าของร้านโบกมือเรียก | Midnight noodles in the busy Ramkhamhaeng sois, the owner waves you in |
| CDMN 🌅 | 6 โมงเช้าปั่นไปคาเฟ่บนถนนประชาอุทิศที่เพิ่งได้ยินมา | 6 am ride to a Pracha Uthit café you just heard about |
| CDMH 🌅 | 6 โมงเช้าเดินริมคลองหนองแขม แวะร้านอาหารเช้าตามสัญชาตญาณ | 6 am canal walk in Nong Khaem, breakfast on a hunch |
| CDSN 🌙 | 4 ทุ่มนั่งคนเดียวที่คาเฟ่ของหวานวิววัดอรุณ ที่มีคนโพสต์ไว้ | 10 pm alone at a Wat Arun dessert café someone posted |
| CDSH 🌅 | 6 โมงเช้ากินโจ๊กร้านเก่าย่านทรงวาดที่ไม่มีป้ายชื่อ | 6 am jok at an old Song Wat shop with no signboard |
| CFMN 🌅 | ตีห้าปั่นรอบสวนหลวง ร.9 แล้วแวะร้านสมูทตี้ร้านเดิม | 5 am ride round Suan Luang Rama IX, same smoothie stall after |
| CFMH 🌅 | เดินรอบย่านเก่าวัดหลักสี่ตอนรุ่งสาง ยังไม่ทันสั่งโจ๊กก็มาแล้ว | Dawn walk round old Wat Lak Si, jok served before you ask |
| CFSN 🌙 | ตีสอง มุมประจำในคาเฟ่ 24 ชั่วโมงบนถนนลาดพร้าว | 2 am, your corner of a 24-hour café on Lat Phrao Road |
| CFSH 🌅 | 6 โมงเช้าข้าวต้มที่ตลาดหัวตะเข้ ป้า ๆ ตักให้รอไว้แล้ว | 6 am rice soup at Hua Takhe, the aunties already ladling yours |

#### 📅 A free Friday, and a few people you'd like to know better. How does it come together?

ศุกร์นี้ว่าง และมีคนสองสามคนที่อยากรู้จักให้มากขึ้น แผนเกิดขึ้นยังไง?  
`er-free-friday` · context: meetup · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | ตัดสินใจตอนนั้นเลย ชวนทุกคนไปเดินป๊อปอัปที่วัน แบงค็อก | Decide on the spot: everyone wandering a pop-up at One Bangkok |
| BDMH 🎲 | ทักทุกคนแบบกะทันหัน ไปสำรวจท่าเรือเก่าถนนเจริญนคร | Message everyone last minute to explore the old Charoen Nakhon piers |
| BDSN 🎲 | 6 โมงเย็นทักทุกคน ไปคาเฟ่แถวลาดพร้าวที่ยังไม่มีใครรู้จัก | 6 pm text to everyone: a Lat Phrao café nobody knows |
| BDSH 🎲 | 5 โมงเย็นทักกลุ่ม ไปตลาดโชคชัย 4 ร้านที่มีคนพูดถึง | A 5 pm group text: Chokchai 4 market stalls someone mentioned |
| BFMN 🗓️ | จองที่ให้เขาล่วงหน้าหนึ่งสัปดาห์ ในรอบวิ่งวันศุกร์ของแก๊งประจำ ย่านสาทร | A week ahead, book them into your crew's Friday run in Sathon |
| BFMH 🎲 | เช้านั้นตัดสินใจชวนทุกคน มาเดินรอบกำแพงเมืองเก่า กิจวัตรวันศุกร์ของคุณ | That morning, everyone joins your old city wall walk, a Friday ritual |
| BFSN 🗓️ | ล่วงหน้าหนึ่งสัปดาห์ จองโต๊ะรูฟท็อปตัวประจำย่านสีลมให้ทุกคน | A week ahead, book everyone the Silom rooftop table you always get |
| BFSH 🎲 | ชวนทุกคนแบบกะทันหัน ไปโต๊ะประจำที่ตลาดวงศกรคืนนี้ | Last-minute invite: everyone to your table at Wongsakorn Market tonight |
| CDMN 🗓️ | วางเส้นทางล่วงหน้าหลายวัน ปั่นเลียบคลองประเวศไปคาเฟ่ที่ทั้งสองคนไม่รู้จัก | Days ahead, map a Prawet canal ride to a café neither knows |
| CDMH 🎲 | ชวนเขาคนหนึ่งทันที ไปสำรวจริมน้ำเก่าย่านบางปะกอก | Ask one right away to explore the old Bang Pakok riverside |
| CDSN 🗓️ | จองสองที่ล่วงหน้าหนึ่งสัปดาห์ ไปฟังทอล์กศิลปินที่ BACC ครั้งแรก | Two spots booked a week ahead for a first BACC artist talk |
| CDSH 🎲 | นึกขึ้นได้ก็ชวนเลย มื้อเย็นช้า ๆ สองคนแถววัดราชโอรส | On a whim, slow dinner for two near Wat Ratchaorasaram |
| CFMN 🗓️ | จองคอร์ตแบดประจำที่ศูนย์เยาวชนไทย-ญี่ปุ่นสำหรับสองคน ล่วงหน้าหลายวัน | Days ahead, badminton for two on your court, Thai-Japanese Sports Centre |
| CFMH 🗓️ | ล่วงหน้าหนึ่งสัปดาห์ ชวนเขาคนหนึ่งมาเดินรอบวัดลาดบัวขาวที่คุณเดินทุกสัปดาห์ | A week ahead, one joins your weekly Wat Lat Bua Khao walk |
| CFSN 🗓️ | จองโต๊ะประจำสำหรับสามคนที่คาเฟ่ย่านสามเสน ล่วงหน้าหนึ่งสัปดาห์ | Book your table for three at a Samsen café, a week ahead |
| CFSH 🗓️ | วางแผนล่วงหน้าหลายวัน ก๋วยเตี๋ยวสามคนที่ร้านประจำข้างวัดบางบอน | Planned days ahead: noodles for three, the Wat Bang Bon ritual |

#### 🛵 Your family orders the same delivery every Sunday. You suggest going out to…

ที่บ้านสั่งเดลิเวอรีเมนูเดิมทุกวันอาทิตย์ คุณเลยชวนออกไป…  
`er-sunday-delivery` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านไปเดินซาฟารีเวิลด์เป็นครั้งแรก | The whole family's first walk round Safari World |
| BDMH | ทั้งบ้านไปสำรวจร้านริมคลองบางหลวง | The whole family exploring the Khlong Bang Luang canal stalls |
| BDSN | โต๊ะยาวทั้งบ้านที่ร้านในไอคอนสยามที่ยังไม่มีใครลอง | A long family table at an ICONSIAM restaurant nobody has tried |
| BDSH | ในที่สุดทั้งบ้านก็ได้ไปกินปูมื้อเที่ยง ริมชายฝั่งบางขุนเทียน | Finally, a family crab lunch on the Bang Khun Thian coast |
| BFMN | ตีแบดวันอาทิตย์ย่านประเวศอีกครั้ง ชวนญาติ ๆ มาด้วย | Sunday badminton in Prawet again, cousins invited too |
| BFMH | ทั้งบ้านเดินเล่นตลาดพลูเก่า ที่โปรดของคุณตาคุณยาย | The whole family strolling Talat Phlu's old market, grandparents' favourite |
| BFSN | โต๊ะใหญ่ตัวเดิมของครอบครัวที่เดอะมอลล์บางกะปิ ตายายมาด้วย | Same big family table at The Mall Bang Kapi, grandparents included |
| BFSH | ทั้งบ้านกลับไปร้านอาหารในสวนริมคลองแสนแสบ | Back to the Saen Saep canal farm restaurant, the whole family |
| CDMN | พาพ่อแม่ไปเดินดูแกลเลอรีใน BACC ที่อยากไปดูมานาน | Walking your parents round the BACC galleries they're curious about |
| CDMH | เดินริมน้ำรอบวัดกัลยาณมิตรกับพ่อแม่ ได้ไปเสียที | A riverside walk round Wat Kalayanamit with your parents, about time |
| CDSN | เค้กกับพ่อแม่ที่คาเฟ่แถวประชาอุทิศ ที่มีคนแนะนำมา | Cake with your parents at a Pracha Uthit café someone recommended |
| CDSH | มื้อเที่ยงช้า ๆ กับพ่อแม่ที่ร้านลับริมคลองสะพานสูง | Slow lunch with your parents at a hidden Saphan Sung canal shop |
| CFMN | เดินรอบบึงหนองบอนกับพ่อแม่ทุกวันอาทิตย์ แล้วสมูทตี้ | Nong Bon lake loop with your parents every Sunday, smoothies after |
| CFMH | เดินริมคลองบางบอนร่ม ๆ เส้นที่คุณตาคุณยายชอบมาหลายปี | The shady Bang Bon canal walk your grandparents have loved for years |
| CFSN | บรันช์กับพ่อแม่ที่โต๊ะประจำในคาเฟ่ถนนพหลโยธิน | Brunch with your parents at your table in a Phahon Yothin café |
| CFSH | ข้าวหมกฮาลาลที่บ้านครัวกับคุณตาคุณยาย ธรรมเนียมของครอบครัว | Halal khao mok in Ban Khrua with your grandparents, a family tradition |

#### 🗺️ A free afternoon to wander any part of Bangkok. Where, doing what?

บ่ายว่าง ๆ เดินเล่นย่านไหนก็ได้ ไปไหน ทำอะไร?  
`lc-wander-district` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ตามล่าสตรีทอาร์ตรอบตลาดน้อยกับโต๊ะ Jurrgun ที่มีแต่คนแปลกหน้า | Street art hunting round Talat Noi with a Jurrgun Table of strangers |
| BDMH | เดินซอยเก่านางเลิ้งกับกลุ่มเดินเล่นที่เพิ่งรู้จัก | Nang Loeng's old lanes with a walking group you just met |
| BDSN | ในที่สุดก็ได้นั่งดูผู้คนในโถงกว้างของสถานีกลางกรุงเทพอภิวัฒน์ | Finally people-watching the crowds in Krung Thep Aphiwat's vast hall |
| BDSH | สตรีทฟู้ดแฟลตดินแดง นั่งเบียดกับคนแปลกหน้าบนเก้าอี้พลาสติก | Din Daeng flats' street food, squeezed among strangers on plastic stools |
| BFMN | เดินดูร้านดีไซน์คนเยอะในทองหล่อ พนักงานครึ่งร้านรู้จักคุณ | Thonglor's busy design shops on foot, where half the staff know you |
| BFMH | เดินรอบลานวัดใหญ่ย่านบางเขนกับผู้คนยามเย็น เส้นที่เดินทุกสัปดาห์ | Bang Khen's big temple grounds with the evening crowd, your weekly loop |
| BFSN | นั่งในโคเวิร์กกิงสเปซคนแน่นที่สามย่านมิตรทาวน์ มีคนทักชื่อคุณ | Sitting in Samyan Mitrtown's packed co-working space, greeted by name |
| BFSH | ซอยแน่น ๆ ในประตูน้ำ ข้าวมันไก่มาวางก่อนคุณจะสั่ง | Pratunam's packed lanes, your chicken rice plated before you order |
| CDMN | เดินซอกซอยพระโขนง เลี้ยวหัวมุมแล้วเจอร้านดีไซน์ | Phra Khanong's side streets on foot, a design shop round a corner |
| CDMH | เดินเล่นซอยริมคลองบางหลวง เจอบ้านหุ่นละครเล็กโดยบังเอิญ | Wandering Khlong Bang Luang's lanes, a puppet house you stumbled on |
| CDSN | นั่งนาน ๆ ในแกลเลอรีย่านเจริญกรุงที่เพิ่งได้ยินชื่อ | Sitting an hour in a Charoenkrung gallery you just heard about |
| CDSH | บ้านไม้ของพิพิธภัณฑ์บ้านกุฎีจีน ที่ตั้งใจจะมานานแล้ว | The Baan Kudichin Museum's wooden house, a visit you'd meant to make |
| CFMN | วิ่งคนเดียวรอบราชมังคลากีฬาสถานตอนเย็น รอบที่สามยามโบกมือทัก | Evening laps round Rajamangala Stadium, the guard waves at lap three |
| CFMH | ซอยเก่าถนนพระอาทิตย์กับป้อมพระสุเมรุ เส้นที่เดินมานานแล้ว | Phra Arthit's old lanes and Phra Sumen Fort, your loop for ages |
| CFSN | คาเฟ่เงียบ ๆ ย่านรามอินทรา ลาเต้มาโดยไม่ต้องสั่ง กางสมุดสเก็ตช์ | A quiet Ram Inthra café, your latte made without asking, sketchbook out |
| CFSH | ร้านก๋วยเตี๋ยวริมคลองชักพระที่กินมาตั้งแต่สมัยเรียน นั่งดูเรือผ่านไป | Khlong Chak Phra's noodle stall since school days, boats drifting past |

#### 🌳 You need air and trees this morning. Where do you go?

เช้านี้อยากได้อากาศดี ๆ กับต้นไม้ คุณไปไหน?  
`lc-need-trees` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ไปปั่นจักรยานวันเสาร์รอบสวนรถไฟกับกลุ่มคนแปลกหน้า | Joining strangers on a Saturday group ride round Rot Fai Park |
| BDMH | เดินกับกลุ่มผ่านทุ่งนาหนองจอกเป็นครั้งแรก | Your first walk with a group through Nong Chok's rice fields |
| BDSN | ปิกนิกมื้อกลางวันกับผู้คนที่สวนบึงหนองบอน ในที่สุดก็ได้มา | A picnic lunch with the crowds at Nong Bon lake park, finally |
| BDSH | ทัวร์สวนบางมดกับกลุ่ม แล้วกินข้าวกลางวันใต้ต้นมะม่วง | A Bang Mot orchard tour with a group, lunch under the mangoes |
| BFMN | แก๊งปั่นจักรยานวันเสาร์รอบสวนหลวง ร.9 แล้วไปกินกาแฟ | Your crew's Saturday ride round Suan Luang Rama IX, coffee after |
| BFMH | รำไทเก๊กกับคนเยอะ ๆ ที่สวนเสรีไทย ป้า ๆ จำชื่อคุณได้ | Tai chi with the Seri Thai Park crowd, aunties know your name |
| BFSN | ปิกนิกบนสนามหญ้าสวนเบญจสิริกับชมรมหนังสือทุกเดือน | A picnic on Benjasiri Park's lawn with the book club, every month |
| BFSH | ร้านใต้ร่มไม้คนเยอะแถววัดหลักสี่ โต๊ะประจำข้างต้นไม้ | Busy shaded stalls by Wat Lak Si, your table by the tree |
| CDMN | เดินคนเดียวใน สจล. ที่เขียวขจี เจอบึงที่เพิ่งรู้ว่ามี | Walking KMITL's green campus alone, a lake you just found |
| CDMH | เดินริมคลองทับช้างแถววัดลาดบัวขาว ทางที่เพิ่งสังเกตเห็น | Walking Khlong Thap Chang by Wat Lat Bua Khao, just spotted |
| CDSN | คาเฟ่ในสวนกลางทุ่งนาคลองสามวาที่มีคนแนะนำมา | A garden café out in Khlong Sam Wa's rice fields someone recommended |
| CDSH | โจ๊กบนม้านั่งริมคลองลัดมะยม ร้านที่เพิ่งเจอ | Jok on a Khlong Lat Mayom canal bench, a stall just found |
| CFMN | วิ่งรอบสวนสันติภาพตอนเช้า พยักหน้าทักขาประจำบนม้านั่ง | Early laps of Santiphap Park, nodding to the regulars on the bench |
| CFMH | ต้นไม้ใหญ่ในวัดใหญ่ย่านบางเขน ทางเดินเงียบ ๆ ของคุณมาหลายปี | Bang Khen's big temple trees, your quiet walk for years |
| CFSN | ม้านั่งประจำในสวนลุมพินี กับอีบุ๊กและลาเต้เย็น | Your bench in Lumphini with an e-reader and iced latte |
| CFSH | กาแฟโบราณบนม้านั่งใต้ร่มไม้ย่านดุสิต ชงให้ก่อนคุณจะสั่ง | Old-style coffee on a shaded Dusit bench, poured before you order |

#### 🏠 A friend visits your side of Bangkok for the first time. You show them…

เพื่อนมาย่านคุณเป็นครั้งแรก คุณพาไป…  
`lc-your-side` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งตระเวนตลาดป๊อปอัปย่านบางนาที่ใคร ๆ ก็โพสต์ | Hopping a Bang Na pop-up market everyone keeps posting, the whole gang |
| BDMH | พาทั้งกลุ่มเดินสำรวจซอยตลาดเก่ามีนบุรี คุณเองก็เพิ่งเคยเข้า | The whole group exploring Min Buri's old market lanes, even you |
| BDSN | ทุกคนไปร้านวีแกนในแฟชั่นไอส์แลนด์ที่ยังไม่มีใครรู้จัก | Everyone eating vegan at a Fashion Island spot none of you know |
| BDSH | พากลุ่มใหญ่ไปสตรีทฟู้ดรามคำแหง ร้านที่คุณเองก็ยังไม่เคยลอง | A big group at Ramkhamhaeng street food, stalls even you haven't tried |
| BFMN | คลาสเต้นตอนเย็นของแก๊งย่านห้วยขวาง เพื่อนมาร่วมด้วย | Your crew's evening dance class in Huai Khwang, your friend joining in |
| BFMH | พาแก๊งเดินถนนค้าไม้บางโพ ถิ่นของคุณเอง | Walking the gang through Bang Pho's timber street, your home turf |
| BFSN | โต๊ะของแก๊งที่ชั้นอาหารยูเนี่ยน มอลล์ ทุกคนเบียดกันนั่ง | Your crew's table at Union Mall's food floor, everyone squeezing in |
| BFSH | แก๊งไปกินร้านริมทางยามค่ำแถวอุดมสุข ป้าร้านปิ้งย่างรู้จักคุณ | The gang at Udom Suk's night stalls, the grill aunty knows you |
| CDMN | เดินกันสองคนไปคาเฟ่แถวโชคชัย 4 ที่อยากลองมานาน | Just two, walking to the Chokchai 4 café you've meant to try |
| CDMH | สองคนเดินสำรวจซอยเก่ารอบวัดหลักสี่ ใหม่สำหรับทั้งคู่ | Two of you exploring Wat Lak Si's old lanes, new to both |
| CDSN | คาเฟ่เงียบ ๆ แถวดินแดงสำหรับสองคน ที่คุณเองก็เพิ่งเจอ | A quiet Din Daeng café for two you only just found |
| CDSH | ข้าวเย็นสองคนในตึกแถวเก่าย่านพระโขนง ในที่สุดก็ได้เข้าไป | Dinner for two in that old Phra Khanong shophouse, finally going in |
| CFMN | พาเพื่อนเดินทางริมคลองลาดพร้าวที่คุณเดินทุกเย็น | With them on the Khlong Lat Phrao path you walk every evening |
| CFMH | พาเพื่อนเดินริมคลองเปรมประชากร เส้นที่เดินมาตั้งแต่สมัยเรียน | Walking with them by Khlong Prem Prachakon, your route since school |
| CFSN | คาเฟ่เงียบ ๆ แถวสะพานใหม่ กาแฟเย็นมาเองโดยไม่ต้องสั่ง | A quiet Saphan Mai café where your iced coffee comes without asking |
| CFSH | ก๋วยเตี๋ยวสองชามแถวประชาอุทิศ สั่งเมนูเดิมทุกครั้ง | Noodles for two on Pracha Uthit, the order you always get |

#### 🚶 A morning neighbourhood walk with a few people from the app. Which part of town?

เช้านี้เดินเล่นในย่านกับคนจากแอปไม่กี่คน ไปย่านไหนดี?  
`lc-neighbourhood-walk` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | คนแปลกหน้าหกคนเดินดูร้านดีไซน์ในอารีย์ แวะกาแฟร้านที่ใครสักคนชี้ | Six strangers walking Ari's design shops, coffee wherever someone points |
| BDMH | กลุ่มใหญ่เดินถนนทรงวาด ผ่านโกดังที่ยังไม่มีใครรู้จัก | A big group walking Song Wat past warehouses none of you knew |
| BDSN | เดินนิดเดียว แล้วหกคนนั่งยาวที่คาเฟ่ย่านบางกะปิที่เพิ่งเจอ | Barely walking: six of you in a Bang Kapi café just found |
| BDSH | ขนมไทยคำแรกของทั้งกลุ่มในตลาดนางเลิ้ง | The group's first bites of Nang Loeng Market's Thai sweets |
| BFMN | ทุกวันอาทิตย์ ทั้งโต๊ะเดินวนวัน แบงค็อก แล้วกินสมูทตี้ | Every Sunday, your whole Table's loop of One Bangkok, smoothies after |
| BFMH | ทั้งโต๊ะเดินจากคลองโอ่งอ่างไปพาหุรัด แม่ค้าผ้าส่าหรีโบกมือทัก | Khlong Ong Ang to Phahurat on foot, whole Table, sari sellers wave |
| BFSN | ทั้งโต๊ะเดินคาเฟ่ย่านวังทองหลาง ไปจบร้านที่รู้จักกันดี | Wang Thonglang café crawl, the whole Table ending where they know you |
| BFSH | ตลาดพลูกับทั้งโต๊ะ ร้านต่อโต๊ะรอไว้ก่อนคุณจะสั่ง | Talat Phlu with the whole Table, tables pushed together before you order |
| CDMN | สามคนเดินดูร้านดีไซน์แถวประดิพัทธ์ แวะกาแฟร้านที่เลือกตามใจ | Three of you walking Pradiphat's design shops, coffee on a hunch |
| CDMH | สามคนเดินสำรวจบ้านริมคลองรอบวัดมหาบุศย์ | Three of you exploring the canal homes round Wat Mahabut |
| CDSN | สองคนนั่งคาเฟ่ย่านลาดพร้าวที่เพื่อนยืนยันว่าดี | Two of you at a Lat Phrao café a friend swears by |
| CDSH | สามคนเดินถนนสุขสวัสดิ์ ร้านเก่าที่ไม่มีป้าย | Three of you on Suk Sawat, old stalls with no signboard |
| CFMN | ทุกวันพฤหัส เดินแถวคาเฟ่อุดมสุขกับเพื่อนจากแอปสักคน | Every Thursday, walking Udom Suk's café strip with one app friend |
| CFMH | เดินตลาดต้นไม้เทเวศร์กับเพื่อนจากแอปสักคน แม่ค้าเก็บกิ่งพันธุ์ไว้ให้ | Strolling Thewet market with one app friend, the seller saves you cuttings |
| CFSN | เดินสั้น ๆ กับเพื่อนจากแอปสักคน แล้วไปนั่งมุมประจำในคาเฟ่หนังสือ | Short walk, one app friend, then your corner of a book café |
| CFSH | ข้าวเช้าฮาลาลที่เจริญกรุง 103 กับเพื่อนจากแอปสักคน โรตีมาโดยไม่ต้องสั่ง | Charoen Krung 103 halal breakfast with one app friend, roti without asking |

#### 📷 Early morning, a camera or a sketchbook. Where?

เช้าตรู่ ถือกล้องหรือสมุดสเก็ตช์ ไปไหนดี?  
`lc-camera-morning` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ไปเดินถ่ายรูปกับคนแปลกหน้าในสถานีกลางกรุงเทพอภิวัฒน์ | Joining strangers on a photo walk inside Krung Thep Aphiwat |
| BDMH | ไปทัวร์ถ่ายรูปกับกลุ่มที่ตลาดดอกไม้ปากคลองตลาดยามเช้า | A photo tour through Pak Khlong Talat's dawn flowers, joining a group |
| BDSN | กลุ่มวาดรูปที่คาเฟ่คนเยอะย่านนวมินทร์ คนแปลกหน้านั่งวาดบรรยากาศในร้าน | A sketch meetup at a busy Nawamin café, strangers drawing the room |
| BDSH | กางสมุดสเก็ตช์ท่ามกลางผู้คนยามเช้าในตลาดคลองเตย ในที่สุดก็ตื่นทัน | Sketchbook out amid Khlong Toei Market's dawn crowd, finally up early |
| BFMN | ชมรมกล้องถ่ายนักวิ่งในสวนรถไฟทุกวันเสาร์ | Your camera club shooting Rot Fai Park's runners, every Saturday |
| BFMH | เดินเยาวราชยามเช้ากับกลุ่มถ่ายรูป ลุงทอดปาท่องโก๋เจ้าเดิม | Walking Yaowarat at dawn with your photo group, the uncle frying patongko |
| BFSN | คาเฟ่ของกลุ่มวาดรูปข้าง สจล. พนักงานรู้จักทุกคน | Your sketch group's café by KMITL, the staff know you all |
| BFSH | เก้าอี้ประจำในร้านกาแฟเก่าย่านบางรัก สเก็ตช์ผู้คนยามเช้า | Your stool at an old Bang Rak coffee shop, sketching the crowd |
| CDMN | ถือกล้องเดินในทรู ดิจิทัล พาร์คตอนเช้าตรู่ หามุมที่ยังไม่มีใครโพสต์ | Walking True Digital Park at dawn with a camera, angles nobody's posted |
| CDMH | สเก็ตช์ลวดลายจีนในวัดราชโอรสาราม เพื่อนยืนยันว่าต้องมา | Sketching Wat Ratchaorasaram's Chinese details, a friend swore by it |
| CDSN | สเก็ตช์สะพานพระราม 7 จากคาเฟ่ริมน้ำที่เพิ่งเห็น | Sketching the Rama VII Bridge from a riverside café you just spotted |
| CDSH | สเก็ตช์ห้องแถวไม้ตลาดหัวตะเข้ครั้งแรก นั่งริมคลอง | Your first sketch of Hua Takhe's wooden shophouses, sitting by the canal |
| CFMN | สวนลอยฟ้าเจ้าพระยายามเช้า ถือกล้องไปด้วย เดินทุกวัน | Chao Phraya Sky Park at dawn, camera in hand, your daily laps |
| CFMH | เดินสเก็ตช์ยามเช้าริมคลองบางกอกใหญ่ เส้นที่เดินมาตั้งแต่สมัยเรียน | Dawn sketch walk along Khlong Bangkok Yai, your route since school |
| CFSN | คาเฟ่ข้างรันเวย์ดอนเมือง สเก็ตช์เครื่องบินทุกสัปดาห์ | A Don Mueang café by the runway, sketching planes every week |
| CFSH | โจ๊กที่ตลาดสะพานควาย ป้าตักให้ก่อนคุณจะสั่ง | Jok at Saphan Khwai, the aunty ladling yours before you order |

#### 🚲 A morning bike ride with people from the app. What's the route?

เช้านี้ปั่นจักรยานกับคนจากแอป ไปเส้นไหนดี?  
`lc-group-ride` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | คนแปลกหน้าแปดคนปั่นไปคาเฟ่ย่านนวมินทร์ เส้นที่ยังไม่มีใครรู้จัก | Eight strangers riding out to Nawamin's cafés, a route nobody knows |
| BDMH | กลุ่มใหญ่ปั่นผ่านทุ่งนาคลองสามวา ทุกคนเพิ่งเคยปั่นเส้นนี้ | A big group through Khlong Sam Wa's rice fields, everyone's first ride |
| BDSN | ปั่นสั้น ๆ แล้วนั่งบรันช์ยาวทั้งกลุ่มที่ร้านย่านสีลมที่มีคนแนะนำมา | Short ride, then a big brunch at a Silom spot someone recommended |
| BDSH | ทั้งกลุ่มปั่นไปร้านเก่าในตลาดทุ่งครุพลาซ่า ยังไม่มีใครเคยไป | The group rides to Tungkru Plaza's old stalls, nobody's been before |
| BFMN | ทั้งโต๊ะปั่นรอบสะพานสูง แล้วกินสมูทตี้ ป้า ๆ รู้จักคุณ | Saphan Sung loop with the whole Table, then smoothies, aunties know you |
| BFMH | ทั้งโต๊ะประจำปั่นผ่านทุ่งนาลาดกระบังทุกเดือน | Your whole Table's monthly ride through Lat Krabang's rice fields |
| BFSN | ปั่นรอบอารีย์สั้น ๆ แล้วไปบรันช์ร้านที่รู้จักทั้งโต๊ะดี | A short Ari loop, then brunch where they know your whole Table |
| BFSH | ปั่นสั้น ๆ ไปตลาดเก่ามีนบุรี ทั้งโต๊ะกินก๋วยเตี๋ยวร้านนี้อีกแล้ว | Short ride to Min Buri's old market, the whole Table's noodles again |
| CDMN | สามคนปั่นสำรวจซอยย่านบางนา แวะบรันช์ร้านที่เลือกตามใจ | Three of you exploring Bang Na's backstreets, brunch on a hunch |
| CDMH | สองคนปั่นแล้วเลี้ยวผิด เข้าไปเจอสวนริมคลองลัดมะยม | Two of you riding, a wrong turn into Khlong Lat Mayom's orchards |
| CDSN | สองคนปั่นสั้น ๆ ไปคาเฟ่ย่านหลักสี่ที่เพื่อนยืนยันว่าดี | Riding for two to a Lak Si café a friend swears by |
| CDSH | สองคนปั่นไปภาษีเจริญ กินก๋วยเตี๋ยวริมคลองที่มีคนโพสต์ | Two of you ride to Phasi Charoen for canal noodles someone posted |
| CFMN | ปั่นรอบคลองประเวศกับเพื่อนจากแอปสักคนทุกวันเสาร์ แล้วกินสมูทตี้ | Prawet canal loop with one app friend every Saturday, smoothies after |
| CFMH | ปั่นผ่านบ้านริมคลองย่านสะพานสูงกับเพื่อนจากแอปสักคน ทุกวันอาทิตย์ | Riding past Saphan Sung's canal homes with one app friend, every Sunday |
| CFSN | ปั่นสั้น ๆ กับเพื่อนจากแอปสักคน ไปที่นั่งประจำในคาเฟ่ย่านบึงกุ่ม | Short ride, one app friend, your seat in a Bueng Kum café |
| CFSH | ข้าวกลางวันที่สวนในทวีวัฒนากับเพื่อนจากแอปสักคน เจ้าของสวนโบกมือทัก | Farm lunch in Thawi Watthana with one app friend, the owner waves |

#### 🧺 Market day with a friend. Which market, and what time?

วันเดินตลาดกับเพื่อน ไปตลาดไหน กี่โมง?  
`lc-market-hours` · context: friends · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | 4 ทุ่ม แก๊งตะลุยหาร้านในจ๊อดแฟร์ รัชดาที่ใคร ๆ ก็โพสต์ | 10 pm, the gang hunting Jodd Fairs Ratchada stalls everyone keeps posting |
| BDMH 🌅 | 6 โมงเช้า แก๊งเดินสำรวจซอยเก่าตลาดใหม่ดอนเมือง | 6 am, the gang exploring Talat Mai Don Mueang's old lanes |
| BDSN 🌙 | โต๊ะยาวตอน 4 ทุ่ม ตลาดกลางคืนย่านลาดพร้าวที่เพิ่งเปิด | A long table at 10 pm, a Lat Phrao market just opened |
| BDSH 🌙 | ตกค่ำกับแก๊งที่ตลาดวงศกร ลองร้านที่ยังไม่มีใครเคยกิน | After dark with the gang at Wongsakorn Market, stalls nobody's tried |
| BFMN 🌅 | แก๊งเดินจตุจักรตอน 7 โมงเช้าก่อนแดดแรง วนร้านดีไซน์อีกรอบ | The gang's 7 am Chatuchak lap before the heat, design stalls again |
| BFMH 🌅 | 6 โมงเช้าเดินตลาดศรีย่าน ลุงเก็บมะม่วงไว้ให้แก๊ง | 6 am walking Si Yan market, the uncle saves your gang mangoes |
| BFSN 🌙 | 3 ทุ่ม โต๊ะประจำของแก๊งที่เอเชียทีค ใต้ชิงช้าสวรรค์เปิดไฟ | 9 pm, your gang's Asiatique table under the lit Ferris wheel |
| BFSH 🌙 | 3 ทุ่มที่ตลาดนัดปัฐวิกรณ์ ร้านจัดโต๊ะให้แก๊งก่อนคุณจะสั่ง | 9 pm at Pattavikorn Market, the gang's table laid before you order |
| CDMN 🌅 | 7 โมงเช้า เดินในอาคารทันสมัยของตลาด อ.ต.ก. กับเพื่อนสักคน ในที่สุดก็ได้มา | 7 am walking Or Tor Kor's modern halls with one friend, finally |
| CDMH 🌅 | 6 โมงเช้าเดินตลาดบางแคกับเพื่อนสักคน ด้วยความอยากรู้ | 6 am walking Bang Khae market with one friend, curious |
| CDSN 🌙 | 3 ทุ่ม สองคนนั่งกินที่ตลาดป๊อปอัปถนนประชาอุทิศ | 9 pm, eating for two at a Pracha Uthit pop-up market |
| CDSH 🌙 | 4 ทุ่ม โจ๊กสองถ้วยที่ร้านในห้วยขวางที่เพิ่งเจอ | 10 pm jok for two, a Huai Khwang stall just found |
| CFMN 🌅 | วิ่งที่สวนเบญจกิติตอน 6 โมงเช้ากับเพื่อนสักคน แล้วไปร้านโจ๊กร้านเดิม | 6 am Benjakitti jog with one friend, then the same jok stall |
| CFMH 🌅 | เดินตลาดเช้าย่านหลักสี่ตอน 6 โมงกับเพื่อนสักคน ป้า ๆ โบกมือทัก | 6 am, walking Lak Si's morning market with one friend, aunties waving |
| CFSN 🌙 | 3 ทุ่ม ตลาดนัดเลียบด่วนกับเพื่อนสักคน ลาเต้มาโดยไม่ต้องสั่ง | 9 pm, Liab Duan market, one friend, a latte without asking |
| CFSH 🌅 | 7 โมงเช้า โจ๊กที่ประตูน้ำกับเพื่อนสักคน ร้านจำเมนูได้ | 7 am jok in Pratunam with one friend, they know your order |

#### 📖 Three free hours and a book you can't put down. Where?

ว่างสามชั่วโมงกับหนังสือที่วางไม่ลง ไปไหนดี?  
`lc-study-spot` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ชมรมหนังสือกับคนแปลกหน้า เดินในอุทยาน 100 ปี จุฬาฯ ระหว่างบท | A book club of strangers walking Chula Centenary Park between chapters |
| BDMH | ครั้งแรกกับกลุ่มอ่านหนังสือ เดินจากหอสมุดแห่งชาติไปท่าวาสุกรี | A reading group's first walk, National Library to Tha Wasukri pier |
| BDSN | คาเฟ่คนแน่นในสยามสแควร์ที่เพิ่งเจอ มีคนนั่งอ่านเต็มไปหมด | A packed Siam Square café you just found, readers all around |
| BDSH | นั่งอ่านในร้านกาแฟเก่าคนเยอะย่านบางลำพูที่มีคนโพสต์ไว้ | Reading in a busy old Bang Lamphu coffee shop someone posted |
| BFMN | ก๊วนอ่านหนังสือประจำที่คาเฟ่โคเวิร์กกิงย่านรัชดา เดินพักระหว่างบท | Your crew at a Ratchada co-working café, walking laps between chapters |
| BFMH | อ่านหนึ่งบท เดินหนึ่งรอบ ในสวนสันติชัยปราการ ผู้คนยามเย็นโบกมือทัก | Chapter, lap, chapter round Santichaiprakarn Park, the evening crowd waves |
| BFSN | โต๊ะประจำท่ามกลางผู้คนในฟู้ดคอร์ตไอทีสแควร์ หลักสี่ | Your table among the crowd at IT Square Lak Si's food court |
| BFSH | ที่นั่งประจำในร้านกาแฟโบราณคนเยอะแถวอนุสาวรีย์ชัยฯ นักเรียนเต็มรอบตัว | Your seat at a busy Victory Monument kopi shop, students all round |
| CDMN | เดินไปอ่านไปรอบบึงใน มจธ. ที่เพิ่งเจอ | Walking and reading round KMUTT's campus lake, a spot just found |
| CDMH | เดินในลานร่มรื่นวัดธรรมมงคล อ่านหนึ่งบทต่อม้านั่ง ได้มาซะที | Walking Wat Thammamongkhon's shaded grounds, a chapter per bench, about time |
| CDSN | โต๊ะในห้องสมุด TCDC ในที่สุดก็สมัครสมาชิก | A desk at the TCDC library, a membership you finally bought |
| CDSH | ร้านกาแฟเก่าริมน้ำย่านบางคอแหลม เจอโดยบังเอิญ | An old riverside coffee shop in Bang Kho Laem, found by chance |
| CFMN | ฟังหนังสือเสียงเดินรอบสวนหลวง ร.9 สามชั่วโมง ทุกวันอาทิตย์ | Audiobook laps of Suan Luang Rama IX, three hours, every Sunday |
| CFMH | อ่านหนึ่งบท เดินหนึ่งรอบในวัดราชโอรสาราม ทำมาตั้งแต่สมัยเรียน | Chapter, stroll, chapter round Wat Ratchaorasaram, a ritual since school |
| CFSN | มุมในคาเฟ่ย่านบางซื่อ พนักงานรู้ว่าคุณสั่งอะไร | A Bang Sue café corner, the staff know your order |
| CFSH | ร้านกาแฟเก่าถนนทรงวาด เจ้าของรินให้โดยไม่ต้องสั่ง | An old Song Wat coffee shop, the owner pouring yours without asking |

#### 🎨 An afternoon of art or crafts, then food, with a few people from the app. What is it?

บ่ายนี้ทำงานศิลปะหรืองานคราฟต์ แล้วไปกินต่อ กับคนจากแอปไม่กี่คน ทำอะไรดี?  
`lc-art-food` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | คนแปลกหน้าหกคนเรียนปั้นดินย่านห้วยขวาง แล้วไปกินร้านป๊อปอัป | Six strangers at a Huai Khwang pottery class, then pop-up dinner |
| BDMH | ทั้งกลุ่มหัดทำขนมไทยสูตรเก่าครั้งแรก ในตึกแถวฝั่งธนฯ | The group's first Thai sweets class, old recipes in a Thonburi shophouse |
| BDSN | ทั้งหกคนไปตลาดศิลปะช่างชุ่ย แล้วไปกินร้านที่เลือกตามใจ | All six at Chang Chui's art market, then dinner on a hunch |
| BDSH | พิพิธภัณฑ์ชาวบางกอก แล้วไปร้านแกงที่มีคนแนะนำ ไปกันทั้งกลุ่ม | Bangkokian Museum, then a curry shop someone recommended, the whole group |
| BFMN | ทั้งโต๊ะประจำไปคลาสศิลปะที่สตูดิโอย่านพร้อมพงษ์ แล้วกินราเมนกันอีกแล้ว | Your whole Table's Phrom Phong art class, then ramen again |
| BFMH | ทั้งโต๊ะเดินชุมชนกุฎีจีน ร้านเก็บขนมฝรั่งไว้ให้ | The whole Table's Kudi Chin walk, the bakery saves you khanom farang |
| BFSN | ทุกเดือนทั้งโต๊ะไปเดอะ แจม แฟคทอรี่ ดูแกลเลอรีแล้วกินข้าวเย็น | Your whole Table's monthly Jam Factory evening, gallery then dinner |
| BFSH | ทั้งโต๊ะประจำเดินร้านงานคราฟต์ในเอเชียทีค แล้วกินซีฟู้ดร้านเดิม | Your whole Table at Asiatique's craft stalls, then the same seafood place |
| CDMN | สองคนตามหาภาพวาดกำแพงในซอยย่านพญาไท แล้วแวะกินกาแฟ | Two of you hunting murals in Phaya Thai's sois, then coffee |
| CDMH | สองคนสเก็ตช์เสาชิงช้า แล้วไปกินก๋วยเตี๋ยวเรือที่มีคนโพสต์ | Two of you sketching the Giant Swing, then boat noodles someone posted |
| CDSN | สองคนไปดูงานที่ Warehouse 30 ที่เพิ่งได้ยินชื่อ | Two of you at a Warehouse 30 show you just heard about |
| CDSH | สองคนไปเจอจิตรกรรมฝาผนังวัดช่องนนทรี แล้วกินก๋วยเตี๋ยวแถวนั้น | Two of you discover Wat Chong Nonsi's murals, then noodles nearby |
| CFMN | ทุกวันอังคาร คลาสปั้นดินในสตูดิโอย่านราชเทวีกับเพื่อนจากแอปสักคน | Every Tuesday, a pottery studio class in Ratchathewi with one app friend |
| CFMH | สเก็ตช์ตึกแถวแพร่งภูธรกับเพื่อนจากแอปสักคน ป้าร้านก๋วยเตี๋ยวโบกมือทัก | Sketching Phraeng Phuthon's shophouses with one app friend, the noodle aunty waves |
| CFSN | โต๊ะประจำที่เดอะ คอมมอนส์กับเพื่อนจากแอปสักคน หลังดูแกลเลอรี | Your table at The Commons with one app friend after the gallery |
| CFSH | ดูกี่ทอผ้าไหมบ้านครัว แล้วกินข้าวฮาลาล แม่ครัวรู้จักคุณทั้งคู่ | Ban Khrua's silk looms, then halal lunch, the cook knows you both |

#### 📍 Friends from both ends of Bangkok, one free afternoon. Where do you meet?

เพื่อนอยู่กันคนละฝั่งเมือง บ่ายว่างวันเดียว นัดเจอกันที่ไหน?  
`le-meet-halfway` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งตามล่าป๊อปอัปในสยามสแควร์ที่กำลังดังสัปดาห์นี้ | The whole gang hunting a Siam Square pop-up trending this week |
| BDMH | ทุกคนเจอกันที่ปากคลองตลาด แล้วเดินสำรวจตรอกดอกไม้ | Everyone meets at Pak Khlong Talat, then explores the flower lanes |
| BDSN | โต๊ะยาวที่ฟู้ดฮอลล์วัน แบงค็อก ครั้งแรกของทุกคน | A long table at One Bangkok's food hall, first look for everyone |
| BDSH | ทั้งแก๊งตะลุยกินเยาวราช เลือกร้านตามใจ | The whole gang eating through Yaowarat, picking stalls on a hunch |
| BFMN | ก๊วนคุณเดินวนร้านในสยามสแควร์ แล้วต่อสมูทตี้เหมือนเคย | Your crew's lap of Siam Square's shops, then smoothies, as ever |
| BFMH | แก๊งคุณเดินซอยก๋วยเตี๋ยวเรืออนุสาวรีย์ชัยฯ มาตั้งแต่สมัยเรียน | Your gang's walk down the Victory Monument boat noodle alley, since school |
| BFSN | โต๊ะใหญ่ของแก๊งที่เดอะ คอมมอนส์ พนักงานรู้ว่าจะสั่งอะไร | Your gang's big table at The Commons, the staff know your order |
| BFSH | ตลาดสะพานควายกับแก๊ง จานที่ชอบกันมาตั้งแต่สมัยมหาวิทยาลัย | Saphan Khwai market with your gang, the dishes you've loved since uni |
| CDMN | คุณกับเพื่อนอีกคน เดินแกลเลอรีย่านเจริญกรุงที่เพิ่งได้ยินชื่อ | You and one friend, walking Charoenkrung galleries you just heard about |
| CDMH | ขึ้นภูเขาทองกับเพื่อนอีกคน ได้มาสักทีนะ | Climbing the Golden Mount with one friend, about time too |
| CDSN | สองคนนั่งคาเฟ่ในอารีย์ที่มีคนโพสต์เมื่อสัปดาห์นี้ | Two of you in an Ari café someone posted this week |
| CDSH | ขนมไทยสองที่ในตลาดนางเลิ้ง ในที่สุดก็ได้มา | Thai sweets for two at Nang Loeng Market, finally |
| CFMN | วิ่งรอบสวนลุมพินีกับเพื่อนอีกคน ยืดเส้นที่ม้านั่งตัวเดิม | A jog round Lumphini with one friend, same bench to stretch |
| CFMH | เดินเส้นทางประจำกับเพื่อนอีกคน ผ่านเยาวราชทุกวันอาทิตย์ | Walking your route with one friend through Yaowarat, every Sunday |
| CFSN | มุมประจำในคาเฟ่แถวจตุจักรกับเพื่อนอีกคน กางหนังสือกันคนละเล่ม | Your corner of a café by Chatuchak, one friend, books out |
| CFSH | ข้าวหมกฮาลาลที่บ้านครัวกับเพื่อนอีกคน คนทำรู้จักคุณดี | Ban Khrua halal khao mok with one friend, the cook knows you |

#### 🏐 People from the app want a pick-up game this evening. Where do you show up?

คนจากแอปชวนเล่นกีฬาเย็นนี้ คุณไปโผล่ที่ไหน?  
`le-pickup-sport` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะของคนแปลกหน้าเตะฟุตซอลที่สนามย่านลาดพร้าว | A Table of strangers playing futsal at a Lat Phrao pitch |
| BDMH | หกคนไปเรียนมวยไทยครั้งแรกที่ค่ายในบางกอกน้อย | Six of you at a first muay thai class, Bangkok Noi gym |
| BDSN | นั่งดูบอลท่ามกลางฝูงคนที่ราชมังคลา โต๊ะหกคน ไปแบบไม่ได้วางแผน | Watching from the Rajamangala crowd, a Table of six, on a whim |
| BDSH | นั่งกินขนมข้างเวทีมวยราชดำเนินกับคนแปลกหน้าจากแอปหกคน | Ringside snacks at Rajadamnern muay thai with six strangers from the app |
| BFMN | ตีแบดกับก๊วนที่ศูนย์เยาวชนไทย-ญี่ปุ่น ดินแดง เหมือนเคย | Badminton with your crew at the Thai-Japanese Sports Centre, as ever |
| BFMH | เตะตะกร้อตอนเย็นกับก๊วนในซอยย่านบางพลัด ทุกสัปดาห์ | Evening takraw with your crew in a Bang Phlat soi, every week |
| BFSN | เล่นบอร์ดเกมกับก๊วน คาเฟ่ที่ห้วยขวางเก็บโต๊ะไว้ให้ | Board games with your crew, the Huai Khwang café saves your table |
| BFSH | ที่นั่งข้างเวทีมวยไทยกับก๊วนที่สนามมวยเวทีลุมพินี ทุกวันเงินออก | Muay Thai ringside seats with your crew at Lumpinee, every payday |
| CDMN | ตีแบดขาจรกับเพื่อนจากแอปอีกคน ที่คอร์ตในสาทรที่มีคนโพสต์ไว้ | Pick-up badminton with one app friend at a Sathon court someone posted |
| CDMH | เรียนเตะตะกร้อที่ตาข่ายชุมชนฝั่งธนฯ กับเพื่อนจากแอปอีกคน อยากลองทั้งคู่ | Takraw lesson at a Thonburi community net, one app friend, both curious |
| CDSN | เล่นบอร์ดเกมกับเพื่อนจากแอปสองคน ที่คาเฟ่ที่เพิ่งเห็นผ่าน ๆ | Board games with two app friends at a café you spotted |
| CDSH | ก๋วยเตี๋ยวกับเกมตะกร้อในซอยกับเพื่อนจากแอปอีกคน ครั้งแรกที่ได้นั่งดู | Noodles and a soi takraw game, one app friend, first time watching |
| CFMN | ว่ายน้ำกับเพื่อนจากแอปอีกคน เลนประจำที่สระย่านประเวศ | Swim laps with one app friend, your lane at the Prawet pool |
| CFMH | ซ้อมเป้ามวยไทยกับเพื่อนจากแอปอีกคน ครูมวยรู้จักทั้งคู่ | Muay Thai pads with one app friend, the trainer knows you both |
| CFSN | บอร์ดเกมกับเพื่อนจากแอปสองคน โต๊ะประจำแถวอนุสาวรีย์ชัยฯ | Board games with two app friends, your table near Victory Monument |
| CFSH | ดูมวยไทยจากทีวีในร้านก๋วยเตี๋ยวกับเพื่อนจากแอปอีกคน ทุกสัปดาห์ | Muay Thai on the noodle shop's TV with one app friend, weekly |

#### 🎈 A day with your young cousins, and the big central malls are off the list. Where do you go?

วันว่างกับลูกพี่ลูกน้องตัวเล็ก ๆ ห้างใหญ่กลางเมืองไม่เอา จะพาไปไหน?  
`le-young-cousins` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ลูกพี่ลูกน้องทั้งหมดไปลองพายเรือคายัคที่หนองบอน ที่ใคร ๆ ก็โพสต์ | All the cousins trying the Nong Bon kayaks everyone's posting |
| BDMH | พาลูกพี่ลูกน้องทั้งหมดสำรวจพิพิธภัณฑ์เรือพระราชพิธี ดูหัวเรือทองใกล้ ๆ | All the cousins exploring the Royal Barges museum, gold dragons up close |
| BDSN | ทั้งบ้านไปซาฟารีเวิลด์ครั้งแรก นั่งดูยีราฟ | The whole family's first Safari World, watching the giraffes |
| BDSH | ลูกพี่ลูกน้องทั้งหมดนั่งแพคลองลัดมะยม ขนมทุกอย่างยังไม่เคยกิน | All the cousins on a Khlong Lat Mayom raft, every snack untried |
| BFMN | ลูกพี่ลูกน้องทั้งหมดวิ่งเล่นทั่วพิพิธภัณฑ์เด็กกรุงเทพฯ แห่งที่ 2 ทุ่งครุ ทุกปิดเทอม | All the cousins racing round Children's Discovery Museum II, every school holiday |
| BFMH | น้อง ๆ วิ่งรอบเครื่องบินเก่าที่พิพิธภัณฑ์กองทัพอากาศ เหมือนทุกปี | The cousins' yearly run round the Air Force Museum's old planes |
| BFSN | น้อง ๆ ขึ้นชิงช้าสวรรค์ที่เอเชียทีค แล้วต่อของหวาน เหมือนทุกวันหยุด | The cousins' Ferris wheel at Asiatique, then dessert, like every holiday |
| BFSH | ลูกพี่ลูกน้องครบทุกคนที่ร้านก๋วยเตี๋ยวบางลำพู ร้านที่ตายายชอบมาตลอด | All the cousins at the Bang Lamphu noodle shop your grandparents loved |
| CDMN | ก้าวแรกสั่น ๆ บนพื้นกระจกตึกมหานครกับน้องอีกคน | Wobbly first steps on the MahaNakhon glass floor with one cousin |
| CDMH | พาน้องอีกคนเดินสำรวจห้องลองเล่นในมิวเซียมสยาม | With one cousin, exploring Museum Siam's hands-on rooms |
| CDSN | คาเฟ่หนังสือภาพเงียบ ๆ กับน้องอีกคน ร้านที่ผู้ปกครองอีกคนแนะนำมา | A quiet picture-book café with one cousin, a tip from another parent |
| CDSH | ขนมฝรั่งกุฎีจีนสูตรเก่ากับน้องอีกคน ตามหาจนเจอสักที | Kudi Chin's old Portuguese-style cake with one cousin, hunted down at last |
| CFMN | ไถสกู๊ตเตอร์รอบสวนสันติภาพกับน้องอีกคน ทุกวันเสาร์ | Your scooter loop of Santiphap Park with one cousin, every Saturday |
| CFMH | เดินเลียบคลองอ่อนนุชกับน้องอีกคน นับเรือกันอีกรอบ | Walking the On Nut canal with one cousin, counting boats again |
| CFSN | นมชมพูกับน้องอีกคนที่คาเฟ่ย่านพระโขนง ร้านทำให้โดยไม่ต้องสั่ง | Phra Khanong café pink milk with one cousin, made without asking |
| CFSH | โรตีฮาลาลกับน้องอีกคนที่ร้านเก่า ร้านที่จำคุณได้ | Halal roti with one cousin at the old stall that remembers you |

#### ☔ A rainy family day under a roof, away from the big central malls. Where?

วันฝนตกกับครอบครัว อยากอยู่ใต้หลังคา แต่ไม่เอาห้างใหญ่กลางเมือง ไปไหนดี?  
`le-local-mall` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านหลบฝนไปเดินสำรวจร้านอินดี้ในยูเนี่ยน มอลล์ | The whole family exploring Union Mall's indie stalls out of the rain |
| BDMH | ทั้งบ้านเดินสำรวจร้านงานไม้ย่านบางโพใต้กันสาด | The whole family exploring Bang Pho's woodworking shops under the awnings |
| BDSN | มื้อเที่ยงทั้งบ้านที่บุฟเฟ่ต์ในห้างเซ็นทรัล พระราม 9 ร้านที่ใคร ๆ ก็พูดถึง | Family lunch at the Central Rama 9 mall buffet everyone's talking about |
| BDSH | ฉลองทั้งบ้านด้วยอาหารสูตรเก่าที่ลูกพี่ลูกน้องเชียร์นักหนา | A family feast of old recipes a cousin swears by |
| BFMN | โบว์ลิ่งวันฝนตกที่เอสพลานาด รัชดา เลนประจำของครอบครัวมาหลายปี | Rainy-day bowling at Esplanade Ratchada, the family's lanes for years |
| BFMH | ทั้งบ้านเดินซอยมีหลังคาในตลาดวังหลัง แม่ค้าโบกมือทัก | The whole family walking Wang Lang Market's covered lanes, vendors wave |
| BFSN | มื้อเที่ยงของครอบครัวที่ฟู้ดฮอลล์ห้างเซ็นทรัล ลาดพร้าว ทุกหน้าฝน | Family lunch at the Central Ladprao mall food hall, every rainy season |
| BFSH | ร้านแกงร้านโปรดของครอบครัวในเซ็นทรัล พระราม 3 ไม่ต้องเปิดเมนู | The family's favourite curry shop in Central Rama 3, menu unopened |
| CDMN | ตามล่าร้านอินดี้ในเกตเวย์ แอท บางซื่อกับพี่น้อง | Hunting indie shops at Gateway at Bangsue with your sibling |
| CDMH | พาคุณตาคุณยายเดินช้า ๆ ชมพิพิธภัณฑ์เรือพระราชพิธีเป็นครั้งแรก | A slow first walk round the Royal Barges museum with your grandparent |
| CDSN | ของหวานสามที่ที่คาเฟ่ในเดอะมอลล์บางกะปิที่เพิ่งเจอ | Dessert for three at a Mall Bang Kapi café you just found |
| CDSH | มื้อเที่ยงสูตรเก่ากับคุณตาคุณยายที่ร้านในไอทีสแควร์ ที่มีคนโพสต์ไว้ | Old-recipe lunch with your grandparent at an IT Square spot someone posted |
| CFMN | เดินวนห้างเซ็นทรัล อีสต์วิลล์วันฝนตกกับพ่อแม่ เป็นธรรมเนียม | Rainy-day mall laps of Central EastVille with your parents, a ritual |
| CFMH | เดินดูร้านดอกไม้ตลาดเทเวศร์กับคุณตาคุณยาย กางร่มเหมือนทุกครั้ง | Strolling Thewet's flower stalls under umbrellas with your grandparent, as ever |
| CFSN | ดูหนังกับพี่น้องที่เมเจอร์ รัชโยธิน แถวเดิม | A film with your sibling at Major Ratchayothin, the same row |
| CFSH | มื้อเที่ยงที่ศูนย์อาหารเก่าในพาต้า ปิ่นเกล้า ร้านโปรดของคุณตาคุณยาย | Lunch at Pata Pinklao's old food court, your grandparent's favourite |

#### 🪑 Your first Jurrgun Table: four to six strangers at one real place. Which one?

โต๊ะแรกใน Jurrgun คนแปลกหน้า 4 ถึง 6 คน ที่ร้านจริงหนึ่งที่ คุณเลือกโต๊ะไหน?  
`jg-first-table` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | คนแปลกหน้า 6 คน เข้าคลาสเต้นมือใหม่ที่ลิโด้ คอนเน็คท์ | Six strangers, one beginners' dance class at Lido Connect |
| BDMH | คนแปลกหน้า 6 คนเดินตรอกลับ ๆ ของกุฎีจีน ชิมขนมฝรั่ง | Six strangers walking Kudi Chin's hidden lanes, tasting khanom farang |
| BDSN | มื้อเย็นยาว ๆ ที่ร้านในวัน แบงค็อก ที่ใคร ๆ ก็โพสต์ | A long dinner at a One Bangkok spot everyone keeps posting |
| BDSH | คนแปลกหน้า 6 คนแบ่งจานกันกินที่โต๊ะในตลาดนางเลิ้ง | Six strangers sharing plates at a Nang Loeng Market table |
| BFMN | ตีแบดที่คอร์ตประจำในศูนย์เยาวชนไทย-ญี่ปุ่น คราวนี้ 6 คน | Badminton on your court at the Thai-Japanese Sports Centre, six of you |
| BFMH | เดินตลาดนางเลิ้ง 6 คน ป้า ๆ แม่ค้าโบกมือทัก | Walking Nang Loeng Market, six of you, the aunties waving hello |
| BFSN | 6 คนที่คาเฟ่ในอารีย์ ร้านที่เก็บโต๊ะยาวไว้ให้คุณ | Six at the Ari café that saves you the long table |
| BFSH | 6 คนล้อมร้านก๋วยเตี๋ยวในตลาดสะพานใหม่ เจ้าของร้านรู้จักคุณดี | Six around a Saphan Mai noodle stall where the owner knows you |
| CDMN | 4 คนเดินสำรวจสวนคลองช่องนนทรี เงียบ ๆ ช้า ๆ | Four of you exploring Chong Nonsi Canal Park, quiet and slow |
| CDMH | โต๊ะเล็ก ๆ เดินริมคลองทับช้าง คลองที่ไม่มีใครรู้จัก | A small Table walking Khlong Thap Chang, a canal nobody knows |
| CDSN | คาเฟ่จิ๋วย่านลาดพร้าวที่เพื่อนยืนยันว่าต้องไป คุยกันเงียบ ๆ | A tiny Lat Phrao café a friend swears by, quiet talk |
| CDSH | ข้าวแกงสูตรเก่าในตลาดมีนบุรี คนแปลกหน้า 4 คน คุยกันช้า ๆ | Old-style curry rice in Min Buri market, four strangers, slow talk |
| CFMN | โยคะบนสนามหญ้าเบญจกิติ เสื่อไม่กี่ผืนข้างที่ประจำของคุณ | Yoga on the Benjakitti lawn, a few mats beside your spot |
| CFMH | โต๊ะเล็ก ๆ เดินริมคลองบางกอกใหญ่ ทางที่คุณเดินทุกวัน | A small Table on the Khlong Bangkok Yai path you walk daily |
| CFSN | เล่นบอร์ดเกมที่มุมประจำในคาเฟ่ยูเนี่ยน มอลล์ โต๊ะเล็ก ๆ | Board games at your corner of Union Mall's café, a small Table |
| CFSH | กาแฟโบราณเงียบ ๆ ในตลาดคลองเตย ชงให้ก่อนคุณจะสั่ง | Quiet kopi at Khlong Toei Market, poured before you order |

#### 🧳 A newcomer-friendly Table for people new to Bangkok. Which one do you sign up for?

โต๊ะสำหรับคนที่เพิ่งย้ายมากรุงเทพฯ คุณสมัครโต๊ะไหน?  
`jg-newcomer-table` · context: meetup · audience: newcomer, international

| Type | ไทย | English |
|---|---|---|
| BDMN | คนมาใหม่ 6 คนสำรวจแกลเลอรีเจริญกรุง รวมถึงประตูที่ไม่มีป้าย | Six newcomers exploring Charoenkrung's galleries, unmarked doors and all |
| BDMH | คนมาใหม่ 6 คนเดินตามคลองโอ่งอ่างไปตลาดดอกไม้ ไม่ต้องใช้แผนที่ | Six newcomers walking Khlong Ong Ang to the flower market, no map |
| BDSN | คนมาใหม่ 6 คนที่เกตเวย์ แอท บางซื่อ กินมื้อเที่ยงร้านที่มีคนโพสต์ | Six newcomers at Gateway at Bangsue, lunch at a spot someone posted |
| BDSH | ครัวตึกแถวเก่าบนถนนทรงวาด คนแปลกหน้า 6 คนหัดสั่งอาหาร | A Song Wat Road shophouse kitchen, six strangers learning what to order |
| BFMN | รันคลับของคุณวิ่งรอบราชมังคลาฯ ทุกวันเสาร์ คนมาใหม่มาวิ่งด้วย | Every Saturday your run club laps Rajamangala Stadium; newcomers join in |
| BFMH | พาคนมาใหม่ 6 คนเดินโซนเก่าจตุจักร เส้นที่คุณเดินมาตั้งแต่สมัยเรียน | Walking six newcomers through Chatuchak's old sections, your route since uni |
| BFSN | เดอะ คอมมอนส์ ทองหล่อ โต๊ะประจำของคุณ เก็บที่ไว้ให้คนมาใหม่ 6 คน | The Commons Thonglor, your table held for six newcomers |
| BFSH | แผงในตลาดกลางคืนห้วยขวางกับคนมาใหม่ 6 คน ลุงโบกมือทัก | Huai Khwang night market stalls for six newcomers; the uncle waves |
| CDMN | สองคนเดินเตร็ดเตร่ในโถงกว้างของสถานีกลางกรุงเทพอภิวัฒน์ อยากรู้ไปหมด | Two of you wandering Krung Thep Aphiwat's vast hall, curious about everything |
| CDMH | โต๊ะเล็ก ๆ เดินซอยริมคลองลับ ๆ หลังพิพิธภัณฑ์เรือพระราชพิธี | A small Table walking hidden canal lanes behind the Royal Barges Museum |
| CDSN | โต๊ะเล็ก ๆ ที่เฮาส์ สามย่าน ดูหนังที่ไม่มีใครรู้จัก | A small Table at House Samyan, a film none of you know |
| CDSH | มุมริมน้ำเงียบ ๆ ใต้สะพานพระราม 8 ร้านก๋วยเตี๋ยวที่เพิ่งเจอ | A quiet riverside corner under Rama VIII Bridge, noodles you just found |
| CFMN | โต๊ะเล็ก ๆ เดินทางริมคลองลาดพร้าวทุกสัปดาห์ | A small Table walking the Khlong Lat Phrao path every week |
| CFMH | โต๊ะเล็ก ๆ เดินสวนเก่าบางมด ที่คุณโตมา | A small Table walking the Bang Mot orchards you grew up in |
| CFSN | โต๊ะเล็ก ๆ แลกทริกใช้ชีวิตในเมือง ที่คาเฟ่ที่รู้จักคุณดี | A small Table swapping city tips at a café that knows you |
| CFSH | โต๊ะเล็ก ๆ ที่ตลาดพลู ร้านที่ยังจำคุณได้ | A small Table at Talat Phlu stalls that still remember you |

#### 🗣️ An English-friendly Table, Thai and English at one table. Which one?

โต๊ะที่คุยภาษาอังกฤษได้ ไทยปนอังกฤษในโต๊ะเดียว คุณเลือกโต๊ะไหน?  
`jg-language-table` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | คนแปลกหน้า 6 คนสำรวจเอ็มสเฟียร์ เรียกชื่อทุกอย่างสองภาษา | Six strangers exploring EmSphere, naming everything in both languages |
| BDMH | คนแปลกหน้า 6 คนเดินเล่นตลาดเทเวศร์ หัดเรียกชื่อดอกไม้เป็นภาษาไทย | Six strangers strolling Thewet flower market, learning the Thai names |
| BDSN | โต๊ะใหญ่ที่ TCDC คนแปลกหน้าแลกคำศัพท์กันข้างหนังสือดีไซน์ | A big Table at TCDC, strangers swapping words over design books |
| BDSH | อาหารฮาลาลซอยเจริญกรุง 103 ทุกคนลองสั่งเป็นภาษาไทยครั้งแรก | Halal food on Charoen Krung 103, everyone's first try ordering in Thai |
| BFMN | รันคลับที่สวนหลวง ร.9 ทุกสัปดาห์ นับรอบทั้งสองภาษา | Suan Luang Rama IX run club weekly, laps counted in both languages |
| BFMH | เดินริมน้ำวัดอรุณกับแก๊งประจำ ภาษาไทยคล่องขึ้นทุกครั้ง | Wat Arun riverside walk with your crew, the Thai easier each time |
| BFSN | แก๊งที่นัดกันที่คาเฟ่ในไอทีสแควร์ หลักสี่มาหลายปี | The IT Square Lak Si café crew that's met there for years |
| BFSH | ก๋วยเตี๋ยวเรืออนุสาวรีย์ชัยฯ ทั้งโต๊ะสั่งเป็นภาษาไทยอีกรอบ | Victory Monument boat noodles, the whole Table ordering in Thai again |
| CDMN | สองคนเดินสำรวจอุทยาน 100 ปี จุฬาฯ หัดชื่อต้นไม้ภาษาไทย | Two of you exploring Chula Centenary Park, learning plants in Thai |
| CDMH | โต๊ะเงียบ ๆ สำรวจตลาดน้อย ถอดความป้ายร้านเก่า | A quiet Table exploring Talat Noi, decoding old shop signs |
| CDSN | สองคนนั่งคุยที่เดอะ แจม แฟคทอรี่ ลองเล่นมุกภาษาไทยกับคนแปลกหน้า | Two of you chatting at Jam Factory, trying Thai jokes on strangers |
| CDSH | กาแฟช้า ๆ ที่บ้านศิลปิน บ้านริมคลองที่ในที่สุดก็ได้มา | Slow coffee at Baan Silapin, the canal house you finally visit |
| CFMN | สองคนเดินรอบสวนหลวง ร.9 ทุกวันอาทิตย์ สลับภาษากันคุย | Two of you walking Suan Luang Rama IX every Sunday, swapping languages |
| CFMH | เส้นเดินตรอกเก่าย่านสามเสนที่สองคนยังเดินอยู่ คุยกันเป็นภาษาไทย | The old Samsen lanes walk you two still do, chatting in Thai |
| CFSN | คาเฟ่ย่านบางโพ สองคน หยิบสมุดจดศัพท์ออกมาเหมือนทุกที | A Bang Pho café, two of you, vocab notebooks out as always |
| CFSH | ก๋วยเตี๋ยวสองชามเชิงสะพานพระราม 8 สั่งเมนูประจำเป็นภาษาไทย | Noodles for two by Rama VIII Bridge, your order in Thai |

#### 🔁 You join a Regular Table that meets again and again. Which one?

คุณเข้าโต๊ะประจำที่นัดเจอกันเรื่อย ๆ เลือกโต๊ะไหน?  
`jg-join-regular` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะใหญ่เดินตะลุยงานป๊อปอัปที่แฟชั่นไอส์แลนด์ เดือนละงานไม่ซ้ำ | A big Table walking Fashion Island's different pop-up events each month |
| BDMH | โต๊ะใหญ่ตามล่าตลาดเก่าเดือนละที่ เริ่มที่ตลาดหัวตะเข้ | A big Table hunting old markets monthly, starting with Hua Takhe |
| BDSN | โต๊ะใหญ่ไปดูกิ๊กแถว RCA ที่กำลังฮิตในเดือนนั้น | A big Table catching whichever RCA gig is trending that month |
| BDSH | สตรีทฟู้ดลาดพร้าว 101 สำหรับ 6 คน ร้านไหนก็ได้ที่มีคนบอกต่อ | Lat Phrao 101 street food for six, whatever stall someone mentioned |
| BFMN | ทุกวันอาทิตย์ โต๊ะใหญ่เดินรอบ มจธ. บางมด | Every Sunday, a big Table walking the KMUTT Bang Mot campus loop |
| BFMH | 6 คนเดินตลาดบางแค ป้า ๆ ร้านโจ๊กโบกมือทัก | Six of you walking Bang Khae market, the jok aunties waving |
| BFSN | มื้อเย็นคืนวันศุกร์ของโต๊ะใหญ่ที่พาราไดซ์ พาร์ค เป็นกิจวัตรทุกสัปดาห์ | A big Table's Friday dinner at Paradise Park, a weekly ritual |
| BFSH | ข้าวเช้าตลาดคลองเตย ร้านลากเก้าอี้มาให้ 6 ตัวก่อนคุณจะสั่ง | Khlong Toei Market breakfast, six stools pulled up before you order |
| CDMN | โต๊ะเล็ก ๆ ไปสำรวจเขตไม่ซ้ำทุกเดือน เริ่มจากสถานีบางซื่อ | A small Table exploring a different district monthly, from Bang Sue station |
| CDMH | โต๊ะเงียบ ๆ เดินริมคลองที่ไม่คุ้นเดือนละสาย แถววัดหนองแขม | A quiet Table walking an unfamiliar canal monthly, near Wat Nong Khaem |
| CDSN | โต๊ะเล็ก ๆ ลองคาเฟ่แนวรถไฟฟ้าสายสีชมพูที่มีคนโพสต์ เดือนละร้าน | A small Table trying Pink Line cafés someone posted, one a month |
| CDSH | โต๊ะเงียบ ๆ ชิมร้านไม่มีป้ายในตลาดใหม่ดอนเมือง | A quiet Table tasting Talat Mai Don Mueang shops with no signboard |
| CFMN | โต๊ะเล็ก ๆ ปั่นจักรยานรอบสวนรถไฟทุกเช้าวันเสาร์ | A small Table cycling Rot Fai Park every Saturday morning |
| CFMH | รำไทเก๊กเงียบ ๆ ที่สวนเสรีไทย ครูจำชื่อคุณได้ | Quiet tai chi at Seri Thai Park; the teacher knows your name |
| CFSN | แลกหนังสือเดือนละครั้งของโต๊ะเล็ก ๆ ที่คาเฟ่ย่านเอกมัย | A small Table's monthly book swap at an Ekkamai café |
| CFSH | มื้อเที่ยงตลาดวังหลัง โต๊ะเล็ก ๆ แกงมาเสิร์ฟโดยไม่ต้องสั่ง | Wang Lang Market lunch, a small Table, curry served without asking |

#### 🎙️ The team approved you as a Table Host. What does your Regular Table do, and where does it meet?

ทีมงานอนุมัติให้คุณเป็นเจ้าภาพโต๊ะแล้ว โต๊ะประจำของคุณทำอะไร นัดกันที่ไหน?  
`jg-table-host` · context: party · set: table-host

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะใหญ่เดินงานดีไซน์แฟร์ที่ไบเทคมีในเดือนนั้น ไม่ว่างานอะไร | A big Table walking whatever design fair BITEC has that month |
| BDMH | โต๊ะใหญ่เดินจากสวนสันติชัยปราการไปตรอกเก่าไม่ซ้ำทุกเดือน | A big Table walking from Santichaiprakarn to a different old lane monthly |
| BDSN | ร้านในเอ็มควอเทียร์ที่ใคร ๆ ก็โพสต์ จองโต๊ะยาวให้ 6 คน | Whichever EmQuartier restaurant everyone keeps posting, a long table for six |
| BDSH | อาหารทะเลบางขุนเทียนสำหรับทุกคน ร้านที่คนขับแท็กซี่แนะนำมา | Bang Khun Thian seafood for everyone, a tip from a taxi driver |
| BFMN | ทุกเย็นวันอังคาร รันคลับกลุ่มใหญ่ออกจากประตูหน้าสวนเบญจสิริ | Every Tuesday evening, a big run club from Benjasiri's front gate |
| BFMH | ทุกเทศกาลที่เยาวราช ทั้งโต๊ะเดินเส้นประจำของคุณ | Every Yaowarat festival on foot, the whole Table, your route |
| BFSN | ดนตรีสดคืนวันศุกร์ที่แซกโซโฟนผับ โต๊ะประจำของคุณ ม็อกเทลให้ทุกคน | Friday live music at Saxophone Pub, your table, mocktails for all |
| BFSH | สตรีทฟู้ดนวมินทร์ทุกสัปดาห์ โต๊ะยาวตัวเดียว แม่ค้าโบกมือเรียก | Nawamin street food weekly, one long table, the stalls wave you in |
| CDMN | โต๊ะเล็ก ๆ ไปสเก็ตช์ที่ไม่ซ้ำทุกเดือน เริ่มจากทรู ดิจิทัล พาร์ค | A small Table sketching somewhere different monthly, from True Digital Park |
| CDMH | เดินขึ้นภูเขาทอง แล้วลงไปหาตรอกลับ ๆ ข้างล่าง โต๊ะเล็ก ๆ | Climbing the Golden Mount, then a hidden lane below, a small Table |
| CDSN | โต๊ะเล็ก ๆ ตามหาคาเฟ่รอบ Warehouse 30 ทุกเดือน | A small Table's monthly hunt for cafés around Warehouse 30 |
| CDSH | โต๊ะเงียบ ๆ ชมจิตรกรรมวัดช่องนนทรี แล้วไปร้านที่ยังไม่เคยลอง | A quiet Table at Wat Chong Nonsi's murals, then an untried shop |
| CFMN | โยคะวันอาทิตย์ในสวนคลองช่องนนทรี โต๊ะเล็ก ๆ จุดประจำของคุณ | Sunday yoga in Chong Nonsi Canal Park, a small Table, your spot |
| CFMH | โต๊ะเล็ก ๆ เดินผ่านสวนกล้วยไม้ย่านทวีวัฒนาทุกเดือน | A small Table's monthly walk past Thawi Watthana's orchid farms |
| CFSN | คืนดูหนังเล็ก ๆ ที่คาเฟ่ย่านพญาไท ร้านที่เก็บที่นั่งไว้ให้คุณ | Small film night at a Phaya Thai café that saves your seats |
| CFSH | ข้าวเช้าวันอาทิตย์ไม่กี่คนที่ตลาดสะพานควาย ลุงชงกาแฟโบราณให้ | Sunday breakfast for a few at Saphan Khwai, the uncle pouring kopi |

#### 📝 You propose a one-off Table, and the team checks it first. What is it?

คุณเสนอจัดโต๊ะครั้งเดียว ทีมงานตรวจก่อนเปิดรับ โต๊ะนั้นคืออะไร?  
`jg-propose-table` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะใหญ่ปั่นจักรยานริมคลองย่านสายไหม ไปคาเฟ่ที่ไม่มีใครรู้จัก | A big Table cycling Sai Mai's canals to a café nobody knows |
| BDMH | โต๊ะใหญ่ปั่นจักรยานผ่านทุ่งนาลาดกระบัง ไม่มีแผนที่ ไม่มีแผน | A big Table cycling Lat Krabang's rice fields, no map, no plan |
| BDSN | งานเปิดนิทรรศการที่หอศิลป์กรุงเทพฯ แล้วโต๊ะใหญ่นั่งคุยกับชาไทย | A BACC opening, then a big Table over Thai tea |
| BDSH | โต๊ะใหญ่ชิมก๋วยเตี๋ยวริมคลองบางบอนที่เพื่อนยืนยันว่าต้องลอง | A big Table tasting Bang Bon canal noodles a friend swears by |
| BFMN | ฟุตซอลกับแก๊งประจำแถวรามคำแหง เปิดที่ว่าง 6 ที่ให้คนแปลกหน้า | Futsal with your crew near Ramkhamhaeng, six spare spots for strangers |
| BFMH | เล่นว่าวที่สนามหลวงเหมือนทุกหน้าว่าว ชวนทุกคน | Kites at Sanam Luang, like every kite season, everyone invited |
| BFSN | มื้อเที่ยงริมน้ำกลุ่มใหญ่ที่ไอคอนสยาม พนักงานจำชื่อคุณได้ | A big riverside lunch at ICONSIAM; the staff know your name |
| BFSH | ตลาดเก่ามีนบุรี โต๊ะยาวที่เจ้าของร้านเก็บไว้ให้เสมอ | Min Buri's old market, the long table the owner always saves |
| CDMN | โต๊ะเล็ก ๆ ปั่นจักรยานสำรวจ มจธ. บางมด | A small Table exploring the KMUTT Bang Mot campus by bike |
| CDMH | โต๊ะเล็ก ๆ เดินตรอกลับ ๆ ริมคลองบางหลวง | A small Table walking hidden lanes along Khlong Bang Luang |
| CDSN | โต๊ะเล็ก ๆ ที่ช่างชุ่ย ยังไม่มีใครเคยไป | Chang Chui with a small Table, none of you have been |
| CDSH | ขนมไทยโบราณแถวเทเวศร์ที่มีคนโพสต์ไว้ โต๊ะเงียบ ๆ | Old-style sweets by Thewet that someone posted, a quiet Table |
| CFMN | โต๊ะเล็ก ๆ ยืดเหยียดที่จุดประจำในสวนสาธารณะวังทอง 1 | A small Table's stretch at your spot in Wang Thong 1 park |
| CFMH | โต๊ะเล็ก ๆ เดินทุ่งนาหนองจอก ที่คุณโตมาใกล้ ๆ | A small Table walking Nong Chok rice fields you grew up by |
| CFSN | โต๊ะเล็ก ๆ นั่งวาดรูปที่คาเฟ่ศิลปะที่เก็บที่นั่งไว้ให้คุณ | A small Table drawing at the art café that saves your seat |
| CFSH | ก๋วยเตี๋ยวริมถนนสุขสวัสดิ์สำหรับโต๊ะเล็ก ๆ เสิร์ฟโดยไม่ต้องสั่ง | Suk Sawat noodles for a small Table, served without asking |

#### 🧭 You and your Bangkok Buddy set off on your first quest. Where?

คุณกับบัดดี้กรุงเทพฯ ออกเควสต์แรกด้วยกัน ไปไหนดี?  
`jg-first-quest` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ปั่นจักรยานกับคนเยอะ ๆ วันหยุดที่สวนสะพานพระราม 8 ทั้งสองคนอยากลอง | Joining the weekend cycling crowd in Rama VIII Bridge park, both curious |
| BDMH | เดินตามคนแน่น ๆ ริมวัดอรุณ ไปหาซอยริมคลองที่ทั้งสองคนไม่รู้จัก | Follow the Wat Arun crowds to a canal lane neither knows |
| BDSN | คาเฟ่ขนมคนแน่นย่านโชคชัย 4 ที่ใคร ๆ ก็โพสต์ | A packed dessert café on Chokchai 4 everyone keeps posting |
| BDSH | ร้านคนแน่น ๆ ในจ๊อดแฟร์ รัชดา ที่ยังไม่มีใครในสองคนเคยลอง | Jodd Fairs Ratchada's crowded stalls, ones neither of you tried |
| BFMN | รันคลับวันอาทิตย์ที่สวนเสรีไทย แก๊งประจำของคุณ บัดดี้มาด้วย | Seri Thai Park's Sunday run club, your crew, buddy along |
| BFMH | ตลาดน้ำตลิ่งชันคนคึกคัก เดินริมคลองที่คุณรู้จักดี | Busy Taling Chan Floating Market, the canal walk you know well |
| BFSN | ฟู้ดฮอลล์คนแน่นในห้างเซ็นทรัล อีสต์วิลล์ โต๊ะประจำริมหน้าต่าง | Central EastVille's busy mall food hall, your table by the window |
| BFSH | สตรีทฟู้ดรามคำแหงคนแน่น ร้านโปรดของคุณ สั่งสำหรับสองคน | Busy Ramkhamhaeng street food, your favourite stall, ordering for two |
| CDMN | แค่สองคน ได้เดินมหานคร สกายวอล์กสักที | Just you two finally walking the MahaNakhon SkyWalk |
| CDMH | เดินเงียบ ๆ สองคนผ่านชุมชนริมคลองอ่อนนุชที่ยังไม่คุ้น | A quiet walk for two through On Nut's unfamiliar canal communities |
| CDSN | แค่สองคนที่คาเฟ่ไม่มีป้ายแถวบางแค | Just you two at an unmarked café near Bang Khae |
| CDSH | ร้านกาแฟเก่าในตลาดน้อยที่ทั้งสองคนยังไม่เคยลอง | An old Talat Noi coffee shop neither of you has tried |
| CFMN | เดินรอบเซ็นทรัล พระราม 3 ที่คุณเดินทุกสัปดาห์ คราวนี้มีสองคน | The Central Rama 3 lap you do every week, now for two |
| CFMH | เดินเงียบ ๆ ริมคลองเปรมประชากรที่คุณยังรัก คราวนี้สองคน | The quiet Khlong Prem Prachakon walk you still love, for two |
| CFSN | แค่สองคนที่มุมประจำของคุณในคาเฟ่ย่านสาทร | Just the two of you at your corner of a Sathon café |
| CFSH | ข้าวแกงสองจานที่ร้านแพร่งภูธร ร้านที่จำเมนูคุณได้ | Two plates at the Phraeng Phuthon curry shop that knows your order |

#### 📍 This week's buddy quest is in a district neither of you has stamped. What do you do there?

เควสต์บัดดี้สัปดาห์นี้อยู่ในเขตที่ทั้งสองคนยังไม่มีแสตมป์ ไปทำอะไรดี?  
`jg-new-stamp` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | สำรวจซาฟารีเวิลด์ไปกับคนเยอะ ๆ ทั้งสองคนอยากรู้อยากเห็น | Exploring Safari World with the crowds, both of you curious |
| BDMH | เดินสวนกล้วยไม้คนแน่นย่านทวีวัฒนา ญาติแนะนำมา | Walking Thawi Watthana's busy orchid farms, a tip from a cousin |
| BDSN | งานแฟร์อาหารป๊อปอัปคนแน่นแถวอุดมสุข กำลังฮิตสัปดาห์นี้ | A packed pop-up food fair near Udom Suk, trending this week |
| BDSH | สั่งตามที่คนแปลกหน้ากินในตลาดทุ่งครุพลาซ่าคนแน่น | Ordering whatever strangers eat at busy Tungkru Plaza Market |
| BFMN | วิ่งวันอาทิตย์แบบเดิม ย้ายไปรอบวิทยาเขตเกษตรฯ ที่คนเยอะ | The same Sunday run, moved to the busy Kasetsart campus loop |
| BFMH | เดินตลาดเก่าหัวตะเข้คนคึกคัก ธรรมเนียมวันอาทิตย์ของคุณย้ายมาทางตะวันออก | Walking Hua Takhe's busy old market, your Sunday ritual moved east |
| BFSN | ชั่วโมงกาแฟของแก๊งคุณ ย้ายมาคาเฟ่คนเยอะย่านวังทองหลาง | Your gang's coffee hour, moved to a busy Wang Thonglang café |
| BFSH | ตลาดกลางคืนโชคชัย 4 กับแก๊ง กินเมนูโปรดของคุณ | Chokchai 4 night market with the gang, eating your favourites |
| CDMN | แค่สองคนสำรวจวิทยาเขต สจล. ลาดกระบัง | Just you two exploring the KMITL campus in Lat Krabang |
| CDMH | สองคนสำรวจเครื่องบินเก่าในพิพิธภัณฑ์กองทัพอากาศ | Two of you exploring old planes at the Air Force Museum |
| CDSN | กาแฟสองแก้วที่คาเฟ่เงียบ ๆ ถนนนวมินทร์ที่มีคนบอกต่อ | Coffee for two at a quiet Nawamin café someone mentioned |
| CDSH | ก๋วยเตี๋ยวสองชามที่ร้านริมคลองสะพานสูงที่ไม่มีป้าย | Two bowls at a Saphan Sung canal shop with no signboard |
| CFMN | พิลาทิสประจำสัปดาห์ สองคน ที่สตูดิโอย่านบางกะปิ | Your weekly pilates, two of you, at a Bang Kapi studio |
| CFMH | เดินริมคลองตอนเย็นที่สองคนไม่เคยพลาด คราวนี้ที่ทุ่งครุ | The evening canal walk you two never skip, now in Thung Khru |
| CFSN | คาเฟ่เงียบ ๆ ในไอทีสแควร์ หลักสี่ หยิบหนังสือที่พกมาเสมอ | A quiet IT Square Lak Si café, the books you always bring |
| CFSH | ก๋วยเตี๋ยวสูตรเก่าสองชามริมคลองทวีวัฒนา เมนูที่สั่งมาตั้งแต่สมัยเรียน | Two old-style bowls by Thawi Watthana's canals, your order since school |

#### 👋 Someone from your Table is in People I Met, and you both want to meet again. Where?

คนจากโต๊ะของคุณอยู่ในคนที่เจอ และทั้งสองคนอยากเจอกันอีก ไปที่ไหนดี?  
`jg-met-again` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งโต๊ะเข้าคลาสเต้นซัลซ่าครั้งแรกแถวศูนย์วัฒนธรรมแห่งประเทศไทย | The whole Table's first salsa dance class by the Cultural Centre |
| BDMH | ทั้งโต๊ะเดินเล่นซอยริมคลองบางกอกน้อย ไม่ใช้แผนที่ | The whole Table wandering Bangkok Noi's canal lanes, no map |
| BDSN | ทั้งโต๊ะไปร้านในสยามสแควร์ที่เพื่อนยืนยันว่าต้องลอง | The whole Table at a Siam Square spot a friend swears by |
| BDSH | ทั้งโต๊ะไปตลาดนัดปัฐวิกรณ์ ลองร้านที่กำลังฮิต | The whole Table at Pattavikorn Market, trying whatever's trending |
| BFMN | ทั้งโต๊ะไปโบว์ลิ่งที่ซีคอนสแควร์ จองเลนประจำไว้แล้ว | The whole Table bowling at Seacon Square, your lane booked |
| BFMH | ทั้งโต๊ะเดินขึ้นภูเขาทองอีกรอบ วิวโปรดของคุณ | The whole Table climbing the Golden Mount again, your favourite view |
| BFSN | ทั้งโต๊ะไปจ๊อดแฟร์ รัชดา แม่ค้าโบกมือเรียกคุณ | The whole Table at Jodd Fairs Ratchada, the vendors wave you in |
| BFSH | ต่อโต๊ะให้ทุกคนที่ร้านประจำในอารีย์ | Push tables together for everyone at your stall in Ari |
| CDMN | แค่สองคนปั่นจักรยานลัดซอยย่านยานนาวาไปคาเฟ่ใหม่ | You two cycling Yan Nawa's back sois to a new café |
| CDMH | แค่สองคนเดินเล่นตรอกลับ ๆ แถววัดยานนาวา | Just you two wandering hidden lanes by Wat Yannawa |
| CDSN | สองคนที่คาเฟ่ย่านตลาดพลูที่เพิ่งเจอ | Two of you at a Talat Phlu café you just found |
| CDSH | มื้อเที่ยงช้า ๆ สองคนริมคลองบางกอกใหญ่ ร้านลับที่เจ้าภาพโต๊ะแนะนำ | Slow lunch for two on Khlong Bangkok Yai, the host's secret tip |
| CFMN | สองคนวิ่งอุทยาน 100 ปี จุฬาฯ ตอนพระอาทิตย์ตก เส้นประจำของคุณ | Two of you running Chula Centenary Park at sunset, your route |
| CFMH | สองคนเดินริมคลองเงียบ ๆ แถววัดมหาบุศย์ ยังสวยเหมือนเดิม | The quiet canal walk by Wat Mahabut, two of you, still lovely |
| CFSN | สองคนที่คาเฟ่ในเดอะ แจม แฟคทอรี่ ที่เก็บที่นั่งไว้ให้คุณ | Two of you, the Jam Factory café that saves your seat |
| CFSH | ก๋วยเตี๋ยวสองชามแถววัดหนองแขม ร้านยังจำคุณได้ | Noodles for two by Wat Nong Khaem; the shop remembers you |

#### ➕ A Table allows a +1, so you send a friend the invite link. Where to?

โต๊ะนี้รับ +1 ได้ คุณส่งลิงก์ชวนเพื่อนมาด้วย ไปไหนดี?  
`jg-plus-one` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะใหญ่ไปปีนผาที่ยิมย่านเอกมัยที่ยังไม่มีใครรู้จัก | A big Table climbing at an Ekkamai gym none of you know |
| BDMH | โต๊ะใหญ่สำรวจริมน้ำเก่าบางคอแหลม พาเพื่อนมาด้วย | A big Table exploring Bang Kho Laem's old riverside, friend in tow |
| BDSN | โต๊ะเต็มที่เมเจอร์ รัชโยธิน ดูหนังที่ยังไม่มีใครดู | The whole Table at Major Cineplex Ratchayothin, a film nobody has seen |
| BDSH | โต๊ะยาวที่ร้านใหม่บนถนนศรีวราที่เพื่อนเล่าให้ฟัง | A long Table at a new Sriwara Road stall your friend mentioned |
| BFMN | แก๊งประจำตีแบดที่สวนหนองจอกอีกรอบ เพื่อนลงเป็นตัวสำรอง | Your crew's badminton at Nong Chok Park again, your friend subbed in |
| BFMH | ทั้งโต๊ะเดินริมคลองบางหลวง เส้นประจำของคุณ เพื่อนเดินไปด้วย | The whole Table on Khlong Bang Luang, your route, friend walking along |
| BFSN | ห้องคาราโอเกะประจำในยูเนี่ยน มอลล์ ทั้งแก๊งบวกเพื่อนของคุณ | Your booth at Union Mall karaoke, the whole crew plus your friend |
| BFSH | ทั้งโต๊ะนั่งม้านั่งในตลาดย่านสายไหมที่จับจองมาหลายปี | The whole Table on the Sai Mai market bench, held for years |
| CDMN | โต๊ะเล็ก ๆ ไปเวิร์กช็อปป๊อปอัปที่ลิโด้ คอนเน็คท์ พาเพื่อนไปด้วย | A small Table at a Lido Connect pop-up workshop, friend included |
| CDMH | โต๊ะเล็ก ๆ เดินซอยริมคลองลัดมะยม ไม่คุ้นสักที่ | A small Table walking the Khlong Lat Mayom lanes, all unfamiliar |
| CDSN | โต๊ะเล็ก ๆ ที่คาเฟ่แถวอ่อนนุชที่เพื่อนไปเจอมา | A small Table at an On Nut café your friend found |
| CDSH | ก๋วยเตี๋ยวสูตรเก่าหัวมุมซอยแถวถนนสุขสวัสดิ์ โต๊ะเล็ก ๆ | Old-style noodles round a corner off Suk Sawat, a small Table |
| CFMN | พายเรือประจำสัปดาห์ของโต๊ะเล็ก ๆ ที่ศูนย์กีฬาทางน้ำหนองบอน | A small Table's weekly paddle at Nong Bon Water Sports Centre |
| CFMH | โต๊ะเล็ก ๆ เดินตลาดน้ำตลิ่งชัน ป้า ๆ โบกมือทัก | A small Table walking Taling Chan's canal market; the aunties wave |
| CFSN | โต๊ะเล็ก ๆ ที่คาเฟ่ย่านสีลมที่จำเมนูคุณได้ | A small Table at the Silom café where they know your order |
| CFSH | ร้านก๋วยเตี๋ยวเก่าย่านบางโพ โต๊ะเล็ก ๆ ให้เพื่อนลองเมนูของคุณ | Bang Pho's old noodle shop, a small Table, friend trying your order |

#### 💬 The Table Host's icebreaker works, and your Table become friends. Where do you meet next?

คำถามละลายพฤติกรรมของเจ้าภาพโต๊ะได้ผล โต๊ะคุณกลายเป็นเพื่อนกัน นัดครั้งหน้าที่ไหน?  
`jg-icebreaker` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้ง 6 คนไขเกมใหม่ที่ Puzzle Room ซอยสุขุมวิท 18 | All six cracking a new Puzzle Room game off Sukhumvit 18 |
| BDMH | ทั้ง 6 คนสำรวจตรอกผ้าพาหุรัดกับขนมอินเดีย | All six of you exploring Phahurat's fabric lanes and Indian sweets |
| BDSN | ทั้ง 6 คนขึ้นรูฟท็อปตึกมหานครเป็นครั้งแรก ม็อกเทลในมือ | All six on MahaNakhon's rooftop for the first time, mocktails |
| BDSH | ทั้ง 6 คนตะลุยล่าร้านอร่อยรอบวัดหลักสี่ | All six on a stall hunt round Wat Lak Si |
| BFMN | ทั้ง 6 คนไปคลาสเต้นเคป๊อปที่คุณเรียนทุกสัปดาห์ | All six at the K-pop dance class you take every week |
| BFMH | ทั้ง 6 คนเดินรอบวัดในบางเขน เส้นที่คุณเดินทุกวันอาทิตย์ | All six on the Bang Khen temple walk you do every Sunday |
| BFSN | ทั้ง 6 คนไปคืนกิ๊กอินดี้ประจำเดือนที่ลิโด้ คอนเน็คท์ | All six at Lido Connect's monthly indie gig night |
| BFSH | ทั้ง 6 คนที่ตลาดใหม่ดอนเมือง ร้านประจำ เมนูโปรดให้ทุกคน | All six at Talat Mai Don Mueang, your stall, favourites for everyone |
| CDMN | คุณกับอีกสองคน ได้เดินสวนลอยฟ้าเจ้าพระยาสักที | You and two others finally walking Chao Phraya Sky Park |
| CDMH | 3 คนสำรวจสวนเก่าบางมด | Three of you exploring Bang Mot's old orchards |
| CDSN | 3 คนที่คาเฟ่แถวปุณณวิถีที่มีคนบอกต่อมา | Three of you at a Punnawithi café you got a tip about |
| CDSH | 3 คนในคาเฟ่ตึกแถวเก่าลับ ๆ ริมคลองโอ่งอ่าง | Three of you in a hidden Khlong Ong Ang shophouse café |
| CFMN | 3 คนวิ่งรอบวิทยาเขตเกษตรฯ อีกรอบ | Three of you running the Kasetsart campus loop again |
| CFMH | 3 คนเดินริมคลองประเวศ เส้นที่เดินมาตั้งแต่สมัยเรียน | Three of you on the Prawet canal walk you've done since school |
| CFSN | 3 คนที่มุมประจำในคาเฟ่ย่านบางนา | Three of you at your corner of a Bang Na café |
| CFSH | ก๋วยเตี๋ยว 3 ชามที่ร้านในสะพานสูงที่ยังจำคุณได้ | Three bowls at a Saphan Sung noodle shop that still remembers you |

#### 📊 Your Regular Table's chat has a poll: where do you meet next month? You pick…

แชตโต๊ะประจำมีโพล เดือนหน้าจะนัดกันที่ไหน คุณเลือก…  
`jg-table-poll` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งโต๊ะไปโบว์ลิ่งเกมแรกที่บลูโอ เอสพลานาด รัชดา | The whole Table bowling a first game at Blu-O Esplanade Ratchada |
| BDMH | ทั้งโต๊ะเดินเล่นทุ่งนาคลองสามวา ไม่ใช้แผนที่ | The whole Table wandering Khlong Sam Wa's rice fields, no map |
| BDSN | ทั้งโต๊ะไปคอนเสิร์ตที่ศูนย์วัฒนธรรมฯ ที่ใคร ๆ ก็พูดถึง | The whole Table at a Cultural Centre concert everyone's talking about |
| BDSH | ทั้งโต๊ะตะลุยกินสตรีทฟู้ดย่านบางนาที่มีคนโพสต์ | The whole Table eating through Bang Na street food someone posted |
| BFMN | ทั้งโต๊ะไปสตูดิโอปีนผาประจำย่านพระโขนงอีกรอบ | The whole Table at your climbing studio again, Phra Khanong |
| BFMH | ทั้งโต๊ะเดินรอบสนามหลวงตอนรุ่งสาง ธรรมเนียมประจำเดือน | The whole Table's dawn walk round Sanam Luang, a monthly ritual |
| BFSN | ทั้งโต๊ะไปร้านริมน้ำประจำแถวพระราม 3 พนักงานโบกมือทัก | The whole Table at your Rama III riverside restaurant, the staff wave |
| BFSH | ข้าวหน้าเป็ดย่านบางรักสำหรับทั้งโต๊ะ เสิร์ฟโดยไม่ต้องสั่ง | Bang Rak roast duck rice for the whole Table, served without asking |
| CDMN | 3 คนตามหาภาพมิวรัลในตลาดน้อย | Three of you hunting Talat Noi's murals |
| CDMH | 3 คนเดินทางริมน้ำที่ยังไม่เคยไปผ่านวัดบางปะกอก | Three of you walking an untried riverside path past Wat Bang Pakok |
| CDSN | 3 คนที่คาเฟ่ริมน้ำบางซื่อที่ยังไม่มีใครโพสต์ | Three of you at a Bang Sue riverside café nobody has posted |
| CDSH | กาแฟนาน ๆ 3 คนหลังประตูไม่มีป้าย ในย่านเก่าบางคอแหลม | Long coffee for three behind an unmarked door, old Bang Kho Laem |
| CFMN | 3 คนเดินสวนคลองช่องนนทรีทุกเย็นวันพฤหัส | Three of you walking Chong Nonsi Canal Park every Thursday evening |
| CFMH | 3 คนเดินริมคลองแสนแสบ มีนบุรี ถิ่นของคุณ | Three of you on Min Buri's Saen Saep walk, your home turf |
| CFSN | 3 คนที่คาเฟ่ในเซ็นทรัล พระราม 2 ที่เก็บที่นั่งไว้ให้คุณ | Three at the Central Rama 2 café that saves your seat |
| CFSH | 3 คนที่ร้านก๋วยเตี๋ยววังทองหลางที่คุณกินมาตั้งแต่เด็ก | Three of you at the Wang Thonglang noodles you grew up on |

#### 🌙 A great Table ends and nobody wants to go home. What's the after-plan?

โต๊ะสนุกจนจบแล้วไม่มีใครอยากกลับบ้าน แผนต่อคืออะไร?  
`jg-after-table` · context: meetup · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | ทุกคนไปเต้นยันตี 2 ที่คลับย่านข้าวสารที่ยังไม่มีใครรู้จัก | Everyone dancing till 2 am at a Khao San club nobody knows |
| BDMH 🌅 | นัดกันใหม่ 6 โมงเช้า ไปสำรวจตลาดวังหลังกันทั้งโต๊ะ | Regroup at 6 am to explore Wang Lang Market, the whole Table |
| BDSN 🌙 | ทุกคนขึ้นชิงช้าสวรรค์เอเชียทีคตอนกลางคืนเป็นครั้งแรก | Everyone on the Asiatique Ferris wheel for a first night ride |
| BDSH 🌙 | ทั้งโต๊ะไปตลาดห้วยขวางตอนเที่ยงคืน ร้านที่มีคนโพสต์ไว้ | The whole Table at Huai Khwang market at midnight, stalls someone posted |
| BFMN 🌅 | 6 โมงเช้า ทั้งโต๊ะวิ่งสวนสันติภาพอีกรอบ | At 6 am the whole Table runs Santiphap Park again |
| BFMH 🌅 | 6 โมงเช้า แก๊งเก่าเดินเลียบกำแพงเก่าเกาะรัตนโกสินทร์ | At 6 am, the old crew walking Rattanakosin's old walls |
| BFSN 🌙 | โต๊ะประจำที่บราวน์ชูการ์ยันเที่ยงคืน แจ๊สสดให้ทุกคน | Your table at Brown Sugar until midnight, live jazz for everyone |
| BFSH 🌙 | สตรีทฟู้ดจ๊อดแฟร์ รัชดา สำหรับทุกคนจนเที่ยงคืน แม่ค้าโบกมือทัก | Jodd Fairs Ratchada street food for everyone till midnight; the vendor waves |
| CDMN 🌅 | 7 โมงเช้า 3 คนปั่นจักรยานไปคาเฟ่ที่ไม่มีใครรู้จัก | At 7 am, three of you cycling to a café nobody knows |
| CDMH 🌅 | ตื่น 6 โมงเช้า 3 คนสำรวจตรอกรอบวัดสุทัศน์ | Up at 6 am, three of you exploring lanes round Wat Suthat |
| CDSN 🌙 | 3 คนได้ลองคาเฟ่ย่านบางกะปิที่เปิดถึงตี 1 สักที | Three finally trying that Bang Kapi café open till 1 am |
| CDSH 🌙 | ก๋วยเตี๋ยวเที่ยงคืน 3 คนในตึกแถวไม่มีป้ายย่านบางซื่อ | Midnight noodles for three in an unmarked Bang Sue shophouse |
| CFMN 🌅 | ยืดเหยียด 6 โมงเช้ากับอีกสองคน ที่จุดประจำในสวนสันติชัยปราการ | 6 am stretch with two of them, your spot, Santichaiprakarn Park |
| CFMH 🌅 | 6 โมงเช้า เดินป่าชายเลนบางขุนเทียนเส้นเดิม มีอีกสองคนตามมา | At 6 am, the same Bang Khun Thian mangrove walk, two along |
| CFSN 🌙 | อีกสองคนนั่งต่อกับคุณที่มุมประจำในคาเฟ่จนเที่ยงคืน | Two of them stay with you at your corner café until midnight |
| CFSH 🌅 | กาแฟโบราณ 3 แก้วตอน 7 โมงเช้า ป้า ๆ ที่ตลาดสะพานใหม่ชงให้ก่อนคุณสั่ง | 7 am kopi for three; Saphan Mai's aunties pour before you order |

#### 💼 A coworker joins you at a Table for the first time. Which one?

เพื่อนร่วมงานมาโต๊ะกับคุณเป็นครั้งแรก เลือกโต๊ะไหนดี?  
`jg-coworker-table` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะใหญ่สำรวจงานดีไซน์แฟร์ที่ใคร ๆ ก็โพสต์ ที่ศูนย์ฯ สิริกิติ์ | A big Table exploring the design fair everyone's posting, Queen Sirikit Centre |
| BDMH | โต๊ะใหญ่เดินไปชมจิตรกรรมวัดช่องนนทรีครั้งแรก | A big Table's first walk to Wat Chong Nonsi's murals |
| BDSN | โต๊ะคึกคักที่นิทรรศการเพิ่งเปิดในเอ็มสเฟียร์ | A lively Table at an EmSphere exhibition that just opened |
| BDSH | โต๊ะใหญ่ชิมร้านเก่าย่านบางลำพูที่เพื่อนยืนยันว่าต้องลอง | A big Table tasting Bang Lamphu's old stalls a friend swears by |
| BFMN | คลาสปั่นจักรยานในสตูดิโอวันเสาร์กลุ่มใหญ่ที่ไม่เคยพลาด พาเพื่อนร่วมงานไปด้วย | The big Saturday spin studio class you never skip, coworker along |
| BFMH | เดินตรอกเก่าสำเพ็งกับแก๊งประจำทุกเดือน พาเพื่อนร่วมงานไปด้วย | The old Sampheng lanes your crew walks every month, coworker along |
| BFSN | บอร์ดเกมคืนวันศุกร์กับแก๊งเก่า แจกไพ่ให้เพื่อนร่วมงานด้วย | Friday board games with the old gang, your coworker dealt in |
| BFSH | สตรีทฟู้ดดินแดง ลุงเริ่มทำ 6 จานทันทีที่นั่งลง | Din Daeng street food; the uncle starts six orders as you sit |
| CDMN | สองคนสำรวจแกลเลอรีศิลปะในริเวอร์ซิตี้ | Two of you exploring River City's art galleries |
| CDMH | สองคนเดินไปเจอริมน้ำวัดกัลยาณมิตร | Two of you discovering Wat Kalayanamit's riverside on foot |
| CDSN | แค่สองคนที่คาเฟ่แถว สจล. ที่มีคนแนะนำ | Just you two at a KMITL café someone recommended |
| CDSH | มื้อเที่ยงเงียบ ๆ ที่ฟาร์มนาข้าวหนองจอกที่เพิ่งได้ยินชื่อ | Quiet lunch at a Nong Chok rice farm you just heard about |
| CFMN | แค่สองคนเดินรอบสวนสันติภาพเส้นเดิมแบบสบาย ๆ | Just you two on the same easy Santiphap Park loop |
| CFMH | สองคนเดินไปท่าเรือวัดเทพลีลา เส้นที่คุณเดินทุกวัน | You two at the Wat Thepleela pier, the walk you take daily |
| CFSN | โต๊ะเล็ก ๆ ที่คาเฟ่ถนนจันทน์ที่จำเมนูคุณได้ | A small Table at the Chan Road café that remembers your order |
| CFSH | ก๋วยเตี๋ยวสูตรเก่าสองชามแถววัดราชโอรสาราม เก้าอี้ประจำข้างพัดลม | Two old-style bowls by Wat Ratchaorasaram, your stool by the fan |

#### 💘 You switched on 💘 Open to something more. Which Table do you sign up for?

คุณเปิด 💘 เปิดใจมากกว่าเพื่อนแล้ว จะสมัครโต๊ะไหน?  
`jg-open-to-more` · context: date · set: open-to-more

| Type | ไทย | English |
|---|---|---|
| BDMN | คนแปลกหน้า 6 คนในคลาสเต้น สลับคู่ทุกเพลง | Six strangers at a dance class, partners swapped each song |
| BDMH | 6 คนสำรวจตรอกเก่าท่าเตียนตอนโพล้เพล้ | Six of you exploring Tha Tien's old lanes at dusk |
| BDSN | มื้อเย็น 6 คนที่ร้านในสามย่านมิตรทาวน์ที่มีคนโพสต์ | Dinner for six at a Samyan Mitrtown spot someone posted |
| BDSH | 6 คนแบ่งกันกินในครัวอินเดียไม่มีป้ายในพาหุรัด | Six sharing dishes at an unmarked Indian kitchen in Phahurat |
| BFMN | ตีแบดทุกสัปดาห์ 6 คน มีคนใหม่อยู่ฝั่งตรงข้ามเน็ต | Badminton every week, six of you, someone new across the net |
| BFMH | 6 คนเดินตรอกเก่าแพร่งภูธร ป้า ๆ โบกมือทัก | Six of you walking Phraeng Phuthon's old lanes, the aunties waving |
| BFSN | โต๊ะประจำที่ร้านดนตรีสดย่านห้วยขวาง ม็อกเทลสำหรับ 6 คน | Your table at a Huai Khwang live house, mocktails for six |
| BFSH | สตรีทฟู้ดลาดพร้าว 101 สำหรับ 6 คน แม่ครัวจำชื่อคุณได้ | Lat Phrao 101 street food for six; the cook knows your name |
| CDMN | 4 คนไปรู้จักสวนธนบุรีรมย์ เดินเล่นตอนพระอาทิตย์ตก | Four of you discovering Thonburirom Park on a sunset walk |
| CDMH | 4 คนเดินเล่นตรอกเก่าลับ ๆ ย่านสามเสนตอนโพล้เพล้ | Four of you wandering hidden old Samsen lanes at dusk |
| CDSN | 4 คนได้นั่งในลานริมน้ำของร้านหนังสือแคนดิดสักที | Four of you finally sitting in Candide Books' riverside courtyard |
| CDSH | 4 คนนั่งกาแฟโบราณในร้านลับหัวมุมย่านบางรัก | Four of you sharing old-style coffee round a corner in Bang Rak |
| CFMN | 4 คนที่สตูดิโอโยคะย่านพญาไท เป็นสมาชิกมาหลายปี | Four of you at a Phaya Thai yoga studio, members for years |
| CFMH | 4 คนเดินริมคลองภาษีเจริญ ถิ่นของคุณ | Four of you on the Khlong Phasi Charoen walk, your home turf |
| CFSN | 4 คนที่คาเฟ่มุมประจำริมสะพานพระราม 7 แลกหนังสือกัน | Four at your corner café by Rama VII Bridge, books swapped |
| CFSH | 4 คนที่ร้านประจำในฟู้ดคอร์ตไอทีสแควร์ อาหารมาโดยไม่ต้องสั่ง | Four at your IT Square food court stall, plates arriving without asking |

### Landmarks and districts (19)

#### ✈️ A friend flies in for just one day and you're the guide. The plan?

เพื่อนบินมาเที่ยวแค่วันเดียว คุณเป็นไกด์ จะพาไปไหน?  
`visitor` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ปิดวันด้วยการยกแก๊งไปเต้นคลับย่าน RCA ที่ไม่มีใครเคยไปสักคน | The crew ends the day dancing at an RCA club nobody's tried |
| BDMH | พาแก๊งเดินสำรวจตรอกหลังวัดอรุณ | Lead the gang to explore the lanes behind Wat Arun |
| BDSN | ยกทุกคนไปกินมื้อเที่ยงยาว ๆ วิวแม่น้ำที่ไอคอนสยาม ร้านที่เพื่อนเชียร์ว่าต้องลอง | Everyone to ICONSIAM for a long river-view lunch a friend swears by |
| BDSH | ยกแก๊งไปกินข้าวหมกไก่ฮาลาลในซอยบ้านครัว ครั้งแรกของทุกคน | The crew's first halal khao mok, down a Ban Khrua soi |
| BFMN | พาเพื่อนที่มาเที่ยวไปตีแบดกับก๊วนที่ดินแดง คอร์ตเดิมเหมือนทุกครั้ง | Your guest joins the crew's Din Daeng badminton, same court as always |
| BFMH | พาแก๊งเดินเส้นเก่าย่านดุสิต เส้นที่พาแขกทุกคนมาเดินเสมอ | The old Dusit walk you always give visitors, gang in tow |
| BFSN | มื้อเย็นริมน้ำที่เอเชียทีคกับแก๊ง โต๊ะที่จองไว้ทุกครั้ง | Riverfront dinner at Asiatique with the gang, the table you always book |
| BFSH | ค่ำ ๆ ที่เยาวราช ทั้งแก๊งนั่งร้านเจ้าประจำ ของเด็ดเต็มโต๊ะ | Yaowarat after dark, the gang at your stall, the table full |
| CDMN | พาเพื่อนเดินไล่แกลเลอรีย่านเจริญกรุง ดูนิทรรศการที่เพิ่งเปิดสัปดาห์นี้ | Gallery-hopping Charoenkrung with your guest, a show that opened this week |
| CDMH | เดินเลียบคลองโอ่งอ่างกันสองคน แล้วเลี้ยวเข้าตรอกเก่าที่ทั้งสองคนไม่เคยเดิน | Walk Khlong Ong Ang together, then old lanes neither of you knows |
| CDSN | ไล่คาเฟ่อารีย์สองร้านตามที่บาริสตาแนะนำมา นั่งคุยกันทั้งเช้า | Two Ari cafés, on a tip from a barista, chatting all morning |
| CDSH | ดูหุ่นละครเล็กที่บ้านศิลปิน คลองบางหลวง นั่งริมคลอง ครั้งแรกของทั้งสองคน | Baan Silapin's puppet show by the canal, a first for you both |
| CFMN | วิ่ง 5 กิโลรอบสวนเบญจสิริเส้นเดิม เพื่อนที่มาเที่ยววิ่งหอบอยู่ข้าง ๆ | Jogging the same 5k round Benjasiri Park, your guest puffing alongside |
| CFMH | เดินสวนลุมพินีตอน 6 โมงเช้า ป้า ๆ ที่รำไทเก๊กโบกมือทักทั้งสองคน | A 6am Lumphini walk. The tai chi aunties wave you both through |
| CFSN | บรันช์ที่คาเฟ่ประจำย่านเอกมัย ที่นั่งริมหน้าต่างของคุณยังว่างรออยู่ | Brunch at your Ekkamai café, your seat by the window still free |
| CFSH | ชมเรือนไม้สักในพิพิธภัณฑ์บ้านเจ้าพระยาบดินทรเดชา แล้วไปกินข้าวร้านประจำแถวนั้น | The Bodindecha museum's teak houses, then lunch at your stall nearby |

#### 📸 The Bangkok photo you'd most want on your phone:

รูปกรุงเทพฯ ที่คุณอยากมีในมือถือที่สุด:  
`photo` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | วิ่งกลุ่มครั้งแรกกับคนแปลกหน้า ข้ามสกายวอล์กสวนเบญจกิติ | Your first group run with strangers, crossing the Benjakitti skywalk |
| BDMH | แก๊งปั่นจักรยานกลางทุ่งนาคลองสามวา มาครั้งแรกกันทุกคน | The gang on bikes in Khlong Sam Wa's rice fields, all first-timers |
| BDSN | คืนเปิดนิทรรศการคนแน่นที่หอศิลป์กรุงเทพฯ คนแปลกหน้าคุยกันใต้งานศิลปะ | A packed opening night at BACC, strangers talking under the art |
| BDSH | โต๊ะแน่น ๆ ที่ร้านอินเดียย่านพาหุรัด แกงทุกจานเพิ่งเคยลอง ทุกคนเอื้อมข้ามโต๊ะ | A crowded Phahurat table, every curry a first, everyone reaching across |
| BFMN | ชมรมบาสเหงื่อท่วมยิ้มกว้าง หลังเกมประจำสัปดาห์แถวถนนประชาสงเคราะห์ | Your basketball club, sweaty and grinning after the weekly Pracha Songkhro game |
| BFMH | แก๊งเตะตะกร้อในสวนสราญรมย์ ทุกสัปดาห์ตั้งแต่สมัยเรียน | The gang's takraw game in Saranrom Park, every week since school |
| BFSN | แก๊งเดิมเบียดกันรอบโต๊ะเดียวที่จ๊อดแฟร์ รัชดา หัวเราะไม่หยุด | The same crowd squeezed round one table at Jodd Fairs, mid-laugh |
| BFSH | โต๊ะสตรีทฟู้ดเสียงดังถนนแปลงนาม เพื่อนกลุ่มเดิมทุกปี | A loud Plaeng Nam street food table, same friends every year |
| CDMN | โถงใหญ่ของสถานีกลางกรุงเทพอภิวัฒน์ในแสงเช้า ถ่ายตอนเดินเล่นคนเดียวครั้งแรก | Krung Thep Aphiwat's huge hall in morning light, a first solo wander |
| CDMH | หมอกยามเช้าบนสะพานไม้ป่าชายเลนบางขุนเทียน ไปเดินสำรวจคนเดียว | Mist on the Bang Khun Thian mangrove boardwalk, explored alone at dawn |
| CDSN | แดดพาดโต๊ะในคาเฟ่ที่ทรู ดิจิทัล พาร์ค ร้านที่บังเอิญเดินเจอคนเดียว | Sunlight across a True Digital Park café table, stumbled on alone |
| CDSH | หน้าบันแบบจีนของวัดราชโอรสาราม ถ่ายจากม้านั่งใต้ร่มไม้ ไปครั้งแรก | Wat Ratchaorasaram's Chinese gables from a shady bench, first visit |
| CFMN | พระอาทิตย์ขึ้นเหนือทางวิ่งใน มจธ. บางมด เส้นที่คุณวิ่งทุกสัปดาห์ | Sunrise over the KMUTT Bang Mot campus path you run every week |
| CFMH | เรือสำเภาวัดยานนาวายามเช้า ถ่ายระหว่างเดินเส้นที่เดินเป็นประจำ | Wat Yannawa's boat-shaped chedi at dawn, on the walk you always take |
| CFSN | ลาเต้อาร์ตจากคาเฟ่โปรดในอารีย์ วางรับแดดริมหน้าต่าง | Latte art at your favourite Ari café, sun on the window |
| CFSH | คุณตาคุณยายเดินดูกล้วยไม้ช้า ๆ ที่สวนในทวีวัฒนา ที่ไปด้วยกันเสมอ | Your grandparent lingering among the Thawi Watthana orchids, as ever |

#### 🧳 Your parents or an older relative visit for the day. The plan is yours…

พ่อแม่หรือญาติผู้ใหญ่เข้าเมืองมาหนึ่งวัน แล้วให้คุณจัดแพลนทั้งหมด…  
`parentsvisit` · context: family · twin: `familylunch`

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนลูกพี่ลูกน้องมาด้วย เดินตามหาสตรีทอาร์ตตลาดน้อยที่ใคร ๆ ก็โพสต์ | Rope in the cousins to hunt Talat Noi's murals everyone keeps posting |
| BDMH | เหมาเรือหางยาวพาทั้งบ้าน ขึ้นฝั่งเดินสำรวจตรอกริมคลองบางกอกน้อย | The whole family off a long-tail, exploring Bangkok Noi's canal lanes |
| BDSN | มื้อเที่ยงของญาติ ๆ ที่ร้านริมน้ำถนนเจริญนครที่ลูกพี่ลูกน้องเพิ่งเจอ | The relatives' lunch at a Charoen Nakhon spot a cousin just found |
| BDSH | ทั้งบ้านไปตลาดพลู สั่งเมนูที่ยังไม่มีใครเคยกิน | The whole family at Talat Phlu, ordering dishes nobody has tried |
| BFMN | โบว์ลิ่งที่เอสพลานาด รัชดาฯ ทีมพ่อแม่ปะทะทีมลูกพี่ลูกน้อง แก้มือจากครั้งก่อน | Esplanade Ratchada bowling: parents versus cousins, a rematch from last time |
| BFMH | มาทีไรต้องเดินปากคลองตลาด ทุกคนหิ้วพวงมาลัยกลับบ้าน | Walking Pak Khlong Talat every visit, everyone carrying garlands home |
| BFSN | กินข้าวกับญาติ ๆ ที่สามย่านมิตรทาวน์ แล้วดูหนังต่อ เหมือนทุกครั้ง | The relatives at Samyan Mitrtown for lunch and a film, as ever |
| BFSH | ก๋วยเตี๋ยวเนื้อบ้านครัวกันทั้งบ้าน โต๊ะยาวตัวเดิมทุกครั้งที่มา | Ban Khrua beef noodles with everyone, the same long table each visit |
| CDMN | พาพ่อแม่เดินดูแกลเลอรีใน Warehouse 30 ปิดท้ายที่ร้านที่เพิ่งเปิด | Walk your parents round Warehouse 30's galleries, ending somewhere just opened |
| CDMH | เดินช้า ๆ รอบวัดราชโอรสาราม ครั้งแรกของทั้งสามคน | A slow walk round Wat Ratchaorasaram, a first for all three |
| CDSN | ร้านชาญี่ปุ่นโมเดิร์นในซอยสุขุมวิท 101 พ่อแม่ได้เห็นเป็นครั้งแรก | A modern Japanese tea room off Sukhumvit 101, your parents' first look |
| CDSH | ได้พาไปพิพิธภัณฑ์ชาวบางกอกสักที แล้วนั่งฟังเรื่องเก่า ๆ ของพ่อแม่ในสวน | The Bangkokian Museum with them, finally, then their stories in the garden |
| CFMN | ชั้นนิทรรศการลองเล่นได้ในศูนย์วิทยาศาสตร์เพื่อการศึกษา เอกมัย ที่พ่อแม่ชอบ | The Science Centre's hands-on floors at Ekkamai, your parents' favourite |
| CFMH | เดินตลาดมือสองปัฐวิกรณ์กับพ่อแม่ ลุงขายแผ่นเสียงเก่ายังจำได้ | Walking Pattavikorn's old second-hand lanes with your parents, the record seller remembers |
| CFSN | เค้กกับชาไทยในร้านเบเกอรี่โมเดิร์นย่านสามเสนในที่พ่อแม่ชอบ | Cake and Thai tea in your parents' favourite modern Samsen Nai bakery |
| CFSH | ก๋วยเตี๋ยวถนนบางขุนนนท์เหมือนทุกครั้ง นั่งกินมื้อเที่ยงกับพ่อแม่ | Noodles on Bang Khun Non Road as always, lunch with them |

#### 🌅 A date timed for sunset. Where are you two when the sky turns orange?

เดตที่นัดให้ตรงกับพระอาทิตย์ตก ตอนฟ้าเป็นสีส้ม คุณสองคนอยู่ที่ไหน?  
`sunset-date` · context: date

*As a friend meetup (members without 💘):* Meeting a friend from the app at sunset. Where are you two when the sky turns orange? / นัดเพื่อนที่เจอในแอปตอนพระอาทิตย์ตก ตอนฟ้าเป็นสีส้ม คุณสองคนอยู่ที่ไหน?

| Type | ไทย | English |
|---|---|---|
| BDMN | ปั่นจักรยานกับกลุ่มไปสะพานพระราม 8 เส้นทางที่เพิ่งเจอ | Group bike ride to Rama VIII Bridge, a route you just found |
| BDMH | เดินขึ้นภูเขาทองพร้อมฝูงคนช่วงพระอาทิตย์ตก ครั้งแรกของคุณ | Climbing the Golden Mount with the sunset crowd, your first time up |
| BDSN | มหานคร สกายวอล์กที่คนแน่นช่วงแสงทอง วิวที่ใคร ๆ ก็โพสต์ | The packed MahaNakhon SkyWalk at golden hour, the view everyone keeps posting |
| BDSH | กินส้มตำท่ามกลางผู้คนริมน้ำฝั่งวัดอรุณ ได้มาสักที | Som tam with the crowd on the Wat Arun bank. Finally |
| BFMN | ไถสเก็ตวนตอนพระอาทิตย์ตกที่ลาน RK69 แก๊งเก่ารออยู่ | Sunset laps at the RK69 skate park, the old crew waiting |
| BFMH | เล่นว่าวเหนือทุ่งนาคลองสามวากับคนกลุ่มเดิม | Flying kites over Khlong Sam Wa's rice fields with the same crowd |
| BFSN | ม็อกเทลที่โต๊ะประจำบนรูฟท็อปย่านสาทรที่คนคึกคัก ตึกเปลี่ยนเป็นสีทอง | Mocktails at your table on a busy Sathon rooftop, towers turning gold |
| BFSH | ร้านอาหารทะเลร้านโปรดริมน้ำพระราม 3 คนแน่นตั้งแต่พลบค่ำ | Your favourite Rama III riverside seafood spot, packed by dusk |
| CDMN | เดินสกายวอล์กสวนเบญจกิติเป็นครั้งแรก ตอนแสงค่อย ๆ หมด | Walking the Benjakitti skywalk for the first time as the light fades |
| CDMH | เดินสำรวจสะพานไม้เงียบ ๆ ในป่าชายเลน ออกไปทะเลแห่งเดียวของกรุงเทพฯ | Exploring the quiet mangrove boardwalk to Bangkok's only stretch of sea |
| CDSN | คาเฟ่ของหวานในไอคอนสยามที่เห็นในเน็ต แม่น้ำเรืองแสงอยู่ข้างล่าง | An ICONSIAM dessert café you spotted online, river glowing below |
| CDSH | ขนมโบราณริมแม่น้ำวัดบางปะกอก เพื่อนแนะนำมา | Old-style snacks by Wat Bang Pakok's riverbank, a tip from a friend |
| CFMN | ยืดเส้นตอนพระอาทิตย์ตกบนสนามหญ้าวัน แบงค็อก มุมที่คุณมาทุกสัปดาห์ | A sunset stretch on One Bangkok's lawn, your spot every week |
| CFMH | เดินเล่นรอบป้อมเก่าสวนสันติชัยปราการตอนพระอาทิตย์ตกเหมือนทุกที มะพร้าวในมือ | A sunset walk round Santichaiprakarn's old fort, as ever, coconut in hand |
| CFSN | นั่งชิงช้าสวรรค์เอเชียทีคช้า ๆ อีกสักรอบ ตอนฟ้าเป็นสีส้ม | One more slow turn on the Asiatique wheel as it goes orange |
| CFSH | ขนมครกที่ร้านประจำของคุณข้างสวนผลไม้ทวีวัฒนา ตอนพลบค่ำ | Khanom krok at your stall by the Thawi Watthana orchards at dusk |

#### ⛴️ A whole Saturday on the Chao Phraya with your friends. How does it go?

เสาร์ทั้งวันบนแม่น้ำเจ้าพระยากับเพื่อน ๆ เที่ยวแบบไหนดี?  
`lc-river-day` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ลงท่าสี่พระยา แก๊งตะลุยหาแกลเลอรีลับ ๆ ย่านเจริญกรุง | Off at Si Phraya pier, the gang hunting Charoenkrung's hidden galleries |
| BDMH | คนขับเรือบอกทางมา แก๊งเลยเดินไปพิพิธภัณฑ์เรือพระราชพิธี | Tipped off by a boatman, the gang walks to the Royal Barges |
| BDSN | ในที่สุดก็ได้พาทั้งแก๊งไปนั่งโต๊ะวิวแม่น้ำที่ไอคอนสยาม | Finally, the whole gang at a river-view table in ICONSIAM |
| BDSH | ลงท่าราชวงศ์ แก๊งไปต่อคิวก๋วยเตี๋ยวเยาวราชที่มีคนโพสต์ไว้ | Off at Ratchawong, the gang queues for Yaowarat noodles someone posted |
| BFMN | แก๊งปั่นข้ามสะพานพระราม 8 รอบประจำเดือน แล้วไปกินสมูทตี้ | The crew's monthly ride over Rama VIII Bridge, smoothies after |
| BFMH | เดินจากท่าเตียนไปปากคลองตลาด แม่ค้าดอกไม้โบกมือทักแก๊ง | Walking Tha Tien to Pak Khlong Talat, flower sellers wave the gang |
| BFSN | แก๊งนั่งโต๊ะยาวประจำที่ระเบียงริมน้ำไอคอนสยาม กาแฟเย็นกันทั้งบ่าย | Your crew's long table at ICONSIAM's riverside terrace, iced coffee all afternoon |
| BFSH | ข้าวกลางวันฮาลาลที่เจริญกรุง 103 ป้า ๆ โบกมือเรียกแก๊งเข้าร้าน | Halal lunch on Charoen Krung 103, the aunties wave the gang in |
| CDMN | เดินสวนลอยฟ้าเจ้าพระยากับเพื่อนสักคน ได้มาซะที | Walking the Chao Phraya Sky Park with one friend, about time |
| CDMH | เดินสำรวจซอยริมน้ำแถววัดบางปะกอกกับเพื่อนสักคน | Explore the riverside lanes by Wat Bang Pakok with one friend |
| CDSN | สองคนนั่งคาเฟ่ริมน้ำย่านตลาดน้อย ร้านที่เพื่อนยืนยันว่าต้องไป | Two of you, a Talat Noi river café a friend swears by |
| CDSH | ข้าวกลางวันสองคนในตึกแถวเก่าย่านคลองสานที่เพิ่งเจอ | Lunch for two in an old Khlong San shophouse you just found |
| CFMN | วิ่งตอนเย็นแถวพระราม 3 กับเพื่อนสักคน บัดดี้ตั้งแต่สมัยมหาลัย | Evening jog off Rama III with one friend, your buddy since uni |
| CFMH | เดินจากท่าบางโพกับเพื่อนสักคน ลุงร้านไม้โบกมือทัก | Walking from Bang Pho pier with one friend, the timber uncle waves |
| CFSN | คาเฟ่ริมน้ำย่านราษฎร์บูรณะกับเพื่อนสองคน ร้านเก็บโซฟาไว้ให้ | A Rat Burana river café with two friends, they save your sofa |
| CFSH | ก๋วยเตี๋ยวเรือกับเพื่อนสักคนแถวท่าเทเวศร์ ร้านจำเมนูคุณได้ | Boat noodles with one friend by Thewet pier, they know your order |

#### 🛶 A canal morning with a few people from the app. Which canal?

เช้าวันเที่ยวคลองกับคนจากแอปไม่กี่คน ไปคลองไหนดี?  
`lc-canal-day` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | หกคนปั่นทางจักรยานริมคลองลาดพร้าว ที่กำลังฮิตสัปดาห์นี้ | Six riding the Khlong Lat Phrao bike path, trending this week |
| BDMH | คนแปลกหน้าหกคนเดินลัดเลาะซอยบ้านไม้ริมคลองบางหลวง | Six strangers on foot through Khlong Bang Luang's wooden lanes |
| BDSN | บรันช์หกคนริมคลองโอ่งอ่างข้างภาพวาดกำแพง ร้านที่มีคนโพสต์ไว้ | Brunch for six by Khlong Ong Ang's murals, a spot someone posted |
| BDSH | หกคนนั่งกินก๋วยเตี๋ยวริมคลองภาษีเจริญฝั่งบางแค ตามที่คนขับแท็กซี่แนะนำ | Six strangers, canal-side noodles on Khlong Phasi Charoen, a taxi driver's tip |
| BFMN | ทั้งโต๊ะปั่นเลียบคลองย่านสายไหมรอบประจำเดือน แล้วไปกินสมูทตี้ | Your whole Table's monthly ride along the Sai Mai canal, smoothies after |
| BFMH | ทั้งโต๊ะเดินริมคลองบางกอกใหญ่ ลุงหน้าบ้านโบกมือทัก | Walking Khlong Bangkok Yai with the whole Table, the porch uncle waves |
| BFSN | หกคนนั่งเรือคลองแสนแสบไปคาเฟ่ที่รู้จักกันดี | Six by Saen Saep boat to a café that knows you |
| BFSH | ข้าวกลางวันบนแพที่ตลาดน้ำตลิ่งชัน กิจวัตรวันอาทิตย์ของทั้งโต๊ะ | Raft lunch at Taling Chan Floating Market, the whole Table's Sunday ritual |
| CDMN | เดินสวนคลองช่องนนทรีกับเพื่อนจากแอปสักคน หายสงสัยซะที | Walking Chong Nonsi Canal Park with one app friend, curious at last |
| CDMH | สองคนปั่นจักรยานสำรวจสวนริมคลองย่านหนองจอก | Two of you exploring Nong Chok's canal farms by bike |
| CDSN | สามคนไปลองคาเฟ่ริมคลองย่านวังทองหลางที่เห็นในเน็ต | Three of you trying a Wang Thonglang canal café spotted online |
| CDSH | ก๋วยเตี๋ยวเรือชามแรกที่ตลาดน้ำขวัญเรียม มีเพื่อนจากแอปมาด้วยสักคน | Your first bowl of Khwan Riam's boat noodles, one app friend along |
| CFMN | ปั่นเลียบคลองอ่อนนุชกับเพื่อนจากแอปทุกวันอาทิตย์ แล้วกินสมูทตี้ | The On Nut canal ride you two do every Sunday, smoothies after |
| CFMH | เดินริมคลองย่านสะพานสูงกับเพื่อนจากแอปสักคน ป้า ๆ โบกมือทัก | Saphan Sung canal walk with one app friend, the aunties wave |
| CFSN | คาเฟ่ริมคลองย่านบางบอนกับเพื่อนจากแอปสักคน บาริสตารู้ว่าคุณสั่งอะไร | Bang Bon canal café, one app friend, the barista knows your order |
| CFSH | ข้าวกลางวันที่หัวตะเข้กับเพื่อนจากแอปสักคน เจ้าของร้านเรียกชื่อคุณ | Hua Takhe lunch, one app friend, the owner calling you by name |

#### 🌆 A friend wants the best view of Bangkok tonight. Where do you take them?

เพื่อนอยากเห็นวิวกรุงเทพฯ ที่สวยที่สุดคืนนี้ คุณพาไปไหน?  
`lc-skyline` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | แก๊งเดินบนพื้นกระจกมหานคร ที่กำลังฮิตในฟีดทุกคน | The gang walking MahaNakhon's glass floor, trending on everyone's feed |
| BDMH | ทั้งกลุ่มเดินสำรวจซอยหลังวัดอรุณตอนพลบค่ำ | The whole group exploring the lanes behind Wat Arun at dusk |
| BDSN | ทั้งแก๊งได้นั่งรูฟท็อปตึกมหานครที่ใคร ๆ ก็โพสต์ | The whole gang sitting at the MahaNakhon rooftop everyone keeps posting |
| BDSH | ซีฟู้ดริมชายฝั่งบางขุนเทียน แก๊งได้ดูพระอาทิตย์ตกริมทะเลครั้งแรก | Seafood on the Bang Khun Thian coast, the gang's first sea sunset |
| BFMN | แก๊งวิ่งตอนเย็นประจำในสวนลุมพินี ตึกสูงเปิดไฟเหนือทะเลสาบ | Your crew's evening run in Lumphini, towers lit over the lake |
| BFMH | ทุกวันศุกร์ แก๊งเดินริมน้ำสะพานพุทธกับผู้คนยามเย็น | Every Friday, the gang strolls the Memorial Bridge riverside with the crowd |
| BFSN | จุดชมวิวใบหยก สกายกับแก๊ง พนักงานรู้ว่าคุณดื่มม็อกเทลอะไร | Baiyoke Sky's deck with the crew, the staff know your mocktails |
| BFSH | ร้านก๋วยเตี๋ยวของแก๊งใต้สะพานพระราม 8 ตอนพลบค่ำยังคนแน่นเหมือนเดิม | The gang's noodle shop under Rama VIII Bridge, still packed at dusk |
| CDMN | ในที่สุดก็ได้เดินสกายวอล์กสวนป่าเบญจกิติกับเพื่อนสักคนตอนพลบค่ำ | Finally walking Benjakitti's skywalk at dusk with one friend |
| CDMH | ขึ้นภูเขาทองตอนพระอาทิตย์ตกกับเพื่อนสักคน บันไดที่ไม่เคยขึ้น | Up the Golden Mount at sunset with one friend, steps never climbed |
| CDSN | นั่งในลานใหม่ของวัน แบงค็อกกับเพื่อนสักคน ตึกเพิ่งเปิดไฟ | Sitting in One Bangkok's new plaza with one friend, towers just lit |
| CDSH | นั่งบนท่าน้ำเก่าในตลาดน้อยที่สองคนบังเอิญเจอ | Sitting on an old Talat Noi pier you two stumbled on |
| CFMN | ทุกวันอังคาร วิ่งขึ้นอุทยาน 100 ปี จุฬาฯ ตอนพระอาทิตย์ตกกับเพื่อนสักคน | Every Tuesday, a sunset jog up Chula Centenary Park with one friend |
| CFMH | เดินในสวนบางมดตอนพลบค่ำกับเพื่อนสักคน เดินกันมาตั้งแต่สมัยเรียน | Walking the Bang Mot orchards at dusk with one friend, since school |
| CFSN | คาเฟ่ริมน้ำพระราม 3 เก็บที่นั่งริมหน้าต่างไว้ให้ สะพานเปิดไฟ | The Rama III river café saves your window seat, bridges lit |
| CFSH | ก๋วยเตี๋ยวเรือแถวท่าวัดระฆังกับเพื่อนสักคน เจ้าของร้านจำคุณได้ | Wat Rakhang pier boat noodles with one friend, the owner remembers you |

#### 🏛️ A museum or exhibition afternoon with family. Where do you go?

บ่ายนี้พาครอบครัวไปพิพิธภัณฑ์หรือดูนิทรรศการ ไปที่ไหนดี?  
`lc-museum-family` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านเดินดูนิทรรศการที่กำลังฮิตใน BACC ให้ครบทุกชั้น | The whole family walking every floor of a BACC show that's trending |
| BDMH | ทั้งบ้านไปมิวเซียมสยาม ห้องให้ลองเล่นที่มีคนโพสต์ไว้ | The whole family at Museum Siam, the hands-on rooms someone posted |
| BDSN | ทั้งบ้านไปดูนิทรรศการ TCDC ที่อาคารไปรษณีย์กลาง เพิ่งเปิดใหม่ | Everyone at a TCDC show in the Grand Postal Building, just opened |
| BDSH | ทั้งบ้านไปพิพิธภัณฑ์กองทัพอากาศครั้งแรก แล้วกินข้าวที่ตลาดใหม่ดอนเมือง | Everyone's first Air Force Museum trip, lunch at Talat Mai Don Mueang |
| BFMN | ห้องให้ลองเล่นที่ศูนย์วิทยาศาสตร์เพื่อการศึกษา เอกมัย ทั้งบ้านไปทุกปิดเทอม | Hands-on rooms at Ekkamai Science Centre, the whole family's holiday ritual |
| BFMH | ทุกหยุดยาว ทั้งบ้านเดินชมพิพิธภัณฑสถานแห่งชาติ พระนคร | Every long weekend, the whole family walking the National Museum's halls |
| BFSN | ธรรมเนียมของทั้งบ้านที่ MOCA ดูแกลเลอรีหนึ่งชั้น แล้วกินเค้กมะพร้าว | The whole family's MOCA tradition: one gallery floor, then coconut cake |
| BFSH | ดูนาฏศิลป์ไทยที่ศูนย์วัฒนธรรมแห่งประเทศไทย ไปกันทั้งบ้านทุกปี | Everyone watching old Thai dance at the Thailand Cultural Centre, every year |
| CDMN | คุณกับพี่น้องเดินดูงานเอ็กซ์โปที่ไบเทคที่เพิ่งได้ยินชื่อ | Your sibling and you exploring a BITEC expo you just heard about |
| CDMH | พาตายายเดินชมเรือนไทยไม้สักในวังสวนผักกาดซะที | With your grandparent, finally walking Suan Pakkad's old teak houses |
| CDSN | นิทรรศการในแกลเลอรีย่านสาทรที่เพื่อนยืนยันว่าต้องดู ไปกับพ่อหรือแม่ | A Sathon gallery show a friend swears by, with one parent |
| CDSH | คุณกับตายาย มาพิพิธภัณฑ์เรือพระราชพิธีเป็นครั้งแรกทั้งคู่ | You and a grandparent, both new to the Royal Barges museum |
| CFMN | เดินขึ้นทางลาด BACC กับพี่น้อง ทริปดูนิทรรศการประจำเดือน | Up the BACC ramps with your sibling, the monthly show crawl |
| CFMH | เดินเล่นในสวนบ้านจิม ทอมป์สันกับตายาย ไกด์โบกมือทัก | Strolling Jim Thompson House's garden with your grandparent, the guide waves |
| CFSN | คาเฟ่ในหอศิลป์กรุงเทพฯ (BACC) กับพ่อหรือแม่ พนักงานจำเมนูคุณได้ | A BACC gallery café with one parent, the staff remember your order |
| CFSH | พิพิธภัณฑ์บ้านกุฎีจีนกับพ่อแม่ แล้วซื้อขนมฝรั่งกุฎีจีนที่กินมาตั้งแต่เด็ก | Baan Kudichin Museum with your parents, then Kudi Chin cakes since childhood |

#### 🌉 A day on the Thonburi side with your sibling or parents. The plan?

หนึ่งวันฝั่งธนฯ กับพี่น้องหรือพ่อแม่ แผนคืออะไร?  
`lc-thonburi-day` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านไปเดินสำรวจช่างชุ่ย ทั้งเครื่องบินและโรงงานศิลปะ | The whole family exploring Chang Chui's plane and art sheds |
| BDMH | ทั้งบ้านไปทัวร์ปั่นจักรยานผ่านสวนริมคลองในตลิ่งชัน | The whole family on a canal bike tour through Taling Chan's orchards |
| BDSN | คาเฟ่ริมน้ำแถววังหลังที่ญาติโพสต์ไม่หยุด ไปกันทั้งบ้าน | A Wang Lang riverside café a cousin keeps posting, the whole family |
| BDSH | ทั้งบ้านเบียดกันในร้านก๋วยเตี๋ยวไม่มีป้ายแถววงเวียนใหญ่ | The whole family squeezed into a Wongwian Yai noodle shop, no signboard |
| BFMN | ทั้งบ้านปั่นจักรยานในสวนธนบุรีรมย์ทุกวันเสาร์ | Bike lanes at Thonburirom Park with the whole family, every Saturday |
| BFMH | ทางเดินริมน้ำวัดอรุณของทั้งบ้าน เดินมาตั้งแต่คุณยังเล็ก | The whole family's Wat Arun riverside walk, since you were small |
| BFSN | ห้างเซ็นทรัล พระราม 2 กิจวัตรวันอาทิตย์ของครอบครัว นั่งโต๊ะใหญ่โต๊ะเดียว | Central Rama 2 mall, the family's Sunday ritual at one big table |
| BFSH | ข้าวกลางวันที่ตลาดวังหลัง ป้า ๆ ตักเพิ่มให้ทั้งบ้าน | Wang Lang Market lunch, the aunties piling extra on the family's plates |
| CDMN | ปั่นจักรยานกับพี่น้องไปคาเฟ่ย่านจอมทองที่กำลังฮิต | Cycling with your sibling to a Chom Thong café trending now |
| CDMH | เดินสำรวจซอยรอบวัดกัลยาณมิตรกับพี่น้อง | Exploring the lanes round Wat Kalayanamit with your sibling |
| CDSN | คาเฟ่ริมน้ำย่านราษฎร์บูรณะที่คุณเห็นในเน็ต พาพ่อหรือแม่ไปด้วย | A Rat Burana river café you spotted online, one parent along |
| CDSH | ลองอาหารเจครั้งแรกกับพ่อแม่แถวตลาดพลู | A first taste of jay food near Talat Phlu with your parents |
| CFMN | ทุกวันอาทิตย์ วิ่งกับพี่น้อง แล้วไปกินสมูทตี้ย่านภาษีเจริญ | Every Sunday, a jog with your sibling, smoothies after in Phasi Charoen |
| CFMH | เดินผ่านสวนริมคลองบางบอนกับพ่อแม่ เส้นที่เดินเป็นประจำ | Bang Bon's canal farms with your parents, the walk you always take |
| CFSN | มุมประจำที่เดอะ แจม แฟคทอรี่ กับพี่น้อง กาแฟกับเรื่องคุยยาว ๆ | Your corner at The Jam Factory with your sibling, coffee and talk |
| CFSH | ก๋วยเตี๋ยวเรือแถววัดหนองแขมกับพ่อแม่ เจ้าของร้านรู้จักทุกคน | Wat Nong Khaem noodles with your parents, the owner knows you all |

#### 🌾 Sunday with friends, and everyone wants green, canals and space. Out west you go:

วันอาทิตย์กับเพื่อน ๆ ทุกคนอยากเห็นต้นไม้ คลอง กับที่โล่ง ๆ งั้นไปฝั่งตะวันตกกัน:  
`le-west-sunday` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | สิบคนปั่นจักรยานไปตามทางสวนกล้วยไม้ ไปคาเฟ่ที่มีคนโพสต์ไว้ | Ten of you cycling orchid farm lanes to a café someone posted |
| BDMH | ทั้งแก๊งเดินสำรวจซอกหลังตลาดน้ำคลองลัดมะยม | The whole gang exploring the back lanes of Khlong Lat Mayom market |
| BDSN | จองโต๊ะยาวที่ร้านบรันช์วีแกนริมคลอง ร้านที่ใคร ๆ ก็โพสต์ | A long table at the canal-side vegan brunch everyone keeps posting |
| BDSH | แก๊งนั่งกินกุ้งเผาในตลาดน้ำ ร้านที่คนขับเรือบอกมา | The gang eating floating market prawns, tipped off by a boatman |
| BFMN | ก๊วนปั่นวันอาทิตย์ของคุณเลียบคลองทวีวัฒนา ปั่นจบแล้วไปต่อสมูทตี้ | Your crew's Sunday bike loop by Khlong Thawi Watthana, smoothies after |
| BFMH | แก๊งคุณเดินตลาดบางแควันอาทิตย์ ป้า ๆ แม่ค้ากวักมือเรียกเหมือนทุกที | Your gang's Sunday walk through Bang Khae market, aunties waving you over |
| BFSN | ธรรมเนียมวันอาทิตย์ของแก๊ง ฟู้ดฮอลล์แล้วต่อหนังที่เดอะมอลล์บางแค | Sunday ritual with the gang: food hall, film, The Mall Bang Khae |
| BFSH | ก๋วยเตี๋ยวเรือริมคลองภาษีเจริญ ร้านของแก๊งตั้งแต่สมัยเรียน | Boat noodles by Khlong Phasi Charoen, the gang's spot since school |
| CDMN | คุณกับเพื่อนอีกคนตระเวนร้านต้นไม้ทวีวัฒนา หากระถางทรงแปลก ๆ เท่ ๆ | You and one friend hunting Thawi Watthana nurseries for odd modern pots |
| CDMH | ในที่สุดก็ได้เดินเลียบคลองบางหลวงไปบ้านศิลปินกับเพื่อนอีกคน | Finally walking the Bang Luang canal to Baan Silapin with one friend |
| CDSN | สองคนนั่งคาเฟ่ย่านบางกอกน้อย ร้านที่เพื่อนเชียร์นักหนา | Two of you at a Bangkok Noi café a friend swears by |
| CDSH | มื้อเที่ยงสองคนที่ร้านบ้านไม้ริมคลอง ร้านที่ไม่มีป้ายชื่อ | Lunch for two at a wooden canal shop with no signboard |
| CFMN | โยคะวันอาทิตย์กับเพื่อนอีกคน ครูจำชื่อทั้งสองคนได้แล้ว | Sunday yoga with one friend, the teacher knows your names |
| CFMH | เดินเลียบคลองผ่านสวนผลไม้กับเพื่อนอีกคน ทุกวันอาทิตย์ | Walking the canal path past fruit farms with one friend, every Sunday |
| CFSN | กางสมุดสเก็ตช์กับเพื่อนอีกคนในคาเฟ่สวน เจ้าของร้านโบกมือทัก | Sketchbooks out with one friend in a garden café, the owner waves |
| CFSH | ข้าวมันไก่สองจานแถววัดหนองแขม ยังไม่ทันสั่งก็จัดจานมาให้แล้ว | Chicken rice for two by Wat Nong Khaem, plated before you order |

#### 🌊 A family day on Bangkok's southern edge, where the city meets the sea. The plan?

พาครอบครัวไปขอบใต้สุดของกรุงเทพฯ ตรงที่เมืองติดทะเล แผนคืออะไร?  
`le-coast-family` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านเดินสะพานไม้ในป่าชายเลนที่ลูกพี่ลูกน้องโพสต์ไม่หยุด แล้วแวะคาเฟ่ | The family walking the mangrove boardwalk a cousin keeps posting, café after |
| BDMH | ยกญาติไปเดินสำรวจสวนริมคลองบางบอน | Relatives in tow, exploring Bang Bon's canal farms on foot |
| BDSN | โต๊ะยาวทั้งครอบครัวที่คาเฟ่มังสวิรัติ ร้านที่ลูกพี่ลูกน้องเชียร์นักหนา | A long family table at a vegetarian café a cousin swears by |
| BDSH | ทั้งบ้านไปร้านซีฟู้ดแสมดำที่กำลังดังสัปดาห์นี้ | The whole family at the Samae Dam seafood place trending this week |
| BFMN | เตะบอลบนสนามหญ้าสวนธนบุรีรมย์กับลูกพี่ลูกน้องทุกคน ทุกปี | Football on the Thonburirom Park lawns with all the cousins, every year |
| BFMH | เดินซอยสวนเก่าบางมดกับญาติ ๆ เป็นธรรมเนียมของบ้าน | Walking Bang Mot's old orchard lanes with the relatives, a tradition |
| BFSN | ทั้งบ้านไปคาเฟ่ริมทะเล พนักงานเรียกชื่อทักได้ทุกคน | The whole family at the seafront café, staff greet everyone by name |
| BFSH | ซีฟู้ดบนถนนสุขสวัสดิ์ ธรรมเนียมวันอาทิตย์ของครอบครัวมาหลายปี | Seafood on Suk Sawat, the family's Sunday ritual for years |
| CDMN | พาพี่น้องเดินสำรวจ มจธ. แล้วแวะคาเฟ่ในมหาวิทยาลัย | Exploring the KMUTT campus and its café with your sibling |
| CDMH | พาคุณตาคุณยายเดินช้า ๆ รอบสวนธนบุรีรมย์เป็นครั้งแรก | A slow first walk round Thonburirom Park with your grandparent |
| CDSN | คาเฟ่ริมน้ำเงียบ ๆ กับพ่อแม่ ร้านที่เห็นตอนนั่งเรือข้ามฟาก | A quiet riverside café with your parents, spotted from the ferry |
| CDSH | มื้อเที่ยงริมคลองกับคุณตาคุณยาย ร้านที่เจอตอนเลี้ยวหัวมุมในบางบอน | Canal-side lunch with your grandparent, round a corner off Bang Bon |
| CFMN | วิ่งรอบสวนธนบุรีรมย์กับพี่น้อง เหมือนที่ทำมาตั้งแต่สมัยเรียน | Jogging round Thonburirom Park with your sibling, as you have since school |
| CFMH | เดินริมชายฝั่งตอนพระอาทิตย์ตกกับพ่อแม่ ทุกครั้งที่มา | Sunset along the coast with your parents, a walk you always take |
| CFSN | กินเค้กกับพี่น้องที่คาเฟ่ถนนประชาอุทิศ ร้านจำได้ว่าสั่งอะไร | Cake with your sibling on Pracha Uthit, the café remembers your order |
| CFSH | ข้าวผัดทะเลกับคุณตาคุณยาย เจ้าของร้านจำทั้งสองคนได้ | Seafood fried rice with your grandparent, the owner remembers you both |

#### 🌾 People from the app are heading out to Bangkok's far east. Which plan do you join?

คนจากแอปชวนไปฝั่งตะวันออกสุดของกรุงเทพฯ คุณขอจอยแพลนไหน?  
`le-far-east` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | หกคนปั่นจักรยานผ่านทุ่งนาลาดกระบัง ไปคาเฟ่ที่ไม่มีป้ายบอก | Six of you cycling Lat Krabang rice fields to an unmarked café |
| BDMH | เดินสำรวจบ้านริมคลองสะพานสูงกับโต๊ะที่เพิ่งเจอกันวันนี้ | Exploring the canal homes of Saphan Sung with a Table of strangers |
| BDSN | โต๊ะหกคนไปดูคอนเสิร์ตที่บางกอกอารีนา งานที่ใคร ๆ ก็พูดถึง | A Table of six at the Bangkok Arena gig everyone's talking about |
| BDSH | ข้าวหมกฮาลาลหกที่ ร้านในหนองจอกที่ไม่มีป้ายชื่อ | Halal khao mok for six at a Nong Chok shop, no signboard |
| BFMN | ฟุตซอลคืนวันพฤหัสของก๊วนคุณที่ประเวศ จองสนามไว้มาหลายปี | Your crew's Thursday futsal in Prawet, the pitch booked for years |
| BFMH | ทั้งโต๊ะของคุณเดินตลาดเก่ามีนบุรี ป้า ๆ โบกมือทักเหมือนเคย | Your whole Table walking Min Buri's old market, the aunties wave |
| BFSN | บูธประจำของทั้งโต๊ะในคาเฟ่ที่แฟชั่นไอส์แลนด์ พนักงานจำได้หมด | Your whole Table's booth at a Fashion Island café, staff know you |
| BFSH | ก๊วนคุณนั่งตกปลากลางทุ่งนาหนองจอก ลุงเจ้าของบ่อโบกมือทัก | Your crew sits fishing in Nong Chok rice fields, the uncle waves |
| CDMN | เดินดูสตูดิโอศิลปะที่หัวตะเข้กับเพื่อนจากแอปอีกคน อยากรู้อยากเห็นทั้งคู่ | Wandering Hua Takhe's art studios with one app friend, both curious |
| CDMH | ในที่สุดก็ได้เดินคันนาคลองสามวากับเพื่อนจากแอปอีกคน | Finally walking Khlong Sam Wa's paddy paths with one app friend |
| CDSN | สองคนนั่งคาเฟ่กลางทุ่งนาที่เห็นระหว่างทาง | Two of you at a paddy-field café you spotted on the way |
| CDSH | ชิมก๋วยเตี๋ยวเรือร้านเก่าในมีนบุรีครั้งแรก กับเพื่อนจากแอปอีกคน | First taste of old Min Buri boat noodles with one app friend |
| CFMN | ยังวิ่งสวนหลวง ร.9 ทุกวันอาทิตย์กับเพื่อนจากแอปอีกคน | Still running Suan Luang Rama IX every Sunday with one app friend |
| CFMH | เดินเลียบคลองผ่านวัดลาดบัวขาวกับเพื่อนจากแอปอีกคน ทุกสัปดาห์ | Canal walk past Wat Lat Bua Khao with one app friend, weekly |
| CFSN | มุมประจำในคาเฟ่ลาดกระบังกับเพื่อนจากแอปสองคน เครื่องบินบินผ่านหัว | Your corner of a Lat Krabang café, two app friends, planes overhead |
| CFSH | ก๋วยเตี๋ยวริมคลองกับเพื่อนจากแอปอีกคน เจ้าของร้านจำชื่อได้ทั้งคู่ | Canal-side noodles with one app friend, the owner knows your names |

#### 🧭 A day to yourself in north Bangkok. Where does it take you?

วันว่างคนเดียวในกรุงเทพฯ ฝั่งเหนือ พาตัวเองไปไหนดี?  
`le-north-solo` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ปั่นกับกลุ่มคนแปลกหน้าเลียบคลองลาดพร้าว แล้วไปต่อป๊อปอัป | Group ride with strangers along Khlong Lat Phrao, then a pop-up |
| BDMH | เบียดฝูงคนในตลาดสะพานใหม่ ครั้งแรกที่ขึ้นเหนือมาไกลขนาดนี้ | Squeeze through the Saphan Mai market crowds, first time this far north |
| BDSN | นั่งดูผู้คนในโถงใหญ่สถานีกลางกรุงเทพอภิวัฒน์ ในที่สุดก็ได้มา | Watching the crowds in Krung Thep Aphiwat's huge hall, finally |
| BDSH | ของปิ้งย่างในตลาดนัดเลียบด่วนที่คนแน่น ตลาดที่มีคนโพสต์ไว้ | Grilled snacks at the busy Liab Duan night market someone posted |
| BFMN | ที่ประจำของคุณในฝูงนักวิ่งวันเสาร์รอบสวนรถไฟ | Your spot in the Saturday run crowd round Rot Fai Park |
| BFMH | เดินวนตลาดวงศกรที่คนแน่น แม่ค้าเรียกชื่อคุณทัก | Your lap of busy Wongsakorn Market, vendors calling you by name |
| BFSN | มื้อเที่ยงในห้างไอทีสแควร์ที่คนเยอะ ที่นั่งริมหน้าต่างตัวเดิมมาหลายปี | Lunch in the busy IT Square mall, your window seat for years |
| BFSH | ข้าวแกงในตลาดใหม่ดอนเมืองที่คนพลุกพล่าน แม่ค้ารู้ว่าคุณจะสั่งอะไร | Curry rice in busy Talat Mai Don Mueang, they know your order |
| CDMN | นั่งสายสีชมพูไปลงสถานีสุ่ม ๆ แล้วเดินหาคาเฟ่ที่เจอระหว่างทาง | Pink Line to a random stop, then walking to whatever café appears |
| CDMH | ถึงเวลาสักที เดินดูเครื่องบินเก่าที่พิพิธภัณฑ์กองทัพอากาศ เข้าฟรีด้วย | About time: wandering the Air Force Museum's old planes, free entry |
| CDSN | กาแฟในคาเฟ่ห้องแถวไม้ย่านบางโพ ไม่มีป้ายชื่อหน้าร้าน | Coffee in a Bang Pho timber-shop café with no signboard |
| CDSH | ก๋วยเตี๋ยวเจในบางเขน ร้านที่พี่วินมอเตอร์ไซค์บอกมา | Vegetarian noodles in Bang Khen, a tip from a motorbike taxi |
| CFMN | วิ่งเช้ารอบบึงสวนเสรีไทย ยังวิ่งทุกวันเสาร์ | Your morning jog round Seri Thai Park's lake, still every Saturday |
| CFMH | เดินช้า ๆ รอบวัดหลักสี่ ในซอยที่คุณโตมา | Slow laps round Wat Lak Si, the lanes you grew up in |
| CFSN | เปิดแล็ปท็อปที่คาเฟ่ในเกตเวย์ แอท บางซื่อ บาริสต้ารู้จักคุณดี | Laptop open at a Gateway at Bangsue café, the barista knows you |
| CFSH | โจ๊กในตลาดสะพานใหม่ ยังไม่ทันสั่ง เจ้าของก็ตักมาให้แล้ว | Jok at Saphan Mai market, ladled out before you order |

#### 🌆 Your friends finally want to see your side of town, out east. Where do you take them?

เพื่อน ๆ อยากมาเที่ยวฝั่งตะวันออกถิ่นคุณสักที จะพาไปไหน?  
`le-east-side` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | สิบคนตระเวนป๊อปอัปของเด็กรามคำแหง เจออะไรแปลก ๆ ซื้อหมด | Ten of you hunting Ramkhamhaeng's student pop-ups, buying anything odd |
| BDMH | ทั้งแก๊งเดินสำรวจซอยริมคลองรอบวัดลาดบัวขาว | The whole gang exploring the canal lanes round Wat Lat Bua Khao |
| BDSN | โต๊ะยาวที่คาเฟ่ในตลาดนัดปัฐวิกรณ์ ร้านที่กำลังดังสัปดาห์นี้ | A long table at the Pattavikorn market café trending this week |
| BDSH | แก๊งไปร้านริมทางลาดพร้าว 101 ที่เพื่อนคนหนึ่งยืนยันว่าเด็ด | The gang at a Lat Phrao 101 stall a friend swears by |
| BFMN | ก๊วนคุณวิ่งเย็นรอบสวนเสรีไทย จบด้วยสมูทตี้ตามธรรมเนียม | Your crew's evening run round Seri Thai Park, the post-run smoothie ritual |
| BFMH | แก๊งคุณเดินตลาดโชคชัย 4 แม่ค้าใส่ถุงขนมให้โดยไม่ต้องถาม | Your gang's Chokchai 4 market walk, snacks bagged without asking |
| BFSN | แก๊งคุณยกขบวนไปฟู้ดฮอลล์เดอะมอลล์บางกะปิ ทุกวันเงินออก | Your gang's food hall at The Mall Bang Kapi, every payday |
| BFSH | หมูปิ้งข้าวเหนียวแถวมหาวิทยาลัยรามคำแหง ลุงจำทั้งแก๊งได้ | Grilled pork and rice by Ramkhamhaeng University, the uncle knows your gang |
| CDMN | เดินทางเลียบคลองแสนแสบกับเพื่อนอีกคน ไปคาเฟ่ป๊อปอัป | Walking the Saen Saep path with one friend to a pop-up café |
| CDMH | กับเพื่อนอีกคน ในที่สุดก็ได้เดินริมคลองทับช้าง | With one friend, finally walking the Khlong Thap Chang canal |
| CDSN | สองคนนั่งคาเฟ่ในสวนแถวนวมินทร์ ร้านที่มีคนโพสต์ไว้ | Two of you at the garden café off Nawamin someone posted |
| CDSH | ขนมจีนน้ำยาสองที่ ร้านห้องแถวในโชคชัย 4 ที่เพิ่งสังเกตเห็น | Rice noodle curry for two at a Chokchai 4 shophouse you spotted |
| CFMN | ตีแบดกับเพื่อนอีกคนที่คอร์ตประจำในวังทองหลาง ทุกสัปดาห์ | Badminton with one friend at your court in Wang Thonglang, every week |
| CFMH | เดินตลาดนัดปัฐวิกรณ์กับเพื่อนอีกคน ลุงร้านผลไม้โบกมือทัก | Walking Pattavikorn market with one friend, the fruit uncle waves |
| CFSN | มุมประจำที่คาเฟ่ถนนรามอินทรากับเพื่อนอีกคน ร้านเปิดถึงดึก | Your corner at a Ram Inthra café with one friend, open late |
| CFSH | ก๋วยเตี๋ยวกับเพื่อนอีกคนแถวท่าเรือวัดเทพลีลา กินกันมาตั้งแต่สมัยมหาวิทยาลัย | Noodles with one friend by Wat Thepleela pier, since uni days |

#### 🌱 A farm day without leaving Bangkok. Where do you take the family?

วันฟาร์มแบบไม่ต้องออกนอกกรุงเทพฯ จะพาครอบครัวไปไหน?  
`le-farm-day` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านไปเก็บผักที่คาเฟ่ในฟาร์ม ร้านที่มีคนโพสต์ไว้ | The whole family picking vegetables at a farm café someone posted |
| BDMH | ยกญาติเดินสำรวจทุ่งนาหนองจอก | All the relatives exploring Nong Chok rice fields on foot |
| BDSN | มื้อเที่ยงยาว ๆ ทั้งครอบครัวที่คาเฟ่กลางนา ร้านที่ลูกพี่ลูกน้องเจอมา | A long family lunch at a paddy-field café a cousin found |
| BDSH | ฉลองทั้งบ้านที่ร้านอาหารในบ่อปลา ซ่อนอยู่ในซอยลึก | A family feast at a fish farm restaurant down a hidden soi |
| BFMN | ปั่นจักรยานตามทางในสวน แวะคาเฟ่ ทั้งบ้าน ทุกปี | Bikes, farm lanes and a café, the whole family, every year |
| BFMH | เดินสวนกล้วยไม้กับทั้งบ้าน ธรรมเนียมช่วงวันหยุด | Walking the orchid farm with the whole family, a holiday tradition |
| BFSN | โต๊ะยาวของครอบครัวที่คาเฟ่ฟาร์มมังสวิรัติ เจ้าของโบกมือทักทุกครั้ง | Your family's long table at a vegetarian farm café, the owner waves |
| BFSH | มื้อเที่ยงบนแพริมคลองกับทั้งบ้าน คนครัวจำได้ทุกคน | Lunch on a canal raft, the whole family, the cooks remember everyone |
| CDMN | เซอร์ไพรส์จากพี่น้อง คลาสลงมือทำที่ฟาร์มไฮโดรโปนิกส์ทันสมัย | Your sibling's surprise: a hands-on class at a modern hydroponic farm |
| CDMH | เดินสำรวจทุ่งนาคลองสามวากับคุณตาคุณยาย | With your grandparent, exploring Khlong Sam Wa's rice fields on foot |
| CDSN | คาเฟ่เงียบ ๆ ในสวนกล้วยไม้กับพ่อแม่ เจอระหว่างขับรถเล่น | A quiet orchid-farm café with your parents, found on a drive |
| CDSH | แกงปลากับคุณตาคุณยาย ร้านริมทุ่งนาที่เจอเพราะเลี้ยวผิดทาง | Fish curry with your grandparent, a rice-field shop after a wrong turn |
| CFMN | ยังเดินดูแปลงเกษตรในมหาวิทยาลัยเกษตรศาสตร์กับพ่อแม่ ทุกวันอาทิตย์ | Still walking the Kasetsart campus farm plots with your parents, every Sunday |
| CFMH | เดินสวนผลไม้ริมคลองภาษีเจริญกับคุณตาคุณยาย ถิ่นที่ท่านโตมา | Walking Khlong Phasi Charoen orchards with your grandparent, where they grew up |
| CFSN | โต๊ะประจำที่คาเฟ่ฟาร์มคลองสามวากับพี่น้อง | Your table at the Khlong Sam Wa farm café with your sibling |
| CFSH | ปลาเผาริมทุ่งนากับพ่อแม่ เจ้าของร้านจำได้ | Grilled fish by the rice fields with your parents, the owner remembers |

#### 🛥️ A day riding the Saen Saep canal boats. When do you climb aboard?

วันที่ตั้งใจนั่งเรือคลองแสนแสบเที่ยว คุณขึ้นเรือตอนไหน?  
`le-canal-boat` · context: solo · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | เรือรอบ 2 ทุ่มไปทองหล่อ แล้วไปเต้นกับคนแปลกหน้าจนดึก | 8 pm boat to Thonglor, then dancing with strangers till late |
| BDMH 🌅 | เบียดขึ้นเรือรอบ 6 โมงเช้า แล้วไปสำรวจตรอกเก่าพระนคร | Squeeze onto the 6 am boat crowd, then explore old Phra Nakhon |
| BDSN 🌙 | เรือรอบ 1 ทุ่มไปประตูน้ำ แล้วกินมื้อค่ำบนรูฟท็อปคนแน่นที่เพิ่งเจอ | 7 pm boat to Pratunam, then a busy rooftop dinner you found |
| BDSH 🌙 | เรือเที่ยวสุดท้ายไปบางกะปิ แล้วไปร้านริมทางคนแน่นตอนเที่ยงคืนตามที่มีคนบอก | Last boat to Bang Kapi, then crowded midnight stalls on a tip |
| BFMN 🌙 | เรือรอบเย็นไปอโศก แล้วเตะฟุตซอลกลางคืนกับก๊วน | Evening boat to Asok, then night futsal with your crew |
| BFMH 🌅 | เรือรอบ 6 โมงเช้าไปผ่านฟ้า แล้วเดินเมืองเก่ากับก๊วนประจำ | The 6 am boat to Panfa, old-town walk with your crew |
| BFSN 🌙 | เรือรอบ 1 ทุ่ม แล้วไปกินมื้อค่ำในห้างเซ็นทรัลเวิลด์ที่คนแน่น ทุกวันเงินออก | The 7 pm boat, then a crowded CentralWorld mall dinner, every payday |
| BFSH 🌙 | เรือเที่ยวสุดท้ายไปผ่านฟ้า กินโจ๊กดึก ๆ ท่ามกลางผู้คน ลุงโบกมือทัก | Last boat to Panfa, late jok in the crowd, the uncle waves |
| CDMN 🌅 | เรือเที่ยวแรก 6 โมงเช้าไปทางตะวันออก แล้วเดินไปคาเฟ่ที่เพิ่งเจอ | The first 6 am boat east, walking to a café you found |
| CDMH 🌅 | เรือ 6 โมงเช้าไปทางตะวันออก แล้วเดินสำรวจชุมชนริมคลอง | The 6 am boat out east, exploring the canal communities on foot |
| CDSN 🌙 | เรือเที่ยวสุดท้ายไปชิดลม แล้วแวะคาเฟ่ของหวานดึก ๆ ที่มีคนโพสต์ไว้ | Last boat to Chidlom, then a late dessert café someone posted |
| CDSH 🌅 | เรือคลองรอบ 7 โมงเช้า แล้วกินข้าวต้มในห้องแถวที่ไม่มีป้ายร้าน | The 7 am canal boat, then khao tom from an unmarked shophouse |
| CFMN 🌅 | เรือรอบ 6 โมงเช้า แล้ววิ่งรอบสวนเบญจสิริ เหมือนเคย | Your 6 am boat, then a jog round Benjasiri Park, as ever |
| CFMH 🌅 | เดินเลียบคลองตอนเช้ามืด แล้วขึ้นเรือรอบ 6 โมง ทุกครั้ง | Your dawn walk along the canal, then the 6 am boat, always |
| CFSN 🌙 | เรือรอบ 2 ทุ่มกลับบ้าน แล้วนั่งมุมประจำในคาเฟ่ที่เปิดดึก | The 8 pm boat home, then your corner of a late café |
| CFSH 🌅 | เรือรอบ 6 โมงเช้า แล้วกินข้าวต้มริมท่าเรือ เจ้าของร้านรู้จักคุณ | 6 am boat, then pier-side khao tom, the owner knows you |

#### 🌇 An evening far from the city centre, just you. Where do you escape to?

เย็นนี้อยากหนีไปไกลจากใจกลางเมืองคนเดียว จะไปไหน?  
`le-edge-escape` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เต้นไปกับฝูงคนที่คอนเสิร์ตบางกอกอารีนา ซื้อตั๋วแบบไม่ได้คิด | Dancing with the crowd at the Bangkok Arena concert, tickets on impulse |
| BDMH | เดินสำรวจตลาดทุ่งครุพลาซ่าที่คนแน่นหลังเลิกงาน | Exploring the busy Tungkru Plaza Market lanes after work |
| BDSN | มื้อค่ำท่ามกลางผู้คนที่พาราไดซ์ พาร์ค ร้านที่มีคนโพสต์ไว้ | Dinner in the Paradise Park crowd, a restaurant someone posted |
| BDSH | สตรีทฟู้ดอุดมสุขที่คนแน่นตอนพลบค่ำ สุ่มเลือกร้านเอา | Udom Suk's crowded street food at dusk, stalls picked at random |
| BFMN | รันคลับตอนเย็นกับก๊วนบนถนนเลียบคลองในหนองแขม | Evening run club with your crew on the Nong Khaem canal road |
| BFMH | ฝูงคนดูพระอาทิตย์ตกที่บางขุนเทียน คุณยังเดินป่าชายเลนเส้นเดิม | Sunset crowds at Bang Khun Thian, and still your mangrove walk |
| BFSN | ธรรมเนียมดูหนังคืนวันศุกร์ในโรงที่ซีคอนสแควร์ที่คนเต็ม | Your Friday film ritual in a packed Seacon Square cinema |
| BFSH | ปลาหมึกย่างจากสตรีทฟู้ดประชาอุทิศที่คนแน่น แม่ค้ารู้ว่าคุณสั่งอะไร | Grilled squid from busy Pracha Uthit street food, they know your order |
| CDMN | ปั่นคนเดียวบนถนนเลียบคลองในสะพานสูงที่ไม่เคยรู้จัก ไปจบที่คาเฟ่ | Solo ride down an unknown Saphan Sung canal road to a café |
| CDMH | เดินซอยริมคลองเปรมประชากรคนเดียวตอนพลบค่ำ ทุกอย่างยังแปลกตา | Walking the Khlong Prem Prachakon lanes alone at dusk, all unfamiliar |
| CDSN | คาเฟ่ในสวนริมคลองที่เจอในแผนที่ นั่งคนเดียวทั้งร้าน | A canal-side garden café you found on the map, all to yourself |
| CDSH | มื้อค่ำกุ้งแม่น้ำเผาคนเดียวที่ร้านริมคลอง ร้านที่มีคนยืนยันว่าเด็ด | Dinner of river prawns at a canal shop someone swore by |
| CFMN | วิ่งรอบสวนวังทอง 1 ตอนเย็น เพลย์ลิสต์เดิม | Your evening laps of Wang Thong 1 park, same playlist |
| CFMH | เดินช้า ๆ ตอนพลบค่ำผ่านวัดราชโอรสาราม ทางที่เดินประจำ | A slow dusk walk past Wat Ratchaorasaram, the lane you always take |
| CFSN | อ่านหนังสือในคาเฟ่เงียบ ๆ ฝั่งตะวันตก แมวประจำร้านจำคุณได้ | A book at a quiet café out west, the cat remembers you |
| CFSH | ข้าวหมกฮาลาลที่ร้านประจำในซอยเจริญกรุง 103 มองไฟริมแม่น้ำ | Halal khao mok at your stall on Charoen Krung 103, river lights |

#### ⛴️ Your friends want to follow the river south toward Rat Burana. Where to?

เพื่อน ๆ อยากล่องตามแม่น้ำลงใต้ไปทางราษฎร์บูรณะ ไปไหนกันดี?  
`le-down-river` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งนั่งเรือข้ามฟากต่อกันไปป๊อปอัปบนถนนเจริญนคร | The whole gang hopping river ferries to a Charoen Nakhon pop-up |
| BDMH | ทั้งแก๊งเดินสำรวจซอยรอบวัดบางปะกอก | Exploring the lanes round Wat Bang Pakok with the whole gang |
| BDSN | โต๊ะยาวที่เดอะ แจม แฟคทอรี่ ร้านริมน้ำที่มีคนโพสต์ไว้ | A long table at The Jam Factory, a riverside spot someone posted |
| BDSH | มื้อเที่ยงริมน้ำของทุกคนที่ร้านห้องแถวในตลาดน้อย ร้านที่เพื่อนยืนยันว่าเด็ด | Everyone's riverside lunch at a Talat Noi shophouse a friend swears by |
| BFMN | ก๊วนคุณวิ่งผ่านสวนคลองช่องนนทรีไปจนถึงแม่น้ำ | Your crew's run through Chong Nonsi Canal Park to the river |
| BFMH | พาแก๊งเดินชมจิตรกรรมฝาผนังวัดช่องนนทรี ธรรมเนียมประจำปีของคุณ | Walking the gang past the Wat Chong Nonsi murals, your yearly ritual |
| BFSN | มุมประจำของแก๊งในคาเฟ่ย่านบางปะกอก กาแฟมาก่อนจะทันสั่ง | Your gang's corner in a Bang Pakok café, coffees before you order |
| BFSH | ข้าวมันไก่ริมน้ำของแก๊งที่บุคคโล ร้านเดิมตั้งแต่สมัยมหาวิทยาลัย | Your gang's riverside khao man gai in Bukkhalo, same shop since uni |
| CDMN | เดินดูสตูดิโอใน Warehouse 30 กับเพื่อนอีกคน อยากรู้ไปทุกห้อง | Walking Warehouse 30's studios with one friend, curious about every door |
| CDMH | เดินสำรวจตรอกเก่ารอบวัดกัลยาณมิตรกับเพื่อนอีกคน | With one friend, exploring the old lanes round Wat Kalayanamit |
| CDSN | ลาเต้สองแก้วที่คาเฟ่ริมน้ำใต้สะพานกรุงเทพ เพิ่งสังเกตเห็น | Two lattes at a riverside café under Krung Thep Bridge, just spotted |
| CDSH | มื้อเที่ยงริมน้ำสองคนในราษฎร์บูรณะ ร้านที่ไม่มีป้ายชื่อ | Riverside lunch for two in Rat Burana, an unmarked shop |
| CFMN | เกือบทุกเย็นวิ่งในซอยแถวพระราม 3 กับเพื่อนเก่าอีกคน | Most evenings jogging the sois off Rama III beside one old friend |
| CFMH | เดินรอบวัดยานนาวาวัดรูปเรือสำเภากับเพื่อนอีกคน เป็นธรรมเนียมของสองคน | Walking round Wat Yannawa's boat-shaped temple with one friend, a ritual |
| CFSN | โต๊ะริมหน้าต่างกับเพื่อนอีกคนที่คาเฟ่ในเอเชียทีค เหมือนเคย | Your window table with one friend at an Asiatique café, as ever |
| CFSH | ข้าวแกงเจกับเพื่อนอีกคนที่ร้านประจำแถวถนนพระราม 3 | Vegetarian khao gaeng with one friend at your stall off Rama III |

#### 🚝 A solo day out at the far end of the Sukhumvit line. Where do you go?

เที่ยวคนเดียวแถวปลายสายสุขุมวิท ไปไหนดี?  
`le-sukhumvit-end` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เวิร์กช็อปงานประดิษฐ์ครั้งแรกกับคนแปลกหน้าที่ทรู ดิจิทัล พาร์ค | A first maker workshop with strangers at True Digital Park |
| BDMH | เดินทัวร์ชุมชนริมคลองอ่อนนุชกับคนแปลกหน้า | A walking tour of the On Nut canal communities with strangers |
| BDSN | งานแสดงสินค้าคนแน่นที่ไบเทคที่เพิ่งได้ยินชื่อ ชิมทุกบูธ | A busy BITEC expo you just heard about, snacking at every booth |
| BDSH | มื้อเที่ยงที่ร้านข้าวแกงคนแน่นย่านบางจาก ร้านที่คนแปลกหน้ายืนยันว่าเด็ด | Busy lunch at a Bang Chak curry shop a stranger swears by |
| BFMN | ชมรมพายเรือวันเสาร์ที่บึงหนองบอน ทุกคนรู้จักชื่อคุณ | Saturday paddle club on Nong Bon lake, everyone knows your name |
| BFMH | เดินเช้ากับผู้คนรอบวัดธรรมมงคล ทุกวันเสาร์ | A morning walk with the crowd round Wat Thammamongkhon, every Saturday |
| BFSN | โต๊ะประจำในฟู้ดฮอลล์ห้างเซ็นทรัล บางนาที่คนเยอะ | Your table in the busy Central Bangna mall food hall |
| BFSH | ข้าวมันไก่ร้านริมคลองที่คนแน่น ลุงจำคุณได้ | Khao man gai at the busy canal-side shop, the uncle knows you |
| CDMN | ปั่นจักรยานคนเดียวไปคาเฟ่ในบางนาที่เพิ่งเปิดสัปดาห์นี้ | Cycling alone to a Bang Na café that opened this week |
| CDMH | เดินรอบบริเวณวัดมหาบุศย์เก่าริมคลองเป็นครั้งแรก | A first walk round the old Wat Mahabut grounds by the canal |
| CDSN | คาเฟ่วีแกนเงียบ ๆ ในสุขุมวิท 101 ที่เพิ่งเจอ ปิดแล็ปท็อปไว้ | A quiet vegan café on Sukhumvit 101 you found, laptop closed |
| CDSH | อาหารเช้าที่ร้านเก่าริมคลองประเวศ ในซอยที่เคยแค่ขับผ่าน | Breakfast at an old Prawet canal shop down a soi you've passed |
| CFMN | ว่ายน้ำเช้าที่สระในบางนา เลนสี่มาตั้งแต่สมัยเรียน | Early swim laps at the Bang Na pool, lane four since school |
| CFMH | เดินเงียบ ๆ เลียบคลองประเวศ ยังเดินทุกเช้า | Your quiet walk along the Prawet canal, still every morning |
| CFSN | โต๊ะประจำในคาเฟ่โคเวิร์กกิงย่านบางนา เปิดสมุดสเก็ตช์อีกแล้ว | Your desk at a Bang Na co-working café, sketchbook open again |
| CFSH | โจ๊กริมคลองพระโขนงที่เก้าอี้ตัวเดิม ตักมาให้ก่อนจะทันสั่ง | Jok by Phra Khanong canal at your stool, ladled before you ask |

### Seasonal (24)

#### 🌧️ The storm just stopped and the evening is cool. You…

พายุเพิ่งผ่านไป เย็นนี้อากาศสบาย คุณจะ…  
`rain` · context: solo · months: May, Jun, Jul, Aug, Sep, Oct · twin: `toohot`

| Type | ไทย | English |
|---|---|---|
| BDMN | ลุยแอ่งน้ำไปตลาดนัดปัฐวิกรณ์ ตลาดมือสองคนแน่น ได้มาสักที | Puddle-hop into Pattavikorn's packed second-hand maze. Finally |
| BDMH | เดินริมคลองแสนแสบ มีนบุรี คนออกมาเดินกันเต็ม มาครั้งแรก | Walk the busy Saen Saep canal path in Min Buri, first time |
| BDSN | ไปสมทบเพื่อนของเพื่อนบนรูฟท็อปย่านสาทร ร้านเพิ่งเปิดสัปดาห์นี้ | Friends of friends on a Sathon rooftop that opened this week |
| BDSH | ตระเวนกินสตรีทฟู้ดย่านรามคำแหงที่คนแน่นขนัด ลองทีละจาน | Hunt through Ramkhamhaeng's packed student food lanes, plate by plate |
| BFMN | ไถสเก็ตวนกับแก๊งประจำสัปดาห์ที่ลานเรดบูลในร่ม | Skate laps with the weekly crew at the indoor Red Bull park |
| BFMH | เดินเล่นตลาดต้นไม้เทเวศร์ที่ยังเปียกฝน กับแก๊งเก่า | Wander the dripping Thewet plant market with the old gang |
| BFSN | ทุกคนกลับมานั่งโต๊ะประจำที่เอ็มสเฟียร์ เปิดเพลย์ลิสต์หน้าฝน | The whole crowd back at your table in EmSphere, rain playlist on |
| BFSH | จิ้มจุ่มสูตรเก่าที่ถนนศรีวรา หม้อของแก๊งมาเสิร์ฟโดยไม่ต้องสั่ง | Old-style jim jum on Sriwara Road, the gang's pot out without asking |
| CDMN | เดินคนเดียวไปโชคชัย 4 หาคาเฟ่ที่มีคนบอกต่อ ลุยแอ่งน้ำไปด้วย | Walk Chokchai 4 alone to a café someone mentioned, puddles and all |
| CDMH | เดินสำรวจตรอกริมคลองสะพานสูงคนเดียว บ้านไม้ยังมีน้ำฝนหยด | Explore Saphan Sung's canal-side lanes alone, wooden houses dripping |
| CDSN | ร้านหนังสือแถวสนามเป้าที่ใคร ๆ ก็โพสต์ นั่งอ่านริมหน้าต่างที่เปิดรับลม | That Sanam Pao bookshop everyone keeps posting, reading by the open windows |
| CDSH | ร้านก๋วยเตี๋ยวเก่าบนถนนสุขสวัสดิ์ที่เดินเข้าแบบเดา ๆ นั่งอยู่นานไม่รีบ | Old Suk Sawat noodle shop, picked on a hunch, lingering for ages |
| CFMN | ปีนโบลเดอริงตอนเย็นที่เดอะ ปาร์ค อากาศเย็นลงแล้ว กำแพงเดิม | Evening climb at The PARQ's bouldering studio, cooler now, same walls |
| CFMH | เดินถนนเลียบคลองในหนองแขมเหมือนทุกเย็น หญ้ายังเปียกฝน | Walking the Nong Khaem canal road like every evening, wet grass |
| CFSN | มุมประจำในคาเฟ่ถนนเจริญนคร นั่งสเก็ตช์แม่น้ำที่สะท้อนไฟ | Your corner at a Charoen Nakhon café, sketching the river's glow |
| CFSH | โจ๊กร้อน ๆ แถววัดหลักสี่ ตักใส่ชามมาให้ก่อนคุณจะสั่ง | Hot jok by Wat Lak Si, the bowl ladled before you order |

#### 🌧️ Date night, and it starts pouring. Where do you two go?

คืนเดต แล้วฝนก็เทลงมา คุณสองคนจะไปไหนต่อ?  
`rainy-date` · context: date · months: May, Jun, Jul, Aug, Sep, Oct

*As a friend meetup (members without 💘):* Out with a friend from the app, and it starts pouring. Where do you two go? / ออกไปกับเพื่อนที่เจอในแอป แล้วฝนก็เทลงมา คุณสองคนจะไปไหนต่อ?

| Type | ไทย | English |
|---|---|---|
| BDMN | วิ่งฝ่าฝนเข้างานเอ็กซ์โปอะไรก็ได้ที่คนแน่นศูนย์ฯ สิริกิติ์ | Dash through the rain into whatever packed expo fills Queen Sirikit Centre |
| BDMH | เบียดขึ้นเรือคลองแสนแสบที่คนแน่น แล้วสุ่มลงสักท่า | Squeeze onto a packed Saen Saep boat, hopping off somewhere random |
| BDSN | หลบฝนในฟู้ดฮอลล์สยามพารากอนที่คนคึกคัก ร้านที่ยังไม่รู้จักเต็มไปหมด | Shelter in Siam Paragon's buzzing food hall, stalls you don't know yet |
| BDSH | หลบใต้กันสาดร้านเสียงดังแถวท่าเรือวัดเทพลีลา สั่งอะไรก็ได้ที่กำลังร้อน ๆ | Under a noisy stall's awning by Wat Thepleela pier, ordering whatever's steaming |
| BFMN | ตีแบดในร่มจนฝนหยุด ก๊วนวันพฤหัสโบกมือเรียกคุณเข้าไปเล่น | Indoor badminton till the rain stops, the Thursday crowd waves you in |
| BFMH | มุดเข้าซอยมีหลังคาในประตูน้ำที่คนแน่น ร้านขนมที่คุณรู้จักดี | Duck through Pratunam's crowded covered lanes, snack stalls you know well |
| BFSN | บราวน์ชูการ์คนแน่นตอนฝนเท วงรู้ว่าคุณจะขอเพลงอะไร | Packed Brown Sugar as it pours, the band knows your request |
| BFSH | ร้านประจำของคุณริมคลองอ่อนนุช ทุกคนเบียดกันใต้กันสาดผืนเดียว | Your stall by the On Nut canal, everyone squeezed under one awning |
| CDMN | หลบฝนเข้าเกตเวย์ แอท บางซื่อ เดินสำรวจทีละชั้น | Ducking into Gateway at Bangsue, exploring it floor by floor |
| CDMH | เดินซอยแพร่งภูธรใต้แสงไฟเป็นครั้งแรก กางร่มคันเดียว | Walking Phraeng Phuthon's lamp-lit lanes for the first time, one umbrella |
| CDSN | คาเฟ่เล็ก ๆ ในตลาดน้อยที่เพิ่งเปิดสัปดาห์นี้ มองแม่น้ำพร่ามัวในสายฝน | A tiny Talat Noi café that opened this week, the river blurring |
| CDSH | ร้านก๋วยเตี๋ยวเก่าไอน้ำฟุ้งแถวตลาดพลู ที่สุ่มหลบเข้าไป | A steamy old noodle shop off Talat Phlu, ducked into at random |
| CFMN | เดินวนรอบซีคอนสแควร์ตอนพายุเข้า เส้นที่คุณเดินทุกครั้ง | Laps of Seacon Square as it storms, the walk you always do |
| CFMH | เดินริมคลองผ่านวัดหนองแขมเหมือนทุกที ฝนตกแดดออกก็เดิน | Your canal walk past Wat Nong Khaem, rain or shine, as ever |
| CFSN | โต๊ะมุมประจำของคุณที่เดอะ พรอมานาด ตอนฝนเท เปิดหนังสืออ่านกัน | Your corner table at The Promenade as it pours, books open |
| CFSH | บัวลอยร้อน ๆ ที่ร้านขนมไทยเก่าริมคลองสะพานสูง ร้านที่จำคุณได้ | Warm bua loi at the old canal-side dessert shop that remembers you |

#### 🎆 New Year's Eve. How do you see the new year in?

คืนข้ามปี คุณต้อนรับปีใหม่แบบไหน?  
`countdown` · context: party · months: Dec

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกแก๊งไปเต้นที่คลับย่านทองหล่อ ที่เพิ่งได้ยินชื่อมา | Dancing at a Thonglor club the whole group just heard about |
| BDMH | ยกกลุ่มใหญ่เดินหามุมดูพลุตามซอยเก่าย่านอิสรภาพ | A big group hunting a fireworks view through Itsaraphap's old lanes |
| BDSN | ยกเพื่อนกลุ่มใหญ่ขึ้นรูฟท็อปฝั่งคลองสาน ดูพลุใกล้ ๆ ได้ไปสักที | A crowd of friends on a Khlong San rooftop, fireworks close, finally |
| BDSH | พาแก๊งไปกินข้าวต้มตอนเที่ยงคืนที่ร้านห้องแถวฝั่งธนบุรี ที่มีคนบอกต่อมา | Midnight khao tom for the gang, a Thon Buri shophouse someone mentioned |
| BFMN | เต้นตามดีเจที่ลานเคานต์ดาวน์เซ็นทรัลเวิลด์กับแก๊ง ไปทุกปี | Dancing to the DJ at CentralWorld's countdown with the crew, every year |
| BFMH | เดินซอยเก่าบางลำพูตอนเที่ยงคืนกับแก๊ง ทำกันทุกปี | The gang's yearly midnight walk through Bang Lamphu's old lanes |
| BFSN | เคานต์ดาวน์ประจำปีของแก๊งบนรูฟท็อปร้านเดิมแถวประตูน้ำ โต๊ะจองไว้ให้แล้ว | The gang's yearly countdown on your Pratunam rooftop, the table saved |
| BFSH | ยกแก๊งนับถอยหลังที่โต๊ะเดิมในร้านห้องแถวเก่าบนถนนรามอินทรา | The gang counting down at your table, an old Ram Inthra shophouse |
| CDMN | วิ่งตอนเที่ยงคืนกับเพื่อนสักคนผ่านย่านยานนาวา เส้นทางที่ทั้งคู่ไม่เคยวิ่ง | Midnight run with one friend through Yan Nawa, a route neither knows |
| CDMH | เดินเล่นตอนเที่ยงคืนกับเพื่อนสักคนในปากคลองตลาด ไม่เคยเห็นตลาดตอนดึกมาก่อน | Midnight stroll with one friend through Pak Khlong Talat, a first look |
| CDSN | คาเฟ่แจ๊สบนถนนเจริญนครที่เปิดเมื่อสัปดาห์ก่อน ไปกับเพื่อนสักคน | A jazz café on Charoen Nakhon that opened last week, one friend |
| CDSH | เคานต์ดาวน์ที่ตลาดน้อยครั้งแรกกับเพื่อนสักคน นั่งบนท่าน้ำเก่า | First Talat Noi countdown with one friend, sat on an old pier |
| CFMN | นอนก่อน 5 ทุ่ม แล้วตื่นไปเดินรอบวิทยาเขตเกษตรฯ ตอนพระอาทิตย์ขึ้น ทำทุกปี | Asleep by eleven, then your yearly sunrise lap of the Kasetsart campus |
| CFMH | เช้าวันปีใหม่ เตะตะกร้อกับเพื่อนบ้านสองคนในซอยบ้านคุณแถวนวมินทร์ | New Year's morning takraw with two neighbours in your lane off Nawamin |
| CFSN | เคานต์ดาวน์ชิล ๆ กับเพื่อนสองคนที่เดอะ คอมมอนส์ มุมเดิมชั้นบน | A calm countdown with two friends at The Commons, your corner upstairs |
| CFSH | อยู่บ้านกับตายาย ขนมจากตลาดบางแค นั่งดูเคานต์ดาวน์ทางทีวีเหมือนทุกปี | At home with your grandparents, Bang Khae sweets, the yearly TV countdown |

#### 🥵 The hottest afternoon of April, and the day is all yours. You…

บ่ายที่ร้อนที่สุดของเดือนเมษายน วันนี้ทั้งวันเป็นของคุณ คุณจะ…  
`toohot` · context: solo · months: Mar, Apr, May · twin: `rain`

| Type | ไทย | English |
|---|---|---|
| BDMN | ได้ไปเล่นสไลเดอร์ที่สวนน้ำสวนสยามสักที ท่ามกลางคนแปลกหน้าเสียงกรี๊ดลั่น | Siam Amazing Park's water slides, finally, in a crowd of screaming strangers |
| BDMH | ลงรถไฟฟ้าที่สถานีบางไผ่ เดินสำรวจริมคลองบางหลวงใต้ร่มไม้ คุยกับคนขายของไปตลอดทาง | Explore shady Khlong Bang Luang from MRT Bang Phai, chatting with vendors |
| BDSN | งานเอ็กซ์โปอะไรก็ได้ที่จัดในศูนย์การประชุมแห่งชาติสิริกิติ์วันนี้ เดินกินไปกับฝูงคน | Whatever expo fills Queen Sirikit Centre today, snacking with the crowd |
| BDSH | ร้านน้ำแข็งไสเก่าคนแน่นแถวสำเพ็งที่ใคร ๆ ก็โพสต์ ได้กินสักที | That packed old shaved ice shop off Sampeng Lane everyone keeps posting |
| BFMN | ฟิตเนสเย็นฉ่ำในเดอะ สตรีท รัชดา เพื่อนในคลาสปั่นโบกมือเรียกคุณ | The Street Ratchada's cool gym, where your spin class waves you in |
| BFMH | เล่นสงกรานต์ที่ซอยรามบุตรีกับฝูงชนเปียกโชก ทุกเมษาตั้งแต่สมัยเรียน | Songkran on Soi Rambuttri with the soaked crowd, every April since uni |
| BFSN | นั่งตากแอร์ในฟู้ดคอร์ตคนแน่นที่เทอร์มินอล 21 โต๊ะเดิม หน้าคุ้น ๆ เดิม | Terminal 21's busy, cool food court, the same faces at your table |
| BFSH | ชาเย็นร้านประจำแถวรามคำแหง โต๊ะเต็ม นั่งคุยข้ามโต๊ะกันไปมา | Iced Thai tea at your stall by Ramkhamhaeng, chatting across busy tables |
| CDMN | เดินเล่นคนเดียวในหอศิลป์กรุงเทพฯ ห้องแอร์เย็น ๆ ดูงานที่ไม่รู้อะไรมาก่อนเลย | Wander BACC's cool floors alone, a show you know nothing about |
| CDMH | เดินเล่นคนเดียวในวัดบางบอนที่ร่มรื่น มาแถวนี้ครั้งแรก | Wander the shady old grounds of Wat Bang Bon alone. A first |
| CDSN | สุ่มดูหนังสักเรื่องที่เมเจอร์ รัชโยธิน ที่นั่งเย็นที่สุดในเมือง | A random film at Major Ratchayothin, the coldest seat in town |
| CDSH | แวะพิพิธภัณฑ์กองทัพอากาศแบบไม่ได้คิดไว้ ค่อย ๆ อ่านป้ายใต้เครื่องบินเก่าทุกลำ | The Air Force Museum's old planes, on a whim, reading every label |
| CFMN | ว่ายน้ำตอนบ่ายแก่ที่สระศูนย์เยาวชนคลองเตย เลนสี่เหมือนเคย | Swim at the Khlong Toei Youth Centre pool, lane four as ever |
| CFMH | ปั่นช้า ๆ ใต้ร่มไม้ริมคลองบางหลวง ป้า ๆ โบกมือทักจากหน้าบ้าน | Shady canal ride by Khlong Bang Luang, aunties waving from porches |
| CFSN | ที่นั่งประจำในร้านหนังสือแถวประดิพัทธ์ แอร์เย็น ๆ กับเล่มโปรดที่อ่านซ้ำ | Your seat in a Pradiphat bookshop, a favourite reread in aircon |
| CFSH | ชาเย็นกับขนมฝรั่งกุฎีจีนร้านเจ้าประจำ กินมาตั้งแต่เด็ก | Iced tea and khanom farang at your Kudi Chin bakery, since childhood |

#### 🌧️ 6 pm, the soi outside the office floods and traffic stops dead. You and your coworkers…

6 โมงเย็น น้ำท่วมซอยหน้าออฟฟิศ รถติดนิ่ง คุณกับเพื่อนร่วมงาน…  
`ev-flooded-soi` · context: coworkers · months: Jun, Jul, Aug, Sep, Oct

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งทีมไปโบว์ลิ่งที่เมเจอร์ รัชโยธินกันครั้งแรก | The whole team's first bowling night at Major Ratchayothin |
| BDMH | ทั้งทีมลุยน้ำเข้าไปเดินสำรวจใต้ชายคาตึกเก่าทรงวาด | The whole team wades into Song Wat's old arcades to explore |
| BDSN | ทั้งทีมไปลองฟู้ดฮอลล์วัน แบงค็อกสักที | The whole team tries the One Bangkok food hall, finally |
| BDSH | ทั้งทีมเบียดเข้าร้านข้าวมันไก่ประตูน้ำที่ใคร ๆ ก็โพสต์ | The whole team crams into the Pratunam chicken rice everyone's posting |
| BFMN | คลาสปั่นจักรยานประจำสัปดาห์ของก๊วนออฟฟิศ ที่สตูดิโอแถวรัชดา | The office crew's weekly spin class at a Ratchada studio |
| BFMH | พับขากางเกง ทั้งทีมเดินลุยน้ำไปกินก๋วยเตี๋ยวโบ๊เบ๊ เป็นธรรมเนียมหน้าน้ำท่วม | Trousers rolled, the team walks to Bobae noodles, a flood ritual |
| BFSN | มื้อเย็นวันศุกร์ที่ทีมนัดกันประจำที่ซีคอนสแควร์ นั่งกันจนน้ำลด | The team's standing Friday dinner at Seacon Square till it drains |
| BFSH | ทั้งออฟฟิศเข้าร้านข้าวหมกฮาลาลแถวเจริญกรุง ป้า ๆ โบกมือทัก | Everyone into the Charoen Krung halal khao mok shop, aunties waving |
| CDMN | ลุยน้ำกับเพื่อนร่วมงานสักคนเข้าเดอะมอลล์ บางแค แล้วเดินสำรวจ | Wade with one coworker into The Mall Bang Khae and explore |
| CDMH | พอฝนซา เพื่อนร่วมงานสักคนพาเดินซอยลับในตลาดน้อย | When it eases, one coworker walks you through Talat Noi's hidden lanes |
| CDSN | นั่งรอฝนกับเพื่อนร่วมงานสักคนในคาเฟ่ไม่มีป้ายย่านสาทร | Wait it out with one coworker in a Sathon café, no signboard |
| CDSH | สองคนแวะร้านก๋วยเตี๋ยวเก่าแถวพระโขนงเพราะอยากรู้มานาน | Two of you, curious, duck into an old Phra Khanong noodle shop |
| CFMN | วิ่งลู่กับเพื่อนร่วมงานสักคนที่ยิมแถวเอกมัย ทุกวันอังคาร | A treadmill run with one coworker at the Ekkamai gym, every Tuesday |
| CFMH | มวยไทยกับเพื่อนร่วมงานสักคนแถวพัฒนาการ ครูมวยรู้จักทั้งคู่ | Muay thai with one coworker at Phatthanakan, the trainer knows you both |
| CFSN | กับเพื่อนร่วมงานสักคน คาเฟ่ย่านวังทองหลาง ลาเต้มาโดยไม่ต้องสั่ง | One coworker, a Wang Thonglang café, lattes made without asking |
| CFSH | ร้านเดิมริมสุขสวัสดิ์ กับเพื่อนร่วมงานสักคน เจ้าของอุ่นน้ำซุปไว้รอ | Your stall on Suk Sawat, one coworker, broth kept hot for you |

#### 😷 A hazy day and the air is bad. Where do you meet your friends?

วันนี้ฝุ่นหนา อากาศแย่ นัดเพื่อนที่ไหนดี?  
`ev-haze-day` · context: friends · months: Jan, Feb, Mar

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งลงคลาสเต้นเคป็อปครั้งแรก ที่สตูดิโอในสยามสแควร์ | The whole gang's first K-pop dance class, a Siam Square studio |
| BDMH | แก๊งไปเดินสำรวจพิพิธภัณฑ์เรือพระราชพิธี ในร่มทั้งหมด | The gang explores the Royal Barges museum, all indoors |
| BDSN | แก๊งไปกินมื้อเที่ยงมังสวิรัติที่เทอร์มินอล 21 พระราม 3 ร้านที่กำลังดังสัปดาห์นี้ | The gang's vegan lunch at Terminal 21 Rama 3, trending this week |
| BDSH | แก๊งได้นั่งกินร้านแต้จิ๋วเก่าบนถนนแปลงนามสักที | The gang finally sits down at an old Plaeng Nam Teochew place |
| BFMN | ตีแบดในร่มกับก๊วนเดิมที่คอร์ตแถวรามคำแหง | Indoor badminton with your crew at the Ramkhamhaeng courts |
| BFMH | มวยไทยในร่มกับแก๊งเดิมแถวลาดพร้าว แล้วชาเย็นต่อ | Indoor muay thai with your gang in Lat Phrao, Thai tea after |
| BFSN | โต๊ะประจำในคาเฟ่บอร์ดเกมแถวเอกมัย มากันทั้งแก๊ง | Your table at the Ekkamai board game café, the whole gang |
| BFSH | มื้อเที่ยงของแก๊งที่ตลาด อ.ต.ก. ป้า ๆ โบกมือเรียกเข้าร้าน | Gang lunch at Or Tor Kor market, the aunties wave you in |
| CDMN | เดินดูงานศิลปะห้าชั้นที่ MOCA กับเพื่อนสักคน มีคนแนะนำมา | Walk MOCA's five floors of art with one friend, someone recommended it |
| CDMH | เดินชมห้องจัดแสดงพิพิธภัณฑสถานแห่งชาติ พระนคร กับเพื่อนสักคน อยากรู้ไปหมดทุกอย่าง | Wander the National Museum's galleries with one friend, curious about everything |
| CDSN | ตั๋วสองที่ที่ลิโด้ คอนเน็คท์ หนังที่ทั้งสองคนไม่รู้จัก | Two seats at Lido Connect, a film neither of you knows |
| CDSH | มื้อเที่ยงสองคนที่ร้านแกงไม่มีป้ายแถววัดอรุณ | Lunch for two at a Wat Arun curry shop with no signboard |
| CFMN | ตีแบดที่คอร์ตประจำในศูนย์เยาวชนไทย-ญี่ปุ่นกับเพื่อนสักคน | Badminton on your court at the Thai-Japanese Sports Centre, one friend |
| CFMH | เวิร์กช็อประบายสีหัวโขนอีกรอบกับเพื่อนสักคนที่บ้านศิลปิน | The mask workshop again with one friend at Baan Silapin |
| CFSN | แถวเดิมในโรงหนังแฟชั่นไอส์แลนด์ เพื่อนสักคนนั่งข้าง ๆ | Same row at the Fashion Island cinema, one friend beside you |
| CFSH | เพื่อนสักคนกับมุมเดิมในร้านก๋วยเตี๋ยวแถวสถานีรถไฟธนบุรี | One friend, your corner of a noodle shop by Thonburi station |

#### ⛈️ A storm strands you and a friend halfway across town. Plan B:

พายุเข้า คุณกับเพื่อนติดอยู่กลางทางอีกฝั่งเมือง แผนสำรองคือ…  
`ev-storm-stranded` · context: friends · months: May, Jun, Jul, Aug, Sep, Oct

| Type | ไทย | English |
|---|---|---|
| BDMN | หลบเข้าโซนเกมตู้คนแน่นในซีคอนสแควร์ ที่ทั้งสองคนยังไม่เคยไป | Duck into Seacon Square's packed arcade, neither of you has been |
| BDMH | วิ่งหลบเข้าตลาดประตูน้ำ เดินสำรวจทางเดินมีหลังคาที่คนพลุกพล่าน | Dash into Pratunam Market's busy covered lanes, exploring |
| BDSN | ทักเพื่อนมาเพิ่มอีกสามคน สุ่มร้านกินมื้อเย็นในเซ็นทรัล พระราม 2 | Three more friends, dinner somewhere random at Central Rama 2 |
| BDSH | ร้านแกงฮาลาลคึกคักแถวตลาดคลองสาน ได้ลองสักที | A lively halal curry shop by Khlong San market, finally |
| BFMN | เรียกก๊วนเดิมมาโบว์ลิ่งแถวบางกะปิ ปล่อยพายุไว้ข้างนอก | Call your crew to a Bang Kapi bowling alley, storm outside |
| BFMH | เดินตลาดมีนบุรีที่คนแน่นท่ามกลางฝน ถิ่นของคุณเอง | Walk busy Min Buri market in the rain, your home turf |
| BFSN | บิงซูถ้วยใหญ่แบ่งกันในคาเฟ่คนแน่นที่เซ็นทรัล พระราม 9 พนักงานจำได้ | Shared bingsu at a packed Central Rama 9 café, staff know you |
| BFSH | ตลาดพรานนกคนแน่น ก๋วยเตี๋ยวร้อน ๆ ใต้กันสาด ป้า ๆ โบกมือเรียก | Busy Phran Nok market, hot noodles under the awning, aunties waving |
| CDMN | วิ่งหลบเข้าแกลเลอรีเงียบ ๆ ในริเวอร์ ซิตี้ แค่สองคน เดินสำรวจ | Dash into River City's quiet galleries, just you two, exploring |
| CDMH | สองคนเดินเลี้ยวผิดเข้าซอยเก่ารอบวัดหลักสี่ | You two take a wrong turn walking old Wat Lak Si lanes |
| CDSN | คาเฟ่เล็ก ๆ แถวบางซื่อที่เพิ่งเจอ สองที่นั่ง ฝนกระทบกระจก | A tiny Bang Sue café just found, two seats, rain on glass |
| CDSH | ร้านก๋วยเตี๋ยวเก่าแถววัดราษฎร์บูรณะที่ทั้งสองคนยังไม่เคยลอง | An old Wat Rat Burana noodle shop neither of you has tried |
| CFMN | คุณสองคนว่ายน้ำที่สระในร่มแถวบางนา ไลฟ์การ์ดโบกมือทัก | Laps for you two at the Bang Na indoor pool, lifeguard waves |
| CFMH | เดินกลับบ้านเลียบคลองเส้นเดิมในบางพลัด แชร์ร่มคันเดียว | Walk your route home along a Bang Phlat canal, one umbrella |
| CFSN | สองที่นั่งเดิมในคาเฟ่ถนนเจริญนคร จนฝนหยุด | The same two seats in a Charoen Nakhon café till it clears |
| CFSH | ซุปร้อน ๆ สองที่ที่ร้านเดิมในบางคอแหลม | Hot soup for two at your stall in Bang Kho Laem |

#### 🥢 Rainy season, and an evening food walk with people you just met. Which part of town?

หน้าฝน ตอนเย็นนัดเดินกินกับคนที่เพิ่งรู้จัก ไปย่านไหนดี?  
`lc-food-walk` · context: meetup · months: Jun, Jul, Aug, Sep

| Type | ไทย | English |
|---|---|---|
| BDMN | กลุ่มใหญ่ตระเวนร้านป๊อปอัปรอบแฟชั่นไอส์แลนด์ ชิมร้านละคำ | A big group hopping Fashion Island's pop-up stalls, one bite each |
| BDMH | ทัวร์อาหารผ่านร้านอินเดียและร้านฮาลาลย่านพาหุรัดกับทั้งกลุ่ม | A food tour through Phahurat's Indian and halal stalls with the group |
| BDSN | ฟู้ดฮอลล์ในเอ็มสเฟียร์ หกคนแบ่งกินจานที่ยังไม่มีใครอ่านชื่อออก | EmSphere's food hall, six of you sharing plates nobody can pronounce |
| BDSH | ชามแรกของทั้งกลุ่มในซอยก๋วยเตี๋ยวเรืออนุสาวรีย์ชัยฯ | The group's first bowls in Victory Monument's boat noodle alley |
| BFMN | ทั้งโต๊ะประจำเดินวนชั้นอาหารสามย่านมิตรทาวน์ทุกเดือน | Your whole Table's monthly lap of Samyan Mitrtown's food floors |
| BFMH | ทั้งโต๊ะประจำเดินตลาดสะพานใหม่ ร้านเดิมตามลำดับเดิม | Your whole Table walking Saphan Mai Market, same stalls in order |
| BFSN | ฟู้ดฮอลล์ย่านทองหล่อ พนักงานรู้จักทั้งโต๊ะของคุณดี | A Thonglor food hall where the staff know your whole Table |
| BFSH | ข้าวหมกในชุมชนบ้านครัวกับทั้งโต๊ะประจำ จานซ้อนกันอีกแล้ว | Khao mok in Ban Khrua with your whole Table, plates stacking again |
| CDMN | สองคนตามหาร้านป๊อปอัปแถวอุดมสุข ไล่ไปทีละร้าน | Two of you hunting Udom Suk's food pop-ups, stall by stall |
| CDMH | สามคนเดินตลาดสะพานควายตอนพลบค่ำ ไปร้านที่มีคนแนะนำมา | Walking Saphan Khwai market at dusk, three of you, stalls someone recommended |
| CDSN | จานวีแกนสองที่แถวสนามเป้า ร้านที่เพิ่งเปิดเมื่อสัปดาห์ก่อน | Vegan plates for two near Sanam Pao, a café opened last week |
| CDSH | สามคนที่ตลาดนัดปัฐวิกรณ์ ร้านที่ยังไม่มีใครรู้จัก | Three of you at Pattavikorn Market, a stall none of you know |
| CFMN | เดินชั้นอาหารซีคอนสแควร์กับเพื่อนจากแอปสักคน ทุกคืนวันศุกร์ | Walking Seacon Square's food floors with one app friend, every Friday night |
| CFMH | เดินเล่นร้านรอบมหาวิทยาลัยรามคำแหงกับเพื่อนจากแอปสักคน ป้า ๆ จำได้ | Strolling Ramkhamhaeng University stalls with one app friend, the aunties know you |
| CFSN | โต๊ะประจำในคาเฟ่มังสวิรัติเงียบ ๆ ย่านเอกมัย กับเพื่อนจากแอปสักคน | Your table at a quiet Ekkamai vegetarian café, one app friend |
| CFSH | ก๋วยเตี๋ยวเจแถวสะพานขาวกับเพื่อนจากแอปสักคน ร้านจำเมนูคุณได้ | Jay noodles by Saphan Khao with one app friend, your order remembered |

#### 🧺 A rainy-season morning, and people from the app meet at a market far from the centre. Which one?

เช้าหน้าฝน คนจากแอปนัดเจอกันที่ตลาดไกลจากใจกลางเมือง ไปตลาดไหนดี?  
`le-local-market` · context: meetup · months: Jun, Jul, Aug, Sep

| Type | ไทย | English |
|---|---|---|
| BDMN | โต๊ะหกคนตามล่าร้านป๊อปอัปในตลาดวงศกร | A Table of six hunting the pop-up stalls at Wongsakorn Market |
| BDMH | โต๊ะของคนที่เพิ่งรู้จักกัน เดินสำรวจตลาดคลองเตยตอน 6 โมงเช้า | A Table of strangers exploring Khlong Toei Market at 6 am |
| BDSN | โต๊ะหกคนสุ่มลองคาเฟ่ในตลาดย่านอุดมสุข | A Table of six trying Udom Suk's market cafés at random |
| BDSH | โต๊ะยาวในตลาดทุ่งครุพลาซ่า สั่งอาหารที่ไม่มีใครเรียกชื่อถูก | A long Table at Tungkru Plaza Market, dishes nobody can name |
| BFMN | ทั้งโต๊ะของคุณวิ่งไปจบที่ร้านสมูทตี้ในตลาดสะพานควาย เป็นธรรมเนียม | Your whole Table runs to Saphan Khwai market for smoothies, a ritual |
| BFMH | โต๊ะของคุณทั้งโต๊ะเดินตลาดท่าดินแดงเก่า แม่ค้าจำหน้าได้หมด | Your whole Table walking old Tha Din Daeng market, vendors know you |
| BFSN | บูธใหญ่ของโต๊ะคุณที่คาเฟ่ในตลาดย่านหลักสี่ ทุกวันเสาร์ | Your Table's big booth at a Lak Si market café, every Saturday |
| BFSH | ทั้งโต๊ะของคุณนั่งร้านอาหารเช้าในตลาดพลู ลุงโบกมือทัก | Your whole Table at a Talat Phlu breakfast stall, the uncle waves |
| CDMN | เดินสำรวจร้านงานคราฟต์ที่ช่างชุ่ยกับเพื่อนจากแอปอีกคน | With one app friend, exploring the craft stalls at Chang Chui |
| CDMH | เดินตลาดใหม่ดอนเมืองครั้งแรกกับเพื่อนจากแอปอีกคน | First walk through Talat Mai Don Mueang with one app friend |
| CDSN | ลาเต้เย็นกับเพื่อนจากแอปอีกคน ที่ร้านในตลาดที่เพิ่งเจอ | Iced latte with one app friend at a stall you just found |
| CDSH | ก๋วยเตี๋ยวเรือกับเพื่อนจากแอปอีกคน ร้านริมคลองลับ ๆ ที่หัวตะเข้ | Boat noodles with one app friend, Hua Takhe's hidden canal shop |
| CFMN | ปั่นจักรยานวันเสาร์กับเพื่อนจากแอปอีกคน ร้านสมูทตี้ในตลาดทำให้โดยไม่ต้องสั่ง | Saturday cycle with one app friend, market smoothies made without asking |
| CFMH | ยังเดินวนตลาดสะพานใหม่ทุกวันเสาร์กับเพื่อนจากแอปอีกคน | Still your Saturday lap of Saphan Mai market with one app friend |
| CFSN | โต๊ะประจำที่คาเฟ่ในตลาดย่านสวนหลวงกับเพื่อนจากแอปสองคน ทุกสัปดาห์ | Your table at a Suan Luang market café, two app friends, weekly |
| CFSH | โจ๊กในตลาดคลองเตยกับเพื่อนจากแอปอีกคน เจ้าของร้านโบกมือทัก | Khlong Toei Market jok with one app friend, the owner waves |

#### 💦 Songkran afternoon, and the whole city is splashing. Where are you?

บ่ายวันสงกรานต์ ทั้งเมืองเล่นน้ำกันแล้ว คุณอยู่ที่ไหน?  
`se-songkran-day` · context: party · months: Apr

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งบุกสยามสแควร์ สงครามน้ำที่ใคร ๆ ก็โพสต์กันอยู่ | The whole gang at Siam Square, the water fight everyone keeps posting |
| BDMH | พาแก๊งไปตามคำบอกต่อ เล่นน้ำถนนวิสุทธิกษัตริย์ ย่านเมืองเก่า | With the gang, chasing a tip: Wisut Kasat's old-town water fights |
| BDSN | ตัวเปียกโชก ทั้งแก๊งหลงเข้าคาเฟ่ย่านสีลมโดยบังเอิญ | Dripping wet, the whole gang stumbled into a Silom café |
| BDSH | แก๊งตามหาข้าวแช่ในตลาดนางเลิ้งที่มีคนโพสต์ไว้ | The gang tracks down the Nang Loeng khao chae someone posted |
| BFMN | สีลมกับแก๊ง เจ้าของร้านเติมน้ำใส่ถังให้โดยไม่ต้องขอ | Silom with the crew, the shopkeeper refilling your buckets without asking |
| BFMH | เล่นน้ำในซอยที่โตมา ป้า ๆ สาดใส่ทุกคนไม่เลือกหน้า | Water fights in the lane you grew up in, aunties soaking everyone |
| BFSN | คาเฟ่ประจำของแก๊งที่ถนนรางน้ำ เปิดเพลงสงกรานต์ นั่งตัวแห้งสบาย ๆ | Your crew's café on Rang Nam, Songkran playlist on, staying dry |
| BFSH | ธรรมเนียมสงกรานต์ของครอบครัว กินข้าวแช่โต๊ะยาวที่บางแค | The family's Songkran ritual: khao chae at a long Bang Khae table |
| CDMN | ปั่นจักรยานสำรวจถนนพระราม 3 ที่โล่งทั้งเส้น แค่สองคน | Exploring the empty Rama III road on bikes, just you two |
| CDMH | ได้เดินสำรวจตรอกกุฎีจีนกับเพื่อนหนึ่งคนซะที เด็ก ๆ เล่นน้ำกันเบา ๆ | With one friend, finally exploring Kudi Chin's lanes, kids splashing gently |
| CDSN | คาเฟ่ในอารีย์ที่เพิ่งเจอ นั่งกับเพื่อนหนึ่งคน ดูคนเล่นน้ำผ่านกระจก | A café you just found in Ari, one friend, watching through glass |
| CDSH | คนขับแท็กซี่แนะมา ก๋วยเตี๋ยวริมคลองหัวตะเข้ ไปกันสองคน | A tip from the taxi driver: Hua Takhe canal noodles for two |
| CFMN | ตีแบดที่คอร์ตประจำแถวบางกะปิกับเพื่อนหนึ่งคน ตัวแห้งทั้งวัน | Badminton at your court in Bang Kapi with one friend, staying dry |
| CFMH | เดินเล่นริมคลองภาษีเจริญกับคุณตาคุณยาย เหมือนทุกเมษาฯ | Strolling Khlong Phasi Charoen with your grandparent, like every April |
| CFSN | ที่นั่งประจำในเมเจอร์ รัชโยธิน ดูหนังกับเพื่อนหนึ่งคน ตัวแห้งสนิท | Your seat at Major Ratchayothin with one friend, a film, staying dry |
| CFSH | กินข้าวแช่กับพ่อแม่ ร้านในตลาดมีนบุรีเก็บไว้ให้สามชุด | Khao chae with your parents; the Min Buri stall saves you three |

#### 🗓️ Songkran long weekend, and your friends are all staying in town. How does it come together?

หยุดยาวสงกรานต์ เพื่อน ๆ อยู่กรุงเทพฯ กันหมด แผนเกิดขึ้นยังไง?  
`se-songkran-break` · context: friends · kind: plan · months: Apr

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | ทั้งแก๊งตัดสินใจกันตรงนั้นเลย ไปเต้นปาร์ตี้โฟมที่ถนนข้าวสาร | On the spot, the gang dancing at a Khao San foam party |
| BDMH 🎲 | ใครว่างก็ไป ลุยสำรวจสงกรานต์ริมคลองตลิ่งชัน ไม่ต้องวางแผน | Whoever's free, exploring Taling Chan's canal water fights, no plan |
| BDSN 🎲 | แก๊งลอยไปคาเฟ่แถวบางมดที่มีคนโพสต์ไว้ ไม่ได้จองอะไรเลย | The gang drifts to Bang Mot cafés someone posted, nothing booked |
| BDSH 🎲 | เที่ยงทักแก๊ง ไปข้าวหมกบ้านครัวที่มีคนแนะนำมา | Noon message to the gang: the Ban Khrua khao mok someone recommended |
| BFMN 🗓️ | จองสนามฟุตซอลประจำของแก๊งไว้หลายสัปดาห์ เตะเสร็จไปเล่นน้ำต่อ | Your crew's futsal pitch booked weeks ahead, water fights after |
| BFMH 🗓️ | นัดกันไว้ล่วงหน้าหนึ่งอาทิตย์ แก๊งเดินเล่นน้ำริมคลองบางหลวงเหมือนทุกปี | Set a week ahead: the gang's yearly walk along Khlong Bang Luang |
| BFSN 🗓️ | จองไว้หลายสัปดาห์ โต๊ะยาวของแก๊งประจำที่คาเฟ่ย่านประดิพัทธ์ | Booked weeks ahead: your crew's long table at a Pradiphat café |
| BFSH 🗓️ | จองล่วงหน้าหนึ่งอาทิตย์ มื้อเที่ยงซีฟู้ดของแก๊งประจำย่านบางเขน | Booked a week ahead: your gang's seafood lunch in Bang Khen |
| CDMN 🎲 | ทักเพื่อนหนึ่งคน ไปปั่นจักรยานที่สวนคลองช่องนนทรี ถึงเวลาซะที | Text one friend: Chong Nonsi Canal Park by bike, about time |
| CDMH 🎲 | เพื่อนชวนแบบกะทันหัน เลยไปเดินสำรวจตรอกริมคลองย่านบางกอกน้อย | One friend's last-minute idea: exploring Bangkok Noi's canal lanes on foot |
| CDSN 🎲 | นึกได้ก็ไปเลย สองคนไปลองคาเฟ่ลาดพร้าวที่ใคร ๆ ก็โพสต์ | On a whim, you two try the Lat Phrao café everyone's posting |
| CDSH 🎲 | ก๋วยเตี๋ยวสองชาม ร้านเก่าร้านไหนในหนองแขมเปิดก็เข้าร้านนั้น | Noodles for two at whichever old Nong Khaem shop is open |
| CFMN 🗓️ | นัดกันไว้หลายสัปดาห์ วิ่งรอบสวนธนบุรีรมย์กับเพื่อนหนึ่งคนทุกวันหยุด | Planned weeks ago: one friend, Thonburirom Park laps every holiday |
| CFMH 🗓️ | นัดกันไว้แล้ว สองคนเดินซอยเก่าย่านบางลำพูอีกรอบ | Planned ahead: you two walk Bang Lamphu's old lanes again |
| CFSN 🗓️ | จองไว้ล่วงหน้าหลายวัน มุมประจำสำหรับสองคนในคาเฟ่ย่านเอกมัย | Booked days ahead: your corner table for two at an Ekkamai café |
| CFSH 🗓️ | นัดกันไว้หลายสัปดาห์ ก๋วยเตี๋ยวแถวบางยี่ขัน เจ้าของร้านจำสองคนได้ | Planned for weeks: Bang Yi Khan noodles, the owner knows you two |

#### 🪷 Loy Krathong night with a few people from the app. Where does your Table go?

คืนลอยกระทงกับเพื่อนใหม่จากแอป โต๊ะของคุณไปไหนกัน?  
`se-loy-krathong` · context: meetup · months: Nov

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งโต๊ะไปสวนเบญจกิติ ทะเลสาบประดับไฟที่ใคร ๆ ก็โพสต์ | The whole Table at Benjakitti, the lit lake everyone keeps posting |
| BDMH | ทั้งโต๊ะเดินตามฝูงคนไปสวนสันติชัยปราการ ไม่มีใครรู้ทางสักคน | The whole Table following the crowd to Santichaiprakarn, nobody with a map |
| BDSN | โต๊ะยาวริมน้ำที่เอเชียทีคตามที่มีคนโพสต์ไว้ ดูกระทงลอยผ่าน | A long riverside table at Asiatique someone posted, krathong drifting past |
| BDSH | หมึกย่างนั่งเก้าอี้พลาสติกแถวสวนสันติชัยปราการ คนแปลกหน้ากลายเป็นเพื่อน | Grilled squid on stools near Santichaiprakarn Park, strangers becoming friends |
| BFMN | ทั้งโต๊ะเดินรอบบึงสวนลุมพินีเหมือนทุกปี ไฟเต็มสวน | The whole Table's yearly lap of Lumphini lake, lights everywhere |
| BFMH | ทั้งโต๊ะนั่งพับกระทงกันอีกปี แล้วไปลอยที่สวนหลวง ร.9 | The whole Table folds krathong again, then Suan Luang Rama IX |
| BFSN | จิบม็อกเทลริมบึงสวนลุมพินีกับทั้งโต๊ะ แม่ค้าโบกมือทักทาย | Mocktails by Lumphini's lake with the whole Table, the vendors wave hello |
| BFSH | ทั้งโต๊ะกินข้าวต้มแถวท่าเตียน ป้า ๆ จำได้หมดแล้ว | The whole Table's khao tom by Tha Tien. The aunties know you |
| CDMN | กับเพื่อนจากแอปหนึ่งคน ได้เดินเล่นสวนวนธรรมคืนลอยกระทงซะที | With one app friend, finally strolling Suan Wanatham on Loy Krathong night |
| CDMH | เพื่อนจากแอปสองคนหัดพับกระทงอันแรกแบบงก ๆ เงิ่น ๆ แล้วเดินไปริมน้ำ | Two app friends folding their first clumsy krathong, then a river walk |
| CDSN | สามคนนั่งคาเฟ่ย่านพระราม 3 ที่เพิ่งเจอ ดูกระทงลอยผ่าน | Three of you, a Rama III café just found, krathong gliding by |
| CDSH | มีคนบอกต่อ เลยไปกินข้าวหมกฮาลาลสามคนแถวซอยหะรูน | On a tip, halal khao mok for three by Soi Haroon |
| CFMN | ทุกปีไปสวนธนบุรีรมย์กับเพื่อนร่วมโต๊ะหนึ่งคน เดินรอบบึงช้า ๆ | Every year, Thonburirom Park with one Table friend, a slow lakeside lap |
| CFMH | เพื่อนร่วมโต๊ะสองคน เดินไปท่าน้ำคลองแสนแสบแบบนี้ตั้งแต่รู้จักกัน | Two Table friends, the Saen Saep pier walk since you met |
| CFSN | นั่งม้านั่งประจำริมบึงสวนเสรีไทย กับเพื่อนร่วมโต๊ะสองคน | Sitting on your bench by Seri Thai Park's lake, two Table friends |
| CFSH | ก๋วยเตี๋ยวใกล้สะพานพระราม 8 กับเพื่อนร่วมโต๊ะหนึ่งคน ร้านลงมือทำให้แล้ว | Noodles by Rama VIII Bridge, one Table friend, your order already cooking |

#### 🌧️ A whole weekend of rainy-season downpours. How do you and your friends spend it?

ฝนเทลงมาทั้งเสาร์อาทิตย์ คุณกับเพื่อนทำอะไรกันดี?  
`se-rainy-weekend` · context: friends · months: Jun, Jul, Aug, Sep, Oct

| Type | ไทย | English |
|---|---|---|
| BDMN | แก๊งเดินงานเอ็กซ์โปอะไรก็ไม่รู้ที่ศูนย์สิริกิติ์ ตัวแห้งทั้งวัน | The gang walking a random expo at Queen Sirikit Centre, all dry |
| BDMH | ใส่เสื้อกันฝน แก๊งลุยป่าชายเลนบางขุนเทียนที่มีคนโพสต์ไว้ | Ponchos on, the gang braves Bang Khun Thian's mangroves someone posted |
| BDSN | ทั้งแก๊งกินชาบูร้อน ๆ ร้านแถวหลักสี่ที่เพื่อนยืนยันว่าเด็ด | Hotpot with the gang, a Lak Si place a friend swears by |
| BDSH | แก๊งหลบฝนใต้ผ้าใบร้านก๋วยเตี๋ยวไม่มีป้ายในสำเพ็ง ฝนตกกระหน่ำ | The gang ducks under an unmarked Sampeng Lane noodle awning, rain drumming |
| BFMN | คลาสเต้นของแก๊งประจำอีกรอบ ฝนตกกระหน่ำหลังคาสตูดิโอ | Your crew's dance class again, rain hammering the studio roof |
| BFMH | กางร่มเดินทุ่งนาหนองจอก ชาวนาโบกมือเรียกแก๊งเข้าไป | Nong Chok's rice fields under umbrellas; the farmer waves the gang in |
| BFSN | เล่นบอร์ดเกมกับแก๊ง เจ้าของร้านจัดเกมให้ก่อนจะสั่งอะไรด้วยซ้ำ | Board games with the crew, the owner setting up before you order |
| BFSH | หมูกระทะร้านประจำของแก๊งในตลาดเก่า ฝนตกซ่าใส่เตา | Your crew's moo kratha at the old market, rain hissing |
| CDMN | เพื่อนหนึ่งคน ร่มยังหยดน้ำ ได้ไปเดินเทอร์มินอล 21 พระราม 3 ซะที | One friend, umbrellas dripping, finally checking out Terminal 21 Rama 3 |
| CDMH | ได้ไปดูพิพิธภัณฑ์เรือพระราชพิธีเป็นครั้งแรก กับเพื่อนหนึ่งคน | With one friend, a first look at the Royal Barges museum |
| CDSN | สองคนนั่งอ่านหนังสือในร้านหนังสือคาเฟ่ย่านสามเสนที่เพิ่งเจอ | The two of you reading at a Samsen bookshop café just found |
| CDSH | ก๋วยเตี๋ยวนางเลิ้งที่เพิ่งได้ยินมา ไปกันสองคน ฝนตกใส่หลังคาสังกะสี | Nang Loeng noodles you two just heard about, rain on tin |
| CFMN | โยคะกับเพื่อนหนึ่งคน ครูจำชื่อได้ ฝนตกใส่หลังคากระจก | Yoga with one friend, the teacher knows your names, rain on glass |
| CFMH | ยังเดินริมคลองเส้นประจำแถวลาดบัวขาวกับเพื่อนหนึ่งคน บ้านไม้เก่าฝนหยดเปาะแปะ | Still your Lat Bua Khao canal walk, one friend, old houses dripping |
| CFSN | คาเฟ่ในอ่อนนุชเก็บที่นั่งริมหน้าต่างไว้ให้ นั่งกับเพื่อนหนึ่งคน ฝนไหลเป็นทาง | The On Nut café saves your window seat, one friend, rain streaking |
| CFSH | โรตีกับชาร้อนสองที่ ร้านฮาลาลในลาดกระบังรู้ว่าจะสั่งอะไร | Roti and tea for two; the Lat Krabang stall knows your order |

#### 🧣 December brings the first cool air of the year. When do you head out?

ธันวาฯ ลมหนาวแรกของปีมาแล้ว คุณออกไปรับลมตอนไหน?  
`se-cool-season` · context: solo · kind: rhythm · months: Dec, Jan

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | ปั่นจักรยานเป็นกลุ่มตอน 4 ทุ่มไปตลาดนัดป๊อปอัป | A 10 pm group ride to a pop-up night market |
| BDMH 🌅 | ตื่นไปปากคลองตลาดตอน 6 โมงเช้าได้ซะที ดอกไม้เพิ่งมาส่ง | Finally up for Pak Khlong Talat at 6 am, flowers arriving |
| BDSN 🌙 | นั่งฟู้ดพาร์คที่ใคร ๆ ก็พูดถึงตอน 4 ทุ่ม | A 10 pm seat at the food park everyone's talking about |
| BDSH 🌙 | ข้าวต้มเที่ยงคืนร้านไม่มีป้ายแถวรามคำแหง คนแน่น ใส่แจ็กเก็ตด้วย | Midnight khao tom at a busy, unmarked Ramkhamhaeng stall, jacket on |
| BFMN 🌅 | 6 โมงเช้าที่สวนคลองช่องนนทรี วิ่งกับรันคลับที่ไปมาหลายปีแล้ว | 6 am at Chong Nonsi Canal Park, your run club for years |
| BFMH 🌅 | ไทเก๊ก 6 โมงเช้าที่สวนสราญรมย์ คนเพียบ ป้า ๆ ใส่สเวตเตอร์กันหมด | 6 am tai chi crowd at Saranrom Park, aunties in sweaters |
| BFSN 🌙 | โต๊ะประจำในร้านแซกโซโฟนตอน 4 ทุ่ม คนแน่น ฟังแจ๊ส ลมเย็นพัดเข้ามา | Your table in Saxophone's 10 pm crowd, jazz, cool air drifting in |
| BFSH 🌙 | ไม้ปิ้ง 4 ทุ่มแผงเก่าลาดพร้าว 101 คนแน่น ร้านย่างให้ก่อนจะสั่ง | 10 pm skewers, busy old Lat Phrao 101, grilled before you order |
| CDMN 🌅 | เดินตอน 6 โมงเช้าไปคาเฟ่แถวสนามเป้าที่เพิ่งเจอ | A 6 am walk to a Sanam Pao café just found |
| CDMH 🌅 | หมอก 6 โมงเช้าริมคลองลัดมะยม เดินตามที่มีคนแนะนำ | 6 am mist on Lat Mayom canal, a walk someone recommended |
| CDSN 🌙 | รูฟท็อปคาเฟ่ที่เพิ่งได้ยินชื่อ ไปนั่งตอน 5 ทุ่ม ใส่สเวตเตอร์ | An 11 pm rooftop café you just heard about, sweater on |
| CDSH 🌙 | ก๋วยเตี๋ยว 5 ทุ่มแถววงเวียนใหญ่ ร้านที่เจอเพราะเลี้ยวผิด | 11 pm noodles near Wongwian Yai, found by a wrong turn |
| CFMN 🌅 | 6 โมงเช้า วิ่งรอบสวนรถไฟทุกวัน แต่วันนี้ใส่ฮู้ด | 6 am, a Rot Fai Park lap daily, today in a hoodie |
| CFMH 🌅 | เดินเล่นริมน้ำแถววัดอรุณตอน 6 โมงเช้าอีกวัน ฟ้าเริ่มเป็นสีชมพู | Your 6 am riverside stroll by Wat Arun again, sky turning pink |
| CFSN 🌙 | ลาเต้ 3 ทุ่มที่มุมประจำในคาเฟ่ย่านโชคชัย 4 ใส่สเวตเตอร์ | A 9 pm latte at your corner on Chokchai 4, sweater on |
| CFSH 🌅 | ปาท่องโก๋กับน้ำเต้าหู้ตอน 6 โมงเช้า ร้านเจ้าเดิมที่สะพานใหม่ | 6 am patongko and soy milk, the same Saphan Mai stall |

#### 🧧 Chinese New Year with the family. Where do you all go?

ตรุษจีนกับครอบครัว ทั้งบ้านไปไหนกันดี?  
`se-lunar-new-year` · context: family · months: Jan, Feb

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านเดินใต้โคมแดงที่ไอคอนสยามที่ใคร ๆ ก็โพสต์ | The whole family walking under ICONSIAM's red lanterns everyone keeps posting |
| BDMH | ทั้งบ้านเดินตามเชิดสิงโตไปตามถนนทรงวาด แบบไม่ได้คิดไว้ก่อน | The whole family following a lion dance down Song Wat, on impulse |
| BDSN | โต๊ะใหญ่ทั้งบ้าน ร้านจีนมังสวิรัติสไตล์โมเดิร์นที่ลูกพี่ลูกน้องยืนยันว่าเด็ด | Big family table, a modern vegetarian Chinese spot your cousin swears by |
| BDSH | ทั้งบ้านนั่งโต๊ะกลมร้านเก่าในป้อมปราบที่เพื่อนบ้านยืนยันว่าเด็ด | The family at an old Pom Prap shop a neighbour swears by |
| BFMN | ทั้งบ้านตะลุยหาเสื้อแดงในห้างย่านประตูน้ำเหมือนทุกปี | The family's yearly hunt for red outfits through Pratunam's mall |
| BFMH | ทั้งบ้านเดินเยาวราชซื้อส้มอีกปี เสียงกลองสิงโตดังทั่ว | The whole family walking Yaowarat for oranges again, lion drums everywhere |
| BFSN | โต๊ะกลมของครอบครัวในห้างย่านพระราม 9 จองไว้ทุกปี | The family's round table at a Rama 9 mall, booked every year |
| BFSH | เป็ดย่างที่เจริญกรุง ร้านจำออร์เดอร์ของครอบครัวได้ขึ้นใจ | Roast duck on Charoenkrung, the shop knows the family's order by heart |
| CDMN | เดินดูโชว์โคมไฟที่ไอคอนสยามกับพี่น้อง กำลังเป็นกระแสทั้งอาทิตย์ | Walking ICONSIAM's lantern show with your sibling, trending all week |
| CDMH | เดินเงียบ ๆ กับพ่อแม่รอบตึกแถวเก่าแพร่งภูธร ครั้งแรกของทุกคน | A quiet first walk with your parents round Phraeng Phuthon's old shophouses |
| CDSN | ติ่มซำมื้อสายกับพ่อแม่ ที่ร้านเพิ่งเปิดในสามย่าน | Dim sum brunch with your parents somewhere just opened in Samyan |
| CDSH | ติ่มซำช้า ๆ กับคุณตาคุณยาย ได้ฟังเรื่องที่ไม่เคยได้ยินมาก่อน | Slow dim sum with your grandparent, stories you've never heard |
| CFMN | ปั่นจักรยานรอบสวนหนองบอนกับพ่อแม่ตอนเช้าเหมือนเคย | Your morning ride round Nong Bon Park with your parents, as ever |
| CFMH | เดินตลาดเก่ามีนบุรีกับคุณตาคุณยาย คนขายขนมโบกมือทัก | Strolling Min Buri's old market with your grandparent; the sweet seller waves |
| CFSN | นั่งกินเค้กกับพี่น้องที่มุมประจำในคาเฟ่ แลกอั่งเปากัน | Cake with your sibling at your corner café, red envelopes swapped |
| CFSH | มื้อเที่ยงที่บ้านกับคุณตาคุณยาย ขนมจากร้านเจ้าเดิมที่หัวตะเข้ | Lunch at home with grandparents, sweets from the same Hua Takhe stall |

#### 🛍️ It's 11.11 and the sales are everywhere. Where do you and your friends end up?

11.11 ลดกันทั้งเมือง คุณกับเพื่อนไปโผล่ที่ไหน?  
`se-eleven-eleven` · context: friends · months: Nov

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งวิ่งวนชั้นลดราคาในเอ็มสเฟียร์ ไม่มีแผนที่ ไม่มีแผน | The whole gang racing round EmSphere's sale floors, no map, no plan |
| BDMH | แก๊งตะลุยหาของถูกในสำเพ็งตามที่ญาติบอกมา | The gang hunting bargains down old Sampeng Lane on a cousin's say-so |
| BDSN | โต๊ะใหญ่ในฟู้ดฮอลล์แฟชั่นไอส์แลนด์ ร้านที่มีคนแนะนำมา | A big table at Fashion Island's food hall, a stall someone recommended |
| BDSH | แก๊งตระเวนกินร้านริมทางในประตูน้ำที่มีคนโพสต์ไว้ ถุงเต็มมือ | The gang eating through Pratunam street stalls someone posted, bags in hand |
| BFMN | แก๊งประจำวิ่งไล่ทุกชั้นในเทอร์มินอล 21 อโศกเหมือนทุกปี | Your crew's dash through every floor of Terminal 21 Asok, as ever |
| BFMH | แก๊งประจำเดินเลือกของที่ตลาดโบ๊เบ๊อีกรอบ เสื้อผ้าถูกเป็นถุง ๆ | Your gang's browse through Bobae Market's stalls again, cheap clothes |
| BFSN | โต๊ะประจำของแก๊งในคาเฟ่ย่านสีลม นั่งเทียบของที่ทุกคนสั่งออนไลน์ | Your crew's café table in Silom, comparing what everyone ordered online |
| BFSH | เดินจตุจักรกับแก๊งประจำ แล้วไปร้านก๋วยเตี๋ยวเจ้าเดิมเทียบของที่ได้ | Chatuchak with your crew, then the same noodle stall to compare finds |
| CDMN | สองคนเดินสำรวจโปรลดราคาที่ซีคอนสแควร์ทีละชั้น | Two of you exploring Seacon Square's sales floor by floor |
| CDMH | ได้เดินสำรวจตรอกผ้าพาหุรัดกับเพื่อนหนึ่งคนซะที แล้วกินซาโมซ่ามังสวิรัติ | With one friend, finally exploring Phahurat's fabric lanes, vegetarian samosas after |
| CDSN | นั่งไถดีลกับเพื่อนหนึ่งคนในคาเฟ่ย่านบางซื่อที่เพิ่งเจอ | Scrolling deals with one friend at a Bang Sue café just found |
| CDSH | ก๋วยเตี๋ยวกับเพื่อนหนึ่งคน ร้านเก่าไม่มีป้ายในดอนเมือง | Noodles with one friend at an old, unmarked Don Mueang shop |
| CFMN | เดินดูแกดเจ็ตที่ไอทีสแควร์กับเพื่อนหนึ่งคน ทุกวันเสาร์ | A gadget browse at IT Square mall with one friend, every Saturday |
| CFMH | เดินตลาดคลองเตยกับเพื่อนหนึ่งคน ป้า ๆ จำหน้าได้หมดแล้ว | Walking Khlong Toei Market with one friend; the aunties know you |
| CFSN | มุมประจำในคาเฟ่ที่ยูเนี่ยน มอลล์กับเพื่อนหนึ่งคน ถุงช้อปเต็มมือ | Your corner of a Union Mall café, one friend, shopping bags |
| CFSH | ร้านประจำในตลาดวงศกรกับเพื่อนหนึ่งคน เจ้าของเก็บของดีไว้ให้ | Your stall at Wongsakorn Market, one friend, the owner saving the best |

#### 🎄 Year-end holidays, and the family is staying in the city. How does it get planned?

วันหยุดปลายปี ทั้งบ้านอยู่กรุงเทพฯ แผนเกิดขึ้นยังไง?  
`se-year-end-break` · context: family · kind: plan · months: Dec

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | ตัดสินใจกันตอนกินข้าวเช้า ทั้งบ้านไปลุยซาฟารีเวิลด์ | Decided at breakfast: the whole family off to explore Safari World |
| BDMH 🎲 | ตัดสินใจเช้านั้นเลย ทั้งบ้านเดินสำรวจถนนเก่าเกาะรัตนโกสินทร์ | Decided that morning: the whole family exploring Rattanakosin's old streets on foot |
| BDSN 🎲 | โต๊ะใหญ่ของทั้งบ้าน ร้านไหนในห้างแถวบางกะปิว่างก็นั่งร้านนั้น | A big family table at whichever Bang Kapi mall spot has room |
| BDSH 🎲 | ขับรถออกไปกินซีฟู้ดบางขุนเทียนกันทั้งบ้านแบบไม่ได้คิดไว้ก่อน | Driving out on a whim to Bang Khun Thian's seafood stalls, everyone |
| BFMN 🗓️ | ซื้อตั๋วไว้หลายสัปดาห์ เครื่องเล่นที่สวนสยามของครอบครัวเหมือนทุกปี | Tickets bought weeks ahead: the family's yearly rides at Siam Amazing Park |
| BFMH 🗓️ | วางแผนตั้งแต่พฤศจิกาฯ ทั้งบ้านเดินเลียบคลองบางกอกใหญ่เหมือนทุกปี | Planned since November: the family's yearly walk along Khlong Bangkok Yai |
| BFSN 🗓️ | จองล่วงหน้าหนึ่งเดือน มื้อเย็นในห้างย่านบางนา พนักงานจำได้ทั้งบ้าน | Booked a month out: Bang Na mall dinner, staff know you all |
| BFSH 🗓️ | จองล่วงหน้าหนึ่งเดือน ทั้งบ้านไปร้านเจ้าเดิมแถววงเวียนใหญ่ | Booked a month out: the whole family, the same Wongwian Yai restaurant |
| CDMN 🎲 | นึกได้ก็ไปเลย คุณกับพี่น้องไปลองสตูดิโอปีนผา | On a whim, you and your sibling try a climbing studio |
| CDMH 🎲 | ตัดสินใจวันนั้นเลย คุณกับพ่อแม่ไปเดินสำรวจท่าน้ำเก่า ๆ ริมคลองภาษีเจริญ | On the day, exploring Khlong Phasi Charoen's old piers with your parents |
| CDSN 🎲 | ดูหนังกับพี่น้องแบบกะทันหัน เรื่องไหนมีที่นั่งก็ดูเรื่องนั้น แถวหลักสี่ | A last-minute film with your sibling, whatever has seats near Lak Si |
| CDSH 🎲 | ตัดสินใจวันนั้น ออกตามหาร้านก๋วยเตี๋ยวเก่าในบางบอนที่คุณตาคุณยายเคยกิน | On the day, hunting your grandparent's old Bang Bon noodle shop |
| CFMN 🗓️ | นัดกันไว้หลายสัปดาห์ เดินรอบสวนแถวบ้านกับพ่อแม่ตอนเช้า | Planned weeks ago: morning laps with your parents round your neighbourhood park |
| CFMH 🗓️ | วางแผนไว้แล้ว เดินสวนผลไม้ลัดมะยมกับคุณตาคุณยาย ธรรมเนียมของบ้าน | Planned ahead: Lat Mayom orchard walks with your grandparents, a family tradition |
| CFSN 🗓️ | นัดไว้ล่วงหน้าหลายวัน คุณกับพี่น้องเจอกันที่มุมประจำในคาเฟ่ย่านพระโขนง | Planned days ahead: you and your sibling at your corner café |
| CFSH 🗓️ | สั่งไว้ล่วงหน้าหนึ่งอาทิตย์ มื้อเที่ยงจานโปรดของคุณตาคุณยายจากร้านในดอนเมือง | Ordered a week ahead: your grandparents' favourite lunch from Don Mueang |

#### 🥬 Vegetarian Festival week. Where do you eat jay food with a few people from the app?

สัปดาห์เทศกาลกินเจ จะไปกินเจกับเพื่อนใหม่จากแอปที่ไหน?  
`se-jay-festival` · context: meetup · months: Oct

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งโต๊ะตะลอนร้านเจในตลาดนัดป๊อปอัป | The whole Table hopping jay stalls at a pop-up night market |
| BDMH | ไม่มีแผนที่ ทั้งโต๊ะเดินตามธงเหลืองในตรอกเยาวราช | No map, the whole Table walking Yaowarat's yellow-flag lanes |
| BDSN | โต๊ะยาวที่ร้านวีแกนย่านทองหล่อ ที่เพื่อนร่วมโต๊ะคนหนึ่งยืนยันว่าเด็ด | A long Table at a Thonglor vegan spot one member swears by |
| BDSH | มีคนบอกต่อ เลยพาทั้งโต๊ะไปกินก๋วยเตี๋ยวเจที่โชคชัย 4 | On a tip, jay noodles for the whole Table at Chokchai 4 |
| BFMN | ทั้งโต๊ะเดินตามร้านเจในทรู ดิจิทัล พาร์คอีกปี | Your whole Table walking True Digital Park's jay stalls again |
| BFMH | ทั้งโต๊ะเดินกินเจตามตรอกเก่าบางลำพูเหมือนทุกปี | The whole Table's yearly jay walk through Bang Lamphu's old lanes |
| BFSN | ทั้งโต๊ะนั่งมุมเดิมในคาเฟ่วีแกนย่านเอกมัย ธรรมเนียมช่วงเทศกาล | The whole Table's corner at the Ekkamai vegan café, a festival tradition |
| BFSH | มื้อค่ำกินเจของทั้งโต๊ะที่ร้านเก่าเจ้าเดิมฝั่งธนฯ | The whole Table's jay dinner at the same old Thonburi shop |
| CDMN | เดินไปคาเฟ่วีแกนที่เพิ่งเจอกับเพื่อนจากแอปหนึ่งคน | One app friend, a walk to a vegan café just found |
| CDMH | สามคนเดินสำรวจร้านเจในตลาดคลองเตย ชิมมันทุกอย่าง | Three of you exploring Khlong Toei Market's jay stalls, tasting everything |
| CDSN | สองคนลองชามวีแกนที่ Broccoli Revolution ตามที่มีคนโพสต์ | Two of you, Broccoli Revolution's vegan bowls, someone posted |
| CDSH | ไปตามลางสังหรณ์ สามคนลองร้านเจบนถนนทรงวาด | On a hunch, three of you try a Song Wat jay stall |
| CFMN | ปั่นจักรยานกับเพื่อนร่วมโต๊ะหนึ่งคน ไปคาเฟ่แพลนต์เบสร้านโปรด | One Table friend, a ride to your favourite plant-based café |
| CFMH | เดินตลาดบางแคตามร้านเจกับเพื่อนร่วมโต๊ะหนึ่งคนเหมือนทุกปี | Walking Bang Khae market's jay stalls with one Table friend, as ever |
| CFSN | มุมประจำในคาเฟ่วีแกนแถวอุดมสุข กับเพื่อนร่วมโต๊ะสองคน | Your corner at an Udom Suk vegan café, two Table friends |
| CFSH | ก๋วยเตี๋ยวเจในสามเสนกับเพื่อนร่วมโต๊ะหนึ่งคน เจ้าของร้านจำได้ | Jay noodles in Samsen with one Table friend, the owner remembers you |

#### 🪁 Kite season, and the afternoons are windy. Where does the family go?

หน้าว่าว บ่ายลมแรงทุกวัน ครอบครัวไปไหนกัน?  
`se-kite-season` · context: family · months: Feb, Mar

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งบ้านไปเดินสวนลอยฟ้าเจ้าพระยาที่กำลังเป็นกระแส ลมแรงสุด ๆ | The whole family walking the windy Chao Phraya Sky Park, trending |
| BDMH | ทั้งบ้านไปเล่นว่าวที่สนามหลวงเป็นครั้งแรก | The whole family flying kites at Sanam Luang for the first time |
| BDSN | ทั้งบ้านนั่งกินข้าวบนรูฟท็อปรับลมย่านพระราม 3 ที่ลูกพี่ลูกน้องไปเจอมา | The family eating on a breezy Rama III rooftop a cousin found |
| BDSH | ทั้งบ้านไปลองข้าวหมกหนองจอกที่เพื่อนยืนยันว่าเด็ด | The whole family trying Nong Chok khao mok a friend swears by |
| BFMN | ลูกพี่ลูกน้องทุกคนปั่นจักรยานรอบสวนประจำวันอาทิตย์อีกรอบ ว่าวเต็มฟ้า | All the cousins on bikes round your Sunday park again, kites overhead |
| BFMH | ทุกหน้าว่าว ว่าวของครอบครัวขึ้นฟ้าที่สนามหลวง ลูกพี่ลูกน้องมาครบ | Every kite season, the family's kites over Sanam Luang, cousins and all |
| BFSN | ทั้งบ้านปูเสื่อกินขนมที่มุมประจำริมบึงสวนเสรีไทย | The family's picnic snacks in your spot by Seri Thai Park |
| BFSH | ของปิ้งบนเสื่อของครอบครัวที่คลองสามวาเหมือนทุกปี | Grilled snacks on the family's mat in Khlong Sam Wa, as ever |
| CDMN | ได้เดินอุทยาน 100 ปี จุฬาฯ กับพี่น้องซะที ลมแรงทั้งบ่าย | With your sibling, finally walking Chula Centenary Park on a windy afternoon |
| CDMH | คุณตาคุณยายสอนทำว่าวปักเป้า อยากรู้ไปทุกขั้น กาวเลอะเต็มมือ | Your grandparent teaching you pakpao kites, curious fingers, glue everywhere |
| CDSN | คาเฟ่ริมน้ำใกล้สะพานพระราม 8 ที่พ่อแม่เพิ่งไปเห็นมา | A riverside café near Rama VIII Bridge your parents just spotted |
| CDSH | ก๋วยเตี๋ยวริมคลองในทุ่งครุที่คุณตาคุณยายเพิ่งได้ยินมา | Canal-side noodles in Thung Khru your grandparent just heard about |
| CFMN | วิ่งรอบสวนสันติภาพกับพี่น้อง กิจวัตรวันอาทิตย์ | Jogging Santiphap Park with your sibling, the Sunday ritual |
| CFMH | ว่าวตัวเก่าของคุณตาคุณยาย ซ่อมอีกรอบ ขึ้นฟ้าเหนือทุ่งนา | Your grandparent's old kite, mended again, over the rice fields |
| CFSN | กาแฟเย็นกับพ่อแม่ที่คาเฟ่ร่มรื่นร้านเดิมแถวรามคำแหง 118 | Iced coffee with your parents, the same leafy café off Ramkhamhaeng 118 |
| CFSH | ข้าวเหนียวกับพ่อแม่ ม้านั่งประจำริมคลองตลิ่งชัน | Sticky rice with your parents at your bench by Taling Chan canal |

#### 🥭 Mango season is here. Where do you and your friends go for it?

หน้ามะม่วงมาแล้ว คุณกับเพื่อนไปตามกินที่ไหน?  
`se-mango-season` · context: friends · months: Apr, May

| Type | ไทย | English |
|---|---|---|
| BDMN | แก๊งตะลอนร้านมะม่วงแถวลาดพร้าว 101 ที่ใคร ๆ ก็โพสต์ | The gang hopping Lat Phrao 101's mango stalls everyone's posting |
| BDMH | แก๊งปั่นเลาะสวนริมคลองย่านทวีวัฒนาครั้งแรก แวะแผงมะม่วงข้างทาง | First gang ride through Thawi Watthana's farm lanes, stopping at mango stalls |
| BDSN | โต๊ะใหญ่สั่งบิงซูมะม่วงทุกแบบในร้านป๊อปอัปที่มีคนโพสต์ มาแชร์กัน | A big table sharing every mango bingsu at a pop-up someone posted |
| BDSH | แก๊งตามหาร้านข้าวเหนียวมะม่วงเก่าแก่แถวบางมด | The gang hunts down an old Bang Mot mango sticky rice stall |
| BFMN | ตีแบดกับแก๊ง แล้วต่อสมูทตี้มะม่วง คนแพ้จ่ายทุกที | Badminton with your crew, then mango smoothies; the loser always pays |
| BFMH | แก๊งเดินตลาดบางขุนศรีหามะม่วงเหมือนทุกปี | The gang's yearly walk through Bang Khun Si market for mangoes |
| BFSN | แก๊งนั่งคาเฟ่ของหวานร้านประจำ จานมะม่วงมาเสิร์ฟโดยไม่ต้องสั่ง | Your crew at the dessert café, mango plates arriving without asking |
| BFSH | แก๊งไปกินที่ตลาด อ.ต.ก. คนขายมะม่วงโบกมือทัก | Your crew eating at Or Tor Kor market, the mango seller waves |
| CDMN | เดินดูป๊อปอัปมะม่วงสุดสัปดาห์กับเพื่อนหนึ่งคน อยากลองทุกรส | Browsing a weekend mango pop-up with one friend, curious about every flavour |
| CDMH | กินข้าวเหนียวมะม่วง แล้วได้เดินสำรวจสวนย่านบางมดกับเพื่อนซะที | Mango sticky rice, then finally exploring Bang Mot's orchards with one friend |
| CDSN | พุดดิ้งมะม่วงกับเพื่อนหนึ่งคน นั่งคุยยาวที่คาเฟ่ที่เพิ่งเจอ ย่านบางนา | Mango pudding and long talk at a café just found, one friend |
| CDSH | ข้าวเหนียวมะม่วงกับเพื่อนหนึ่งคน ร้านไม่มีป้ายริมคลองสะพานสูง | Mango sticky rice with one friend, an unmarked Saphan Sung canal stall |
| CFMN | ปั่นจักรยานวันอาทิตย์กับเพื่อนหนึ่งคน ปิดท้ายที่ร้านสมูทตี้มะม่วงเจ้าเดิม | Your Sunday ride with one friend, then smoothies at the same stand |
| CFMH | เดินปากคลองตลาดกับเพื่อนหนึ่งคน คนขายเก็บมะม่วงไว้ให้ | Strolling Pak Khlong Talat with one friend; the seller saves you mangoes |
| CFSN | เค้กมะม่วงกับเพื่อนหนึ่งคน โต๊ะประจำในคาเฟ่ที่เอ็มควอเทียร์ | Mango cake with one friend, your table at an EmQuartier café |
| CFSH | ข้าวเหนียวมะม่วงสูตรเก่าร้านกอพานิชกับเพื่อนหนึ่งคน ทุกเมษาฯ | Kor Panich's old-recipe mango sticky rice with one friend, every April |

#### 💐 14 February, and you're spending it with friends. What's the plan?

14 กุมภาฯ ปีนี้ คุณใช้กับเพื่อน ๆ จะไปทำอะไรกันดี?  
`se-friends-february` · context: friends · months: Feb

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งเรียนเต้นซัลซ่าครั้งแรก เหยียบเท้ากันทุกคน | The whole gang's first salsa dance class, everyone stepping on toes |
| BDMH | แก๊งเดินเล่นตรอกเก่าริมน้ำย่านพระอาทิตย์ ไม่มีแผน ไม่มีแผนที่ | The gang wandering Phra Athit's old riverside lanes, no plan, no map |
| BDSN | โต๊ะยาวกับเพื่อน ๆ ร้านเพิ่งเปิดแถวไบเทค | A long table of friends at a BITEC spot just opened |
| BDSH | แก๊งไปกินมื้อค่ำที่ร้านเก่าในราษฎร์บูรณะที่เพื่อนไปเจอมา | The gang's dinner at an old Rat Burana shop a friend found |
| BFMN | รันคลับประจำวิ่งตอนเย็นเลียบคลองลาดพร้าว แล้วไปกินข้าวด้วยกัน | Your crew's evening run along Khlong Lat Phrao, then dinner together |
| BFMH | แก๊งเดินตลาดดอกไม้เทเวศร์เหมือนทุกปี ซื้อดอกไม้ให้เพื่อนคนละดอก | The gang's yearly Thewet flower walk, a flower for each friend |
| BFSN | โต๊ะบนรูฟท็อปประจำของแก๊งอีกปี ม็อกเทลชนแก้วให้มิตรภาพ | Your crew's rooftop table again, mocktails and a toast to friendship |
| BFSH | แก๊งนั่งร้านปิ้งย่างในตลาดนัดกลางคืนหลักสี่ ไม้ปิ้งมาก่อนจะสั่ง | Your crew's Lak Si night market grill, skewers before you order |
| CDMN | นั่งรถไฟฟ้าสายสีชมพูกับเพื่อนหนึ่งคน ลงสำรวจทุกที่ที่รถจอด | A Pink Line ride with one friend, exploring wherever it stops |
| CDMH | ได้เดินริมคลองโอ่งอ่างตอนพลบค่ำกับเพื่อนหนึ่งคนซะที | With one friend, finally walking Khlong Ong Ang at dusk |
| CDSN | ดูโชว์ที่ลิโด้ คอนเน็คท์กับเพื่อนหนึ่งคน แล้วต่อคาเฟ่ที่เพิ่งเจอ | A Lido Connect show with one friend, then a café just found |
| CDSH | มื้อค่ำสองคนที่ร้านตึกแถวริมน้ำแถววังหลัง ร้านไม่มีป้าย | Dinner for two at a riverside shophouse by Wang Lang, no signboard |
| CFMN | วิ่งตอนเย็นรอบสวนรมณีนาถกับเพื่อนหนึ่งคนเหมือนเคย | Your evening jog round Romaneenat Park with one friend, as ever |
| CFMH | เดินแพร่งภูธรตอนพลบค่ำกับเพื่อนหนึ่งคน เจ้าของร้านโบกมือทัก | Strolling Phraeng Phuthon at dusk with one friend, shopkeepers wave hello |
| CFSN | มุมประจำในคาเฟ่ย่านบางโพกับเพื่อนสนิท แลกการ์ดกัน | Your corner at a Bang Pho café, closest friend, cards swapped |
| CFSH | ทำแกงจานโปรดกินที่บ้านกับเพื่อนสนิทหนึ่งคน | Cooking your favourite curry at home with one close friend |

#### ✨ December, and lights are up all over the city. Where do you and your friends go to see them?

ธันวาคม ไฟประดับทั่วเมือง คุณกับเพื่อนไปดูไฟกันที่ไหน?  
`se-december-lights` · context: friends · months: Dec

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งแก๊งเดินชมไฟประดับที่วัน แบงค็อก ที่ใคร ๆ ก็โพสต์ | The whole gang walking One Bangkok's light displays everyone keeps posting |
| BDMH | แก๊งเดินริมน้ำหน้าวัดอรุณยามค่ำที่เพื่อนยืนยันว่าสวย ไฟสว่างทั้งวัด | The gang walking the lit Wat Arun riverside a friend swears by |
| BDSN | โต๊ะยาวที่ร้านในเอ็มควอเทียร์ที่เพิ่งเปิดเมื่ออาทิตย์ก่อน | A long table at an EmQuartier spot that opened last week |
| BDSH | แก๊งลุยตลาดกลางคืนห้วยขวาง เมนูที่ไม่มีใครอ่านออก | The gang at Huai Khwang night market, menus nobody can read |
| BFMN | แก๊งประจำเดินผ่านต้นคริสต์มาสยักษ์หน้าเซ็นทรัลเวิลด์ แล้วเข้าห้าง เหมือนทุกปี | Your crew's yearly walk past CentralWorld's giant tree, then the mall |
| BFMH | ธรรมเนียมเดือนธันวาฯ ของแก๊ง เดินถนนราชดำเนินที่ประดับไฟ | The gang's December tradition: the lit old Ratchadamnoen avenue on foot |
| BFSN | โต๊ะของแก๊งประจำที่เอเชียทีค ใต้ชิงช้าสวรรค์ ทุกธันวาฯ | Your crew's table at Asiatique under the Ferris wheel, every December |
| BFSH | แก๊งประจำนั่งร้านแถวสะพานควาย ป้า ๆ จำได้ทุกคน | Your crew at the Saphan Khwai stalls; the aunties remember everyone |
| CDMN | เดินชมของแต่งปีใหม่ในสวนของอีสต์วิลล์กับเพื่อนหนึ่งคน ตามที่มีคนพูดถึง | With one friend, walking EastVille's year-end garden decorations someone mentioned |
| CDMH | สองคนได้เดินดูตึกเก่าถนนทรงวาดยามค่ำซะที | Two of you finally walking Song Wat's old shophouses at night |
| CDSN | ไปดูงานศิลปะแสงสีที่หอศิลป์กรุงเทพฯ ที่เพิ่งได้ยินมา กับเพื่อนหนึ่งคน | One friend, a light-art show at BACC you just heard about |
| CDSH | มื้อค่ำช้า ๆ กับเพื่อนหนึ่งคน ร้านตึกแถวในบางรักที่ไม่มีป้าย | Slow dinner with one friend behind an unmarked Bang Rak shophouse door |
| CFMN | วิ่งเส้นประจำรอบสวนสมเด็จพระนางเจ้าสิริกิติ์ฯ กับเพื่อนหนึ่งคน วันนี้มีไฟประดับ | Your route round Queen Sirikit Park with one friend, running under lights |
| CFMH | เดินเล่นตอนค่ำริมน้ำย่านคลองสานกับเพื่อนหนึ่งคน เหมือนเคย | Your evening stroll with one friend along Khlong San's riverside, as ever |
| CFSN | ที่นั่งริมหน้าต่างเดิมกับเพื่อนหนึ่งคนอีกปี ไฟราชประสงค์อยู่ข้างนอก | Your window seat with one friend again, the Ratchaprasong mall lights outside |
| CFSH | ข้าวต้มกับเพื่อนหนึ่งคนแถววงเวียนใหญ่ เก้าอี้ตัวประจำข้างพัดลม | Wongwian Yai khao tom with one friend, your stool by the fan |

#### 🎉 The office year-end party is yours to plan. What do you book?

งานเลี้ยงปีใหม่ของออฟฟิศ คุณเป็นคนจัด จะจองอะไรดี?  
`se-office-year-end` · context: coworkers · months: Dec

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทั้งออฟฟิศไปเต้นกับดีเจร้านในบางนาที่กำลังเป็นกระแส | The whole office dancing at a Bang Na DJ spot that's trending |
| BDMH | ทัวร์ปั่นจักรยานทั้งทีมตามตรอกริมคลองฝั่งธนฯ มีไกด์พาด้วย | A team bike tour through Thonburi's canal lanes, guide and all |
| BDSN | ทั้งทีมนั่งโต๊ะยาว ร้านย่านสยามสแควร์ที่เพื่อนร่วมงานยืนยันว่าดี | Whole team at one long Siam Square table a colleague swears by |
| BDSH | ทั้งทีมนั่งโต๊ะยาวที่พาหุรัด ให้เชฟจัดเมนูเซอร์ไพรส์ | The whole team at a Phahurat long table, the chef's surprise feast |
| BFMN | โบว์ลิ่งประจำปีของออฟฟิศที่ซีคอนสแควร์ แต่ละทีมใส่เสื้อเหมือนกัน | The whole office's yearly bowling at Seacon Square, matching shirts |
| BFMH | ทีมเดินกินริมถนนสุขสวัสดิ์เหมือนทุกปี คนขายโบกมือทัก | The team's yearly Suk Sawat street food walk, the vendors wave hello |
| BFSN | ห้องคาราโอเกะที่ออฟฟิศจองทุกปี มีรางวัลคู่ร้องเพลงยอดเยี่ยม | The whole office's karaoke rooms, booked every year, prize for best duet |
| BFSH | ทั้งทีมไปร้านเก่าเจ้าเดิมในหนองแขมอีกปี มีจับฉลากด้วย | The whole team at the old Nong Khaem restaurant again, lucky draw |
| CDMN | ทีมเล็ก ๆ ได้เดินดูงานศิลปะที่บ้านศิลปินซะที | A small team finally walking through Baan Silapin's art |
| CDMH | ทีมเล็ก ๆ ได้ชมบ้านเก่าในพิพิธภัณฑ์ชาวบางกอกเป็นครั้งแรก | A small team's first look round the Bangkokian Museum's old houses |
| CDSN | มื้อค่ำทีมเล็ก ๆ ที่แกลเลอรีคาเฟ่ย่านคลองสานที่เพิ่งเจอ | A small team dinner at a Khlong San gallery café just found |
| CDSH | ทีมเล็ก ๆ ไปร้านริมน้ำฝั่งคลองสานที่มีคนแนะนำมา | A small team dinner at a Khlong San riverside place someone recommended |
| CFMN | ทีมเล็ก ๆ ตีแบดที่คอร์ตเดิมย่านบางกะปิ ทุกวันศุกร์ | The small team's badminton at the same Bang Kapi courts, every Friday |
| CFMH | ทีมเล็ก ๆ เดินถนนช่างไม้บางโพหาของขวัญเหมือนทุกปี | The small team's yearly walk down Bang Pho's woodwork street for gifts |
| CFSN | ทีมเล็ก ๆ แลกของขวัญกันที่คาเฟ่เดิมในทรู ดิจิทัล พาร์ค | The small team's gift swap at the same True Digital Park café |
| CFSH | ร้านเก่าที่จำออร์เดอร์ของทีมเล็ก ๆ ได้ขึ้นใจ | The old shop that knows your small team's order by heart |

#### 💼 First week back after New Year. Where does the team's welcome-back lunch go?

สัปดาห์แรกหลังหยุดปีใหม่ มื้อเที่ยงต้อนรับกลับมาทำงานของทีมไปที่ไหนดี?  
`se-back-to-work` · context: coworkers · months: Jan

| Type | ไทย | English |
|---|---|---|
| BDMN | ทั้งทีมเดินสำรวจฟู้ดฮอลล์ในห้างที่เพิ่งเปิด | The whole team exploring a mall food hall that just opened |
| BDMH | ตามลางสังหรณ์ ทั้งทีมเดินไปกินข้าวที่บ้านครัว | On a hunch, the whole team walks to Ban Khrua for lunch |
| BDSN | ทั้งทีมกินมื้อเที่ยงที่คาเฟ่ที่มีคนโพสต์ เล่าเรื่องวันหยุดกัน | The whole team's lunch at a café someone posted, holiday stories |
| BDSH | ทีมเบียดกันเข้าร้านแกงเก่าไม่มีป้ายแถวอนุสาวรีย์ชัยฯ | The team squeezes into an old Victory Monument curry shop, no signboard |
| BFMN | ทั้งทีมเดินกลับไปฟู้ดคอร์ตในห้างที่เดิม สั่งเมนูเดิมทุกคน | The whole team walks back to the mall food court, orders unchanged |
| BFMH | ทั้งทีมเดินไปกินข้าวในตลาดเก่าย่านบางกอกน้อยเหมือนเคย | The whole team's lunch walk through Bangkok Noi's old market, as ever |
| BFSN | โต๊ะยาวของทีมที่คาเฟ่เดิมในหลักสี่ มีเค้กต้อนรับกลับ | The team's long table at the same Lak Si café, welcome-back cake |
| BFSH | ทั้งทีมไปร้านก๋วยเตี๋ยวเก่าในสาทร เจ้าของร้านกันโต๊ะไว้ให้ | Everyone at the old Sathon noodle shop; the owner saves your table |
| CDMN | เดินไปคาเฟ่ที่ทั้งสองคนยังไม่เคยลอง กับเพื่อนร่วมงานหนึ่งคน | A walk with one coworker to a café neither has tried |
| CDMH | เดินตอนพักเที่ยงรอบวัดยานนาวากับเพื่อนร่วมงานหนึ่งคน เป็นครั้งแรก | With one coworker, your first lunchtime walk round Wat Yannawa |
| CDSN | มื้อเที่ยงกับเพื่อนร่วมงานสองคนที่คาเฟ่ถนนรางน้ำที่เพิ่งเจอ | Lunch with two coworkers at a Rang Nam café you just found |
| CDSH | ก๋วยเตี๋ยวกับเพื่อนร่วมงานหนึ่งคน ร้านเก่าในคลองสานที่เลี้ยวหัวมุมไปเจอ | Noodles with one coworker, an old Khlong San shop round a corner |
| CFMN | เดินริมแม่น้ำตอนพักเที่ยงกับเพื่อนร่วมงานหนึ่งคนทุกวัน แล้วกินสลัด | Your daily riverside lunch walk with one coworker, salad after |
| CFMH | ยังเดินขึ้นบันไดภูเขาทองตอนพักเที่ยงกับเพื่อนร่วมงานหนึ่งคน | Still climbing the Golden Mount steps at lunch with one coworker |
| CFSN | คาเฟ่มุมประจำกับเพื่อนร่วมงานหนึ่งคน นั่งคุยเรื่องวันหยุด | Your corner café with one coworker, catching up on the holidays |
| CFSH | ข้าวมันไก่กับเพื่อนร่วมงานหนึ่งคน ร้านจัดจานให้ก่อนจะสั่ง | Chicken rice with one coworker, plated before you order |

### Personality (35)

#### 🗣️ After a great Bangkok day, what are you telling everyone about?

หลังจากวันดี ๆ ในกรุงเทพฯ คุณเล่าเรื่องอะไรให้ทุกคนฟัง?  
`story` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกแก๊งไปแข่งสไลเดอร์ที่สวนสยาม เพิ่งเคยมากันครั้งแรกทุกคน | Racing the gang down the Siam Amazing Park slides, everyone's first time |
| BDMH | ปั่นกับแก๊งผ่านสวนริมคลองแสนแสบที่หนองจอก ไม่มีใครรู้ว่ากรุงเทพฯ มีมุมนี้ | The gang cycling Nong Chok's Saen Saep farms, a Bangkok nobody knew |
| BDSN | งานเปิดแกลเลอรีย่านเจริญกรุง ได้คุยกับคนไปครึ่งห้อง | A Charoenkrung gallery opening where you talked to half the room |
| BDSH | ยกแก๊งไปกินซีฟู้ดริมทะเลบางขุนเทียน ชายฝั่งเดียวของกรุงเทพฯ ครั้งแรกของทุกคน | Seafood with the crew on Bangkok's only coastline, a first for everyone |
| BFMN | โบว์ลิ่งที่ซีคอนสแควร์กับแก๊งเก่า ทำแต้มได้สูงสุดเท่าที่เคยมี | Bowling night at Seacon Square with the old crew, a record score |
| BFMH | เดินริมน้ำวัดอรุณคืนลอยกระทง ธรรมเนียมประจำปีของแก๊ง | Walking Wat Arun's riverside on Loy Krathong night, the gang's yearly ritual |
| BFSN | มื้อเย็นยาว ๆ ของแก๊งที่เอ็มควอเทียร์เหมือนเคย คราวนี้มีคนแปลกหน้ามาร่วมโต๊ะอีกสองคน | The crew's long dinner at EmQuartier, as always, plus two strangers |
| BFSH | มื้อเที่ยงริมคลองบางกอกน้อยกับแก๊ง นั่งยาว 4 ชั่วโมงอีกแล้ว | A canal-side lunch in Bangkok Noi with the crew, four hours, again |
| CDMN | เดินสำรวจประติมากรรมแปลก ๆ ในช่างชุ่ยกับเพื่อนสักคน | Chang Chui's odd sculptures explored on foot with one friend |
| CDMH | เดินช้า ๆ ในตลาดหัวตะเข้กับเพื่อนสักคนเป็นครั้งแรก ห้องแถวไม้ยกเสาริมคลอง | First slow walk through Hua Takhe with one friend, shophouses on stilts |
| CDSN | บังเอิญเจอคาเฟ่ริมน้ำพระราม 3 กับเพื่อนสักคน นั่งกันไปหลายชั่วโมง | Stumbled into a Rama III riverside café with one friend, stayed hours |
| CDSH | นั่งคนเดียวในร้านกาแฟเก่าที่มีนบุรี ไปครั้งแรก ฟังเจ้าของร้านเล่าเรื่องเก่า ๆ | Alone in an old Min Buri coffee shop, first visit, hearing stories |
| CFMN | วิ่งรอบสวนจตุจักรตอนเย็นกับเพื่อนสักคนเหมือนเคย | Evening laps of Chatuchak Park with one friend, as ever |
| CFMH | เดินขึ้นบันไดภูเขาทองกับคุณตาคุณยาย นับขั้นไปด้วยกันเหมือนทุกครั้ง | The Golden Mount steps with your grandparent, counting them like always |
| CFSN | นั่งคุยยาวหลายชั่วโมงกับเพื่อนเก่าที่มุมประจำในสามย่านมิตรทาวน์ | Hours chatting with an old friend, your corner of Samyan Mitrtown |
| CFSH | ข้าวขาหมูตลาดวงศกรกับพี่น้อง ลุงเจ้าของร้านจำได้ | Wongsakorn Market khao kha mu with your sibling. The uncle remembers |

#### 👋 You want to join a Regular Table to meet people. Which one?

อยากเข้าโต๊ะประจำสักโต๊ะ ไว้รู้จักคนใหม่ ๆ เลือกโต๊ะไหน?  
`new-group` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | รันคลับกลุ่มใหญ่ที่วิ่งสำรวจซอยในบางรักไม่ซ้ำกันทุกสัปดาห์ | A big run club exploring a different Bang Rak soi each week |
| BDMH | กลุ่มเดินสำรวจชุมชนริมคลองไม่ซ้ำกันทุกเดือน เริ่มที่ภาษีเจริญ | A walking group exploring a different canal community monthly, Phasi Charoen first |
| BDSN | ซัปเปอร์คลับที่จองร้านในอารีย์ไม่ซ้ำร้านทุกเดือน | A supper club that books a different Ari restaurant each month |
| BDSH | ชมรมสายกินที่ตระเวนชิมครัวเก่าฝั่งธนฯ ไม่ซ้ำกันทุกเดือน เริ่มที่กุฎีจีน | A food club tasting different old Thonburi kitchens, Kudi Chin first |
| BFMN | ก๊วนปีนผาคืนวันพุธที่สโตนโกท เดอะ ปาร์ค คนจัดเส้นทางจำชื่อคุณได้ | Wednesday climbing crew at Stonegoat in The PARQ, setters know your name |
| BFMH | คลาสมวยไทยทุกสัปดาห์แถวเวทีราชดำเนิน ครูตะโกนเรียกชื่อคุณ | A weekly Muay Thai class by Rajadamnern, the trainer shouting your name |
| BFSN | ชมรมดูหนังคืนวันศุกร์ในห้องเล็ก ๆ ย่านราชเทวี หน้าเดิม ๆ ที่นั่งเดิมของคุณ | Friday film club in a Ratchathewi loft, the same faces, your seat |
| BFSH | แก๊งก๋วยเตี๋ยววันอาทิตย์แถวเสนานิคม เจ้าของร้านเก็บโต๊ะไว้ให้ | Sunday noodle gang in Sena Nikhom, the owner saves you a table |
| CDMN | กลุ่มเล่นจานร่อนเล็ก ๆ ในสวนจตุจักร มีคนแปลกหน้ามาร่วมทุกสัปดาห์ | A small frisbee game in Chatuchak Park, strangers joining each week |
| CDMH | กลุ่มสเก็ตช์ 3 คน วาดวัดริมคลองไม่ซ้ำทุกสัปดาห์ เริ่มที่วัดบางบอน | Three sketchers, a different canal temple each week, from Wat Bang Bon |
| CDSN | บุ๊กคลับเล็ก ๆ ย้ายมุมในช่างชุ่ยไม่ซ้ำกันทุกเดือน | A small book club, a different Chang Chui corner each month |
| CDSH | กลุ่มเล็กที่ไปฟังเรื่องเล่าตลาดเก่าไม่ซ้ำที่ เริ่มที่ตลาดใหม่ดอนเมือง | A small group hearing a different old market's stories, Don Mueang first |
| CFMN | กลุ่มปั่นเล็ก ๆ เช้าวันอาทิตย์ ออกจากศูนย์ประชุมสิริกิติ์ สี่คนเดิมทุกครั้ง | Small Sunday ride from Queen Sirikit Centre, the same four riders |
| CFMH | กลุ่มเดินเล็ก ๆ ตอน 6 โมงเช้ารอบตึกเก่าในจุฬาฯ ยามโบกมือทักทุกที | A small 6am walking group round Chula's old campus, the guard waves |
| CFSN | กลุ่มเขียนหนังสือเล็ก ๆ ในโคเวิร์กกิ้งสเปซ ที่นั่งประจำติดปลั๊ก | Small writing group in a co-working loft, your seat by the socket |
| CFSH | นั่งกินขนมไทยคุยกับเพื่อนบ้านไม่กี่คนที่ตลาดวงศกร ทุกสัปดาห์ | Weekly Thai sweets and chat with a few neighbours, Wongsakorn Market |

#### 🙋 You're going to an event where you only know one person. What do you hope it is?

ไปงานที่รู้จักคนอยู่แค่คนเดียว อยากให้เป็นงานแบบไหน?  
`know-one` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | ปาร์ตี้เต้นคืนเปิดตัวที่ลิโด้ คอนเน็คท์ ให้ท่าเต้นช่วยแนะนำตัว | A dance night opening at Lido Connect, the dancing doing the introductions |
| BDMH | ทัวร์เดินซอยนางเลิ้ง คุยกับใครก็ได้ที่เดินข้าง ๆ | A walking tour of Nang Loeng's lanes, chatting to whoever's beside you |
| BDSN | รอบปฐมทัศน์ที่เฮาส์ สามย่าน คนแปลกหน้าคุยเรื่องหนังกันหลังจบ | A House Samyan premiere, strangers chatting about the film after |
| BDSH | คืนชิมอาหารอีสานแถวศรีนครินทร์ ส่งจานกันไปมากับคนแปลกหน้า | An Isan tasting night off Srinakarin, plates passed between strangers |
| BFMN | เตะบอลขาจรทุกสัปดาห์ที่สนามชุมชนแฟลตห้วยขวาง คละทีมกัน | Weekly pick-up football at the Huai Khwang flats pitch, mixed teams |
| BFMH | สาดน้ำสงกรานต์ที่ถนนข้าวสารทุกเมษาฯ กับคนแปลกหน้าเป็นพัน | Songkran water fights on Khao San every April, thousands of strangers |
| BFSN | คืนดนตรีสดย่านสาทร ที่นักดนตรีรู้จักคุณอยู่แล้ว | A Sathon live-music night where the band already knows you |
| BFSH | โต๊ะยาวริมคลองอ่อนนุช ลุงย่างของให้โดยไม่ต้องสั่ง | Long table by the On Nut canal, the uncle grilling without asking |
| CDMN | เวิร์กช็อปเล็ก ๆ ในงานคราฟต์ที่ไบเทค ที่ใคร ๆ ก็พูดถึง | A small hands-on workshop at the BITEC craft fair everyone's talking about |
| CDMH | กลุ่มเล็ก ๆ เดินชมสวนกล้วยไม้ริมทางย่านทวีวัฒนา ครั้งแรก | A small group walk past Thawi Watthana's orchid farms, a first |
| CDSN | ทอล์กเล็ก ๆ ที่ TCDC หัวข้อดีไซน์ที่คุณไม่รู้อะไรเลย | A small TCDC design talk on something you know nothing about |
| CDSH | ไปดูเรือพระราชพิธีครั้งแรก แล้วจับคู่คุยกัน | A first look at the Royal Barges, then chatting in pairs |
| CFMN | ว่ายน้ำวันอาทิตย์ที่สระศูนย์กีฬาวชิรเบญจทัศเหมือนเคย คราวนี้ชวนเพื่อนคนนั้นมาด้วย | Sunday swims at the Wachirabenjatas pool as ever, now with your friend |
| CFMH | เดินริมคลองโอ่งอ่างทุกสัปดาห์ ชวนเพื่อนคนนั้นมาด้วย | Your weekly canal walk along Khlong Ong Ang, bringing your friend along |
| CFSN | คืนบอร์ดเกมเล็ก ๆ ที่คาเฟ่ย่านบางกะปิ ที่รู้จักคุณดี | A small board-game night at the Bang Kapi café that knows you |
| CFSH | ข้าวต้มมื้อดึกเล็ก ๆ แถววัดหลักสี่ เก้าอี้ตัวประจำรออยู่ | Small khao tom supper by Wat Lak Si, your stool waiting |

#### 🤗 A friend had a rough week. You take them out to…

เพื่อนเพิ่งผ่านสัปดาห์หนัก ๆ มา คุณพาไป…  
`cheer-up` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกแก๊งไปร็อกโดเมนครั้งแรก เชียร์กันทุกเส้นที่ปีน | The gang's first night at Rock Domain, cheering every climb |
| BDMH | ยกแก๊งไปเดินเล่นในวัดลานบุญตอนโพล้เพล้ ครั้งแรกของทุกคน | The gang's first dusk wander round Wat Lan Boon's old grounds |
| BDSN | ไปกันเป็นกลุ่มใหญ่ที่ห้างเดอะ สตรีท รัชดา แชร์ทุกจานที่กำลังไวรัล | A big group at The Street Ratchada mall, sharing every viral plate |
| BDSH | ยกแก๊งไปจัดเต็มที่ตลาดกลางคืนวงเวียนใหญ่ ร้านที่ยังไม่มีใครเคยลอง | A gang feast at the Wongwian Yai night market, stalls nobody's tried |
| BFMN | พาไปโบว์ลิ่งประจำสัปดาห์กับก๊วนที่บลูโอ รัชดา ทั้งก๊วนช่วยเชียร์ | The crew's weekly bowling at Blu-O on Ratchada, everyone cheering them on |
| BFMH | เดินเล่นซอยนานา ไชน่าทาวน์ ตอนโพล้เพล้กับแก๊งเก่า กินไปตลอดทาง | The old gang's dusk walk down Chinatown's Soi Nana, snacking throughout |
| BFSN | ทั้งแก๊งนั่งโต๊ะประจำในคาเฟ่ย่านรางน้ำ สั่งเค้กรอไว้แล้ว | The crew round your table at a Rangnam café, cake pre-ordered |
| BFSH | ยกแก๊งไปร้านข้าวมันไก่ประตูน้ำ ไม่ต้องสั่ง จานก็มาวางครบ | The whole gang at Pratunam's chicken rice shop, plates arriving without asking |
| CDMN | แค่สองคน ได้ขึ้นไปเดินบนพื้นกระจกตึกมหานครตอนพลบค่ำสักที | Just you two walking the MahaNakhon glass floor at dusk, finally |
| CDMH | แค่สองคน เดินเล่นในวัดราชโอรสารามเป็นครั้งแรก | Just the two of you, wandering Wat Ratchaorasaram for the first time |
| CDSN | ห้องสมุดสถาบันเกอเธ่ ซอยสาทร 1 ที่ตั้งใจจะไปกันมานาน ไปนั่งเงียบ ๆ สักชั่วโมงก่อนปิด | The Goethe-Institut library you've both meant to try, an hour before closing |
| CDSH | แค่คุณสองคนในร้านกาแฟโบราณไม่มีป้ายบนถนนทรงวาด | Just you two at a Song Wat kopi shop with no signboard |
| CFMN | แค่สองคน ปีนโบลเดอร์ที่สโตนโกต ในเดอะ ปาร์ค ทุกสัปดาห์ | Just you two climbing at Stonegoat, The PARQ's modern gym, every week |
| CFMH | เดินริมคลองทับช้างตอนโพล้เพล้ ทางที่คุณสองคนยังเดินด้วยกันเสมอ | Dusk by Khlong Thap Chang, the canal path you two still walk |
| CFSN | ขนมที่เพื่อนชอบ ร้านอินดี้แถวสามเสนในที่รู้จักคุณสองคนดีอยู่แล้ว | Their favourite dessert at an indie Samsen Nai shop that knows you |
| CFSH | ของกินฮีลใจข้างตลาดบางแค ร้านที่คุณสองคนกินมาตั้งแต่เด็ก | Bang Khae market comfort food, the shop you two grew up on |

#### 🕰️ What time of day is Bangkok most yours?

กรุงเทพฯ เป็นของคุณที่สุดตอนไหนของวัน?  
`best-hours` · context: solo · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | 4 ทุ่ม วิ่งไปกับรันคลับป๊อปอัปที่ลัดเลาะไปตามถนนสุรวงศ์ รอบแรกของคุณ | 10pm, a pop-up run club weaving down Surawong. Your first lap |
| BDMH 🌅 | 6 โมงเช้า เดินฝ่าซอยดอกไม้ที่ปากคลองตลาด คนแน่นมาก ได้มาสักที | Walking Pak Khlong Talat's packed flower lanes at 6am. Finally |
| BDSN 🌙 | ของกินตอนเที่ยงคืน โต๊ะแน่นในห้างเดอะสตรีท รัชดา ได้มาสักที | Midnight snacks at a packed table in The Street Ratchada mall. Finally |
| BDSH 🌅 | มื้อเช้า 7 โมงในร้านขนมฝรั่งกุฎีจีน คนแน่นร้าน ได้มาสักที | 7am breakfast in a packed Kudi Chin bakery, khanom farang. Finally |
| BFMN 🌅 | 6 โมงเช้า ปั่นรอบสวนบึงหนองบอน ทั้งแก๊งรู้จักคุณดี | 6am bike laps of Nong Bon park, the whole crew knows you |
| BFMH 🌙 | งานวัดประจำปีที่บางเขน รำวงกับคนทั้งงานจนเลย 4 ทุ่ม | The yearly Bang Khen temple fair, ramwong with the crowd past 10pm |
| BFSN 🌙 | คืนวันศุกร์ ม็อกเทลบนรูฟท็อปใบหยกจนดึก บูธประจำ แก๊งมากันครบ | Friday mocktails on the Baiyoke rooftop till late, your booth, the gang |
| BFSH 🌅 | 7 โมงเช้า ตลาดพรานนกคนแน่น ป้ารู้แล้วว่าคุณจะเอาขนมอะไร | Packed Phran Nok market at 7am. The auntie already knows your sweets |
| CDMN 🌙 | 4 ทุ่ม เดินคนเดียวในซอยแถวสาธุประดิษฐ์ ตามหาร้านป๊อปอัปที่เพิ่งเห็นผ่านตา | 10pm, walking Sathu Pradit's sois alone, chasing a pop-up you spotted |
| CDMH 🌅 | 6 โมงเช้า เดินคนเดียวในซอยเก่าแถวสะพานกรุงเทพ ได้มาสักที | 6am, walking alone by Krung Thep Bridge's old lanes. Finally |
| CDSN 🌅 | 7 โมงเช้าในร้านเบเกอรี่อินดี้แถวสนามเป้าที่เพิ่งเปิดเดือนก่อน กางสมุดสเก็ตช์ | 7am in an indie Sanam Pao bakery, opened last month, sketchbook out |
| CDSH 🌙 | ก๋วยเตี๋ยวตอน 5 ทุ่ม นั่งคนเดียวในตึกแถวเยาวราชที่ไม่มีป้ายร้าน | 11pm noodles alone in a Yaowarat shophouse with no signboard |
| CFMN 🌙 | 3 ทุ่ม ปั่นวนในซอยเงียบ ๆ แถวคลองเตย เส้นทางประจำ เพลย์ลิสต์ของคุณ | 9pm bike loop through quiet Khlong Toei sois, your route, your playlist |
| CFMH 🌅 | พระอาทิตย์เพิ่งขึ้น เดินคนเดียววนรอบตลาดศรีย่านเก่า ลุงร้านโกปี๊โบกมือทัก | Sunrise, alone, a loop of Sriyan's old market. The kopi uncle waves |
| CFSN 🌙 | หนังรอบสุดท้ายที่พารากอน ซีนีเพล็กซ์ นั่งที่ประจำ ออกมาก็เกือบเที่ยงคืน | The last film at Paragon Cineplex, your seat, out near midnight |
| CFSH 🌅 | ข้าวแกง 7 โมงเช้าแถวภูเขาทอง นั่งเก้าอี้ตัวเดิมมาหลายปี | 7am rice and curry by the Golden Mount, same stool for years |

#### 💞 A date, and the time is yours to pick…

นัดเดตครั้งนี้ คุณเป็นคนเลือกเวลา…  
`date-time` · context: date · kind: rhythm

*As a friend meetup (members without 💘):* Meeting a new friend, and the time is yours to pick… / นัดเพื่อนใหม่ คุณเป็นคนเลือกเวลา…

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | เต้นจนตี 1 ที่คลับย่านเอกมัยที่ทั้งสองคนยังไม่เคยไป | Dancing till 1am at an Ekkamai club neither of you knows |
| BDMH 🌙 | 4 ทุ่ม เดินเล่นซอยเก่าแถวถนนอิสรภาพไปกับผู้คน เจอร้านไหนน่ากินก็แวะ | 10pm, wandering Itsaraphap's old lanes with the crowd, snacking on a whim |
| BDSN 🌅 | บรันช์ 8 โมงเช้าที่คาเฟ่ถนนทรงวาดที่ใคร ๆ ก็พูดถึง คนแน่นแล้ว | 8am brunch at the buzzing Song Wat café everyone's talking about |
| BDSH 🌅 | ก๋วยเตี๋ยวเรือ 7 โมงเช้าที่ร้านริมคลองหัวตะเข้ คนแน่น มาครั้งแรก | 7am boat noodles at a busy Hua Takhe canal stall, a first |
| BFMN 🌅 | ชวนเขามารันคลับ 6 โมงเช้าที่สวนเบญจสิริ ทุกคนในกลุ่มรู้จักคุณดี | Bring them to your 6am run club at Benjasiri. Everyone knows you |
| BFMH 🌅 | ชวนเขาไปปั่นกับแก๊งตอนพระอาทิตย์ขึ้นเลียบคลองบางบอน ทริปประจำทุกสัปดาห์ | Bring them on the crew's weekly sunrise ride by Bang Bon's canals |
| BFSN 🌙 | ร้านประจำที่สีลมซอย 4 จนเลยเที่ยงคืน ดนตรีดี แก๊งมากันครบ | Your spot on Silom Soi 4 past midnight, music, the whole gang |
| BFSH 🌙 | ข้าวต้ม 3 ทุ่มแถวหัวหมาก โต๊ะประจำของคุณ แก๊งเพื่อนขยับที่ให้เขานั่ง | 9pm khao tom in Hua Mak, your table, the gang makes room |
| CDMN 🌅 | 7 โมงเช้า เดินถ่ายรูปฟิล์มกันสองคนในซอยแถวนาคนิวาส ไม่เปิดแผนที่ | 7am film-camera walk for two through Nak Niwat's sois, no map |
| CDMH 🌅 | 6 โมงเช้า เดินสำรวจลานเงียบ ๆ ของวัดราชโอรสารามกันสองคน | 6am, the two of you exploring Wat Ratchaorasaram's quiet grounds |
| CDSN 🌙 | งานเปิดดึก 3 ทุ่มที่แกลเลอรีย่านเจริญกรุง แล้วหามุมเงียบ ๆ นั่งคุย | 9pm late opening at a Charoenkrung gallery, then talking in a corner |
| CDSH 🌙 | ข้าวต้มสองที่ 4 ทุ่ม ร้านริมถนนสุขสวัสดิ์ ได้มาสักที | 10pm khao tom for two at a Suk Sawat stall. About time |
| CFMN 🌙 | 3 ทุ่ม ตีพาเดลกันสองคนแถวบรรทัดทอง คอร์ตประจำของคุณ | 9pm padel match for two off Banthat Thong, your court |
| CFMH 🌙 | เดินเล่นตอนค่ำที่สวนสันติชัยปราการ ม้านั่งประจำข้างป้อมเก่า | An after-dark stroll at Santichaiprakarn, your bench by the old fort |
| CFSN 🌅 | บรันช์ 8 โมงเช้าในซอยราชครู ครัวซองต์สองชิ้นมาถึงโต๊ะก่อนคุณจะสั่ง | 8am brunch on Soi Ratchakru, two croissants plated before you ask |
| CFSH 🌅 | ปาท่องโก๋กับโกปี๊ 7 โมงเช้าแถวตลาดโบ๊เบ๊ ลุงเจ้าของร้านจำคุณได้ | 7am patongko and kopi by Bobae Market, the uncle remembers |

#### 👯 You and your friends are at your best…

คุณกับเพื่อนสนุกที่สุดตอน…  
`friends-time` · context: friends · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | ขี่ไปเป็นกลุ่มตอนดึกที่ตลาดนัดปัฐวิกรณ์ ล่าของวินเทจ | A late group ride to Pattavikorn Market, hunting vintage finds |
| BDMH 🌅 | เดินตอนพระอาทิตย์ขึ้นผ่านทุ่งนาแถวทรายกองดิน ทั้งแก๊งออกสำรวจ | Sunrise walk through Sai Kong Din's rice fields, the whole gang exploring |
| BDSN 🌅 | บรันช์ 10 คนตอน 9 โมงเช้าที่คลาวด์ 11 ที่ใคร ๆ ก็โพสต์ | 9am brunch for ten at Cloud 11, everyone keeps posting it |
| BDSH 🌙 | เที่ยงคืนที่ตลาดคลองเตย แก๊งเพื่อนสุ่มสั่งร้านไหนก็ได้ | Midnight at Khlong Toei Market, the gang ordering from stalls at random |
| BFMN 🌙 | คลาสเต้น 3 ทุ่มประจำสัปดาห์ของแก๊งที่ห้วยขวาง แล้วต่อก๋วยเตี๋ยวดึก | The crew's weekly 9pm dance class in Huai Khwang, then late noodles |
| BFMH 🌅 | 6 โมงเช้าทุกวันอาทิตย์ แก๊งปั่นผ่านสวนเกษตรริมคลองทวีวัฒนา | 6am every Sunday, the crew rides past Thawi Watthana's canal farms |
| BFSN 🌅 | บรันช์ 8 โมงเช้าของแก๊งที่ซอยหลังสวน โต๊ะยาวตัวเดิม | The gang's 8am brunch on Soi Lang Suan, same long table |
| BFSH 🌙 | ปลาเผา 4 ทุ่มริมคลองอ่อนนุช ร้านประจำของแก๊งตั้งแต่สมัยเรียน | 10pm grilled fish on Khlong On Nut, the gang's stall since uni |
| CDMN 🌅 | ปั่นสองคน 6 โมงเช้าเลียบคลองแสนแสบ ไปร้านป๊อปอัปที่ทั้งสองคนไม่รู้จัก | 6am, two bikes along Saen Saep to a pop-up neither knows |
| CDMH 🌙 | 3 ทุ่ม สองคนเดินสำรวจซอยเก่าในตลาดใหม่ดอนเมือง | 9pm, two of you exploring Talat Mai Don Mueang's old lanes |
| CDSN 🌙 | 4 ทุ่มที่ลิโด้ คอนเน็คท์ นั่งสองคน ดูศิลปินที่เพิ่งรู้จัก | 10pm at Lido Connect, two seats, a band you just discovered |
| CDSH 🌅 | ข้าวต้มทะเลสองที่ 8 โมงเช้า ริมทะเลบางขุนเทียน ครั้งแรกของทั้งสองคน | 8am rice soup for two on Bang Khun Thian's coast, a first |
| CFMN 🌅 | โยคะตอนพระอาทิตย์ขึ้นกับเพื่อนสักคน ที่สตูดิโอในสุขุมวิท 24 ทุกวันอาทิตย์ | Sunrise yoga with one friend at a Sukhumvit 24 studio, every Sunday |
| CFMH 🌙 | เดินซอยหลังวังหลังตอน 3 ทุ่มกับเพื่อนเก่า | A 9pm walk through Wang Lang's back lanes with an old friend |
| CFSN 🌙 | เล่นบอร์ดเกมกับเพื่อนสองคนเลย 5 ทุ่ม ที่มุมประจำแถวอุดมสุข | Board games with two friends past 11pm, your corner in Udom Suk |
| CFSH 🌅 | โจ๊ก 7 โมงเช้าที่ถนนศรีวรากับเพื่อนเก่า เหมือนทุกครั้ง | 7am jok on Sriwara Road with an old friend, as ever |

#### 🎉 A day to celebrate. Your favourite part of it is…

วันที่มีเรื่องให้ฉลอง ช่วงที่คุณชอบที่สุดคือ…  
`party-time` · context: party · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌅 | แก๊งพาปั่นวันเกิด 6 โมงเช้ารอบมหาวิทยาลัยเกษตรศาสตร์ แล้วไปร้านป๊อปอัป | The gang's 6am birthday ride through Kasetsart campus, then a pop-up |
| BDMH 🌅 | เดินเล่นวันเกิด 8 โมงเช้าในซอยเก่าแถวบางพรม ครั้งแรกของทุกคน | 8am birthday walk through Bang Phrom's old lanes, a first for all |
| BDSN 🌙 | เที่ยงคืนบนรูฟท็อปย่านสาทรที่กำลังดัง คนแน่น มีดีเจกับม็อกเทล | Midnight with the crowd on a viral Sathon rooftop, DJ and mocktails |
| BDSH 🌅 | โจ๊กวันเกิด 7 โมงเช้า 10 คนที่ร้านแถวประชาอุทิศ ได้มาสักที | 7am birthday jok for ten at a Pracha Uthit stall. Finally |
| BFMN 🌅 | แก๊งปั่นวันเกิด 7 โมงเช้าออกจากเดอะพรอมานาดทุกปี แล้วไปบรันช์ต่อ | The crew's yearly 7am birthday ride from The Promenade, then brunch |
| BFMH 🌙 | รำวงกับคนทั้งย่านจน 5 ทุ่ม ที่งานประจำปีมีนบุรี | Ramwong till 11pm with the whole neighbourhood at Min Buri's yearly fair |
| BFSN 🌙 | คาราโอเกะเที่ยงคืน 12 คนที่ห้วยขวาง พนักงานรู้ว่าคุณร้องเพลงไหน | Midnight karaoke for twelve in Huai Khwang. The staff know your songs |
| BFSH 🌅 | มื้อเช้าวันเกิด 7 โมงที่ตลาดวงศกร ทุกคนนั่งเบียดกันที่ร้านประจำ | 7am birthday breakfast at Wongsakorn Market, everyone squeezed into your stall |
| CDMN 🌙 | 4 ทุ่ม สองคนเดินสำรวจริมน้ำใต้สะพานพระราม 7 ที่เปิดไฟ | 10pm, two of you exploring the riverside under lit-up Rama VII Bridge |
| CDMH 🌅 | เดินสองคนตอนพระอาทิตย์ขึ้นในทุ่งนาหนองจอก เส้นทางที่ทั้งสองคนไม่รู้จัก | Sunrise walk for two through Nong Chok rice fields, lanes neither knows |
| CDSN 🌅 | มื้อเช้าขนมอบ 7 โมงกับเพื่อนสักคน ที่ร้านเบเกอรี่ป๊อปอัปในสวนพลู | 7am pastry breakfast for two at a pop-up bakery in Suan Phlu |
| CDSH 🌙 | ก๋วยเตี๋ยวริมคลองภาษีเจริญ 4 ทุ่มกับเพื่อนสักคน ลองร้านนี้ครั้งแรก | 10pm canal-side noodles in Phasi Charoen with one friend, first try |
| CFMN 🌙 | เดินวันเกิดสองคน 4 ทุ่มริมน้ำไอคอนสยาม เส้นเดิมทุกปี | 10pm birthday walk for two by ICONSIAM's river, same stretch every year |
| CFMH 🌅 | เดินไปตลาดเช้าแถวบางเขนกับพ่อแม่ตอน 6 โมงเช้า ทำทุกวันเกิด | 6am walk to Bang Khen's morning market with your parents, every birthday |
| CFSN 🌙 | กินเค้กหลัง 4 ทุ่มกับเพื่อนสนิทสองคน ที่มุมประจำในช่างชุ่ย | Cake after 10pm with two close friends, your corner at Chang Chui |
| CFSH 🌙 | มื้อดึก 4 ทุ่มกับเพื่อนเก่าริมคลองบางกอกใหญ่ ทุกวันเกิด | 10pm supper with an old friend by Khlong Bangkok Yai, every birthday |

#### 🌆 Your evening plans fall through and suddenly the whole night is free. What happens?

นัดเย็นนี้ล่ม จู่ ๆ ก็ว่างทั้งคืน แล้วคืนนี้จะเป็นยังไง?  
`free-evening` · context: solo · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | เห็นโพสต์ชวนเล่นสเก็ตตอนค่ำที่ลานสเก็ตในร่มแถวคลองเตย กดไปเลย ไถกับคนแปลกหน้า | Answer an open call: night skating with strangers at the indoor park |
| BDMH 🎲 | สุ่มลงท่าเรือคลองแสนแสบแถวบางกะปิ แล้วเดินตามคนไปเรื่อย ๆ | Off at a random Saen Saep pier, walking wherever the crowd goes |
| BDSN 🗓️ | จองเชฟเทเบิลที่เซฟไว้นานแล้วสักที นั่งเคาน์เตอร์เดียวกับคนแปลกหน้า 10 คน ย่านสีลม | Finally book that saved chef's table: ten strangers, one Silom counter |
| BDSH 🎲 | ต่อคิวร้านเก่าที่ยาวที่สุดบนถนนแปลงนาม ไม่เปิดรีวิวสักนิด | Join the longest old-shop queue on Plaeng Nam Road, no reviews |
| BFMN 🗓️ | รีบจองคอร์ตแบดก่อน 6 โมงเย็น แก๊งเดิมตั้งแต่สมัยมหาลัย | Book the badminton court by 6pm, same crew since uni |
| BFMH 🗓️ | แผนเดิมของแก๊งเก่า 5 โมงเย็นเดินชุมชนบ้านบาตร เสียงตีบาตรยังดังอยู่ | The old gang's plan: walk Ban Bat at 5, hammers still ringing |
| BFSN 🎲 | โผล่ไปเดอะ คอมมอนส์ ทองหล่อ แบบไม่บอกใคร แก๊งเหลือที่ไว้ให้เสมอ | Turn up at The Commons unannounced. The crew always saves a seat |
| BFSH 🗓️ | โทรหาป้า ๆ ร้านข้าวมันไก่ตลาดพลู จองโต๊ะ 8 คน 1 ทุ่มตรง | Ring the aunties at Talat Phlu: chicken rice, table for eight, 7pm |
| CDMN 🎲 | เดินซอยหลังสะพานควายคนเดียวกับกล้องฟิล์ม ไม่เปิดแผนที่ | Wander Saphan Khwai's back sois alone with a film camera, no map |
| CDMH 🗓️ | เซฟไว้หลายอาทิตย์ เดินเล่นตอนพลบค่ำริมเจ้าพระยาฝั่งธนบุรี ได้ไปสักที | Saved weeks ago: a dusk walk along the Thon Buri riverfront, finally |
| CDSN 🎲 | เรื่องไหนใกล้ฉายที่สุดที่เซ็นทรัลเวิลด์ ซื้อตั๋วหน้าโรงเลย | Whatever film starts next at CentralWorld, ticket bought on the spot |
| CDSH 🎲 | นึกขึ้นได้ก็ไปวังหลัง ร้านก๋วยเตี๋ยวเก่าร้านไหนมีเก้าอี้ว่างก็นั่งเลย | Wang Lang on a whim: whichever old noodle stall has a stool |
| CFMN 🗓️ | ปฏิทินบอกว่าว่ายน้ำเก็บรอบตอน 1 ทุ่ม เหมือนทุกอาทิตย์ | The calendar says swim laps at 7pm, like every week |
| CFMH 🎲 | นึกขึ้นได้ก็ออกไปเดินเล่นแพร่งภูธร ลุงร้านก๋วยเตี๋ยวโบกมือทัก | On a whim, stroll Phraeng Phuthon. The noodle uncle waves |
| CFSN 🗓️ | หยิบลิสต์หนังสือที่เก็บไว้สำหรับคืนแบบนี้ ไปนั่งที่ประจำแถวถนนสุรวงศ์ | Book list saved for nights like this: your seat on Surawong |
| CFSH 🗓️ | แผนสำรองของคืนว่าง ข้าวต้มถนนศรีวรา เก้าอี้ตัวเดิมรออยู่ | Plan B for free nights: Sriwara Road khao tom, your stool waiting |

#### 🚆 Your new commute starts this week. When does your day really begin?

สัปดาห์นี้เริ่มเส้นทางไปทำงานใหม่ วันของคุณเริ่มจริง ๆ ตอนไหน?  
`ev-commute-hour` · context: solo · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | คลาสเต้น 4 ทุ่มในห้วยขวาง เพื่อนยืนยันว่าต้องลอง | 10 pm dance class in Huai Khwang, a friend swears by it |
| BDMH 🌅 | ตี 5 เดินฝ่าฝูงคนในตลาดดอกไม้ปากคลองตลาด ได้มาสักที | Walk Pak Khlong Talat's 5 am flower crowds, finally |
| BDSN 🌙 | เลิกงานดึก ไปกินมื้อดึกบนรูฟท็อปริมพระราม 3 ที่ใคร ๆ ก็โพสต์ | Late shift, then a rooftop supper on Rama III everyone keeps posting |
| BDSH 🌙 | ก๋วยเตี๋ยว 4 ทุ่มที่ร้านไม่มีป้ายแถวดินแดง คนแน่นร้าน | 10 pm noodles at a packed Din Daeng stall with no signboard |
| BFMN 🌅 | วิ่ง 6 โมงเช้ากับก๊วนเดิมรอบอุทยาน 100 ปี จุฬาฯ | 6 am run with your crew round Chula Centenary Park |
| BFMH 🌙 | 3 ทุ่มเดินริมคลองโอ่งอ่างที่คึกคัก แม่ค้าโบกมือทักตลอดทาง | 9 pm walk along busy Khlong Ong Ang, vendors wave hello |
| BFSN 🌙 | เที่ยงคืนที่จ๊อดแฟร์ ก๊วนนอนดึกเก็บที่นั่งไว้ให้ | Midnight at Jodd Fairs, where the late crowd saves you a seat |
| BFSH 🌅 | โจ๊ก 6 โมงเช้าในตลาดบางแคที่คึกคัก ป้า ๆ จำหน้าได้ | 6 am jok at busy Bang Khae market, the aunties know you |
| CDMN 🌙 | ตื่นสาย แล้วไปเดินเอเชียทีคตอน 5 ทุ่มอย่างที่ตั้งใจไว้นาน | Sleep in, then an 11 pm Asiatique wander you've meant to take |
| CDMH 🌅 | 6 โมงเช้าปั่นเลียบคลองในลาดกระบัง ตามที่นักปั่นคนหนึ่งแนะนำ | 6 am Lat Krabang canal ride, a tip from a cyclist |
| CDSN 🌅 | 7 โมงเช้าที่คาเฟ่ข้างสถานีกลางกรุงเทพอภิวัฒน์ ที่เห็นจากชานชาลา | 7 am at a Krung Thep Aphiwat café spotted from the platform |
| CDSH 🌙 | ข้าวต้ม 5 ทุ่มคนเดียว ร้านเก่าที่ซ่อนตัวอยู่แถวสะพานควาย | 11 pm khao tom alone in a hidden old Saphan Khwai shop |
| CFMN 🌅 | โยคะตี 5 ครึ่งในคลองเตย ครูทักชื่อคุณทุกเช้า | 5:30 am yoga in Khlong Toei, the teacher greets you by name |
| CFMH 🌅 | ตี 5 ครึ่งริมคลองบางกอกใหญ่ เส้นที่เดินมาตั้งแต่สมัยเรียน | 5:30 am by Khlong Bangkok Yai, the walk you've done since school |
| CFSN 🌙 | เที่ยงวันถึง 3 ทุ่มที่คาเฟ่แถวสะพานควาย ที่จำเมนูคุณได้ | Noon to 9 pm at a Saphan Khwai café that knows you |
| CFSH 🌅 | 6 โมงเช้าที่ตลาดพรานนก กาแฟโบราณมาก่อนจะทันสั่ง | Phran Nok market at 6 am: kopi ready before you order |

#### 🔄 A big week starts tomorrow. Your Sunday reset happens when, and where?

พรุ่งนี้เริ่มอาทิตย์ที่หนัก วันอาทิตย์รีเซ็ตตัวเองของคุณเกิดขึ้นตอนไหน ที่ไหน?  
`eh-sunday-reset` · context: solo · kind: rhythm

| Type | ไทย | English |
|---|---|---|
| BDMN 🌙 | คลาสเต้นสามทุ่มกับคนแปลกหน้า ที่สตูดิโอแถวบางกะปิ | A 9pm dance class with strangers at a Bang Kapi studio |
| BDMH 🌅 | ทัวร์เดินกับกลุ่มหกโมงเช้า ในตรอกเก่าแพร่งภูธร | A 6am group tour of Phraeng Phuthon's old lanes |
| BDSN 🌙 | หนังรอบสี่ทุ่มคนแน่นโรงที่เมเจอร์ รัชโยธิน เรื่องที่ไม่รู้อะไรเลย | A packed 10pm film you know nothing about at Major Ratchayothin |
| BDSH 🌙 | เพื่อนบอกต่อมา ก๋วยเตี๋ยวเที่ยงคืนร้านคนแน่นแถวแฟลตดินแดง | Tipped off: a midnight bowl at a busy Din Daeng flats stall |
| BFMN 🌙 | วิ่งสองทุ่มคืนวันอาทิตย์กับแก๊งประจำ ที่อุทยาน 100 ปี จุฬาฯ | The 8pm Sunday run, your crew at Chula Centenary Park |
| BFMH 🌅 | รำไทเก๊กหกโมงเช้ากับกลุ่มใหญ่ในสวนเสรีไทย ป้า ๆ จองที่ไว้ให้ | 6am tai chi, Seri Thai Park crowd, aunties save your spot |
| BFSN 🌙 | โต๊ะประจำมากันครบ มื้อเย็นวันอาทิตย์ที่จ๊อดแฟร์ รัชดา อยู่กันจนดึก | The whole Regular Table, Sunday dinner at Jodd Fairs Ratchada, late |
| BFSH 🌙 | มื้อดึกคืนวันอาทิตย์ท่ามกลางคนเยอะ ๆ ในตลาดเลียบด่วน เมนูประจำกำลังทำอยู่แล้ว | Late Sunday supper in the Liab Duan market crowd, your order cooking |
| CDMN 🌅 | ปั่นจักรยานคนเดียวตอนหกโมงเช้า ไปคาเฟ่แถวสายไหมที่เห็นในเน็ต | A 6am solo ride to a Sai Mai café you spotted online |
| CDMH 🌅 | เดินสำรวจสวนเก่าย่านบางมดตอนรุ่งสาง คนเดียว | A dawn walk exploring the old Bang Mot orchards, alone |
| CDSN 🌙 | สี่ทุ่ม จิบชาที่คาเฟ่แถวพระโขนงที่เพิ่งเจอ | 10pm tea at a Phra Khanong café you just found |
| CDSH 🌅 | เจ็ดโมงเช้า โจ๊กร้านในตลาดพลูที่เพื่อนบอกว่าห้ามพลาด | 7am jok at a Talat Phlu stall a friend swears by |
| CFMN 🌅 | โยคะเจ็ดโมงเช้าวันอาทิตย์แถววงศกร กิจวัตรที่ทำให้วางแผนทั้งอาทิตย์ได้ | Sunday 7am yoga near Wongsakorn, the ritual that plans your week |
| CFMH 🌅 | ทุกวันอาทิตย์ หกโมงเช้า เดินผ่านสวนกล้วยไม้ทวีวัฒนา | Every Sunday, 6am, the walk past the Thawi Watthana orchid farms |
| CFSN 🌙 | ห้าทุ่ม มุมประจำในโซน 24 ชั่วโมงของสามย่านมิตรทาวน์ นั่งวางแผนทั้งอาทิตย์ | 11pm, your corner seat at Samyan Mitrtown's 24-hour zone, planning the week |
| CFSH 🌅 | เจ็ดโมงเช้า ข้าวต้มร้านในซอยเพชรเกษม 69 มาวางก่อนสั่งด้วยซ้ำ | 7am rice soup at a Phetkasem 69 stall, out before you order |

#### 🔄 Your weekends have all blurred together. What makes this Saturday yours again?

เสาร์อาทิตย์ช่วงนี้เหมือนกันไปหมด อะไรจะทำให้เสาร์นี้กลับมาเป็นของคุณ?  
`er-saturday-reset` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | คลาสเต้นที่สตูดิโอย่านเอกมัย ทั้งแก๊งลองครั้งแรก | A dance class at an Ekkamai studio, the whole gang's first try |
| BDMH | ในที่สุดก็ชวนกันไปเป็นกลุ่มใหญ่ เดินผ่านป่าชายเลนบางขุนเทียน | Finally, a big group walk through the Bang Khun Thian mangroves |
| BDSN | บรันช์ทั้งแก๊งที่ร้านในทองหล่อที่ใคร ๆ ก็โพสต์ | Brunch for the gang at a Thonglor spot everyone keeps posting |
| BDSH | พาแก๊งไปกินโจ๊กร้านในตลาดน้อยที่ไม่มีป้ายชื่อ | Jok for the gang at a Talat Noi shop with no signboard |
| BFMN | เตะบอลวันเสาร์กับแก๊งเดิมที่สนามแถวหัวหมาก | Saturday football with your crew on a Hua Mak pitch |
| BFMH | เดินตลาดจตุจักรกับแก๊งทีละซอย กิจวัตรวันเสาร์ของแก๊ง | Walking Chatuchak market with the gang, lane by lane, the Saturday ritual |
| BFSN | กลับไปเดอะ แจม แฟคทอรี่กับแก๊ง โต๊ะริมน้ำยังเป็นของพวกคุณ | Back to The Jam Factory with the gang, riverside table still yours |
| BFSH | ทั้งแก๊งไปร้านก๋วยเตี๋ยวบางลำพูที่รู้จักพวกคุณดี | The whole gang at the Bang Lamphu noodle shop that knows you |
| CDMN | ปั่นจักรยานถนนริมคลองทุ่งครุกับเพื่อนสักคน ไม่เปิดแผนที่ | Cycling Thung Khru's canal roads with one friend, no map |
| CDMH | เดินสวนริมคลองทวีวัฒนากับเพื่อนสักคน ทางไหนน่าเดินก็ไปทางนั้น | Walking Thawi Watthana's canal farms with one friend, whichever path looks good |
| CDSN | ไปกับเพื่อนสักคน คาเฟ่ริมน้ำพระราม 3 ที่เห็นจากบนรถเมล์ | One friend, a Rama III riverside café you spotted from the bus |
| CDSH | ไปดูบ้านเจ้าพระยาบดินทรเดชาครั้งแรกกับเพื่อนสักคน แล้วกินข้าวเที่ยง | First look inside the Bodindecha house museum with one friend, then lunch |
| CFMN | ว่ายน้ำกับเพื่อนสักคน แล้วบรันช์ประจำสัปดาห์ที่ซีคอนสแควร์ | A swim with one friend, then the weekly brunch at Seacon Square |
| CFMH | กลับไปเดินเช้ารอบวัดราชโอรสารามกับเพื่อนสักคน | Back to the morning walk round Wat Ratchaorasaram with one friend |
| CFSN | นั่งวาดรูปกับเพื่อนสักคนที่โต๊ะประจำในคาเฟ่ย่านบางโพ | Drawing with one friend at your table in a Bang Pho café |
| CFSH | ขนมไทยกับเพื่อนสักคนที่ร้านแถวดินแดง กินกันมาตั้งแต่สมัยเรียน | Thai desserts with one friend at the Din Daeng stall since school |

#### 🌙 You want a night out, but a calm one, just you. Where to?

อยากออกไปข้างนอกตอนกลางคืน แต่แบบสงบ ๆ ไปคนเดียว ไปไหนดี?  
`er-calm-night-out` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินบนพื้นกระจกมหานคร สกายวอล์กครั้งแรก ผู้คนรอบตัวเต็มไปหมด | Your first walk on the MahaNakhon SkyWalk's glass floor, crowds around |
| BDMH | เดินคนเดียวท่ามกลางผู้คนยามค่ำที่บางลำพู เลี้ยวเข้าตรอกตามใจ | Wander the Bang Lamphu night crowd alone, down lanes on a hunch |
| BDSN | นั่งคนเดียวในโรงหนังที่เต็มทั้งโรง เมเจอร์ ซีนีเพล็กซ์ รัชโยธิน ดูเรื่องที่ไม่รู้อะไรเลย | Packed cinema at Major Cineplex Ratchayothin, a film you know nothing about |
| BDSH | ท่ามกลางฝูงคนสตรีทฟู้ดลาดพร้าว 101 ร้านไหนกลิ่นหอมก็ลองร้านนั้น | Lat Phrao 101's street food crowd, trying whatever smells best |
| BFMN | วิ่งกลางคืนกับผู้คนที่อุทยาน 100 ปี จุฬาฯ ขาประจำโบกมือทัก | Night run in the Chula Centenary Park crowd, where the regulars wave |
| BFMH | เดินเล่นกลางคืนผ่านป้อมพระสุเมรุเก่า คนเยอะเหมือนทุกที | Night stroll past old Phra Sumen Fort, busy as always |
| BFSN | ที่นั่งประจำที่ห้างเดอะ พรอมานาด ดนตรีสดและผู้คนเดินผ่าน | Your seat at The Promenade mall, live music and crowds drifting by |
| BFSH | ร้านยามค่ำแถวแฟลตดินแดงที่คึกคัก นั่งปุ๊บก็เริ่มทำเมนูของคุณเลย | Din Daeng's buzzing night stalls, your order started as you sit |
| CDMN | ได้เดินดูรูปปั้นป๊อปคัลเจอร์ที่วัดปริวาส แถวพระราม 3 สักที | Finally walking round Wat Pariwat's pop-culture sculptures off Rama III |
| CDMH | เดินเล่นริมน้ำวัดอรุณยามเปิดไฟ ไปท่าน้ำเงียบ ๆ ที่เพิ่งเจอ | A lit-up Wat Arun riverside stroll to a pier just found |
| CDSN | คาเฟ่แผ่นเสียงย่านพญาไทที่เพื่อนเชียร์ นั่งฟังจนดึก | A Phaya Thai vinyl café a friend swears by, records till late |
| CDSH | มื้อเย็นช้า ๆ ที่ร้านตึกแถวเก่าแถวโพธิ์นิมิตรที่ไม่มีป้ายชื่อ | Slow dinner at an old Pho Nimit shophouse with no signboard |
| CFMN | เดินรอบสวนเบญจสิริตอนค่ำ แล้วยืดเส้นที่ม้านั่งประจำ | Night laps round Benjasiri Park, then stretching on your bench |
| CFMH | เดินริมน้ำวังหลังเงียบ ๆ หลังตลาดวาย กิจวัตรทุกคืน | A quiet Wang Lang riverside stroll after the market, the nightly ritual |
| CFSN | มุมประจำในคาเฟ่เปิดดึกแถวอนุสาวรีย์ชัยฯ มีหนังสือในมือ | Your corner of a late café by Victory Monument, book in hand |
| CFSH | มื้อเย็นคนเดียวที่ตลาดเก่ามีนบุรี เจ้าของร้านจำเมนูคุณได้ | Dinner alone at Min Buri old market, the owner knows your order |

#### 📱 Your phone says nine hours of screen time yesterday. Today you…

มือถือบอกว่าเมื่อวานคุณดูจอไปเก้าชั่วโมง วันนี้คุณ…  
`er-screen-time` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เก็บมือถือ ไปเดินสำรวจงานดีไซน์แฟร์ที่ศูนย์ฯ สิริกิติ์ | Phone away, exploring a design fair at Queen Sirikit Centre |
| BDMH | ปิดมือถือ เดินท่ามกลางผู้คนในตลาดน้ำขวัญเรียม นึกอยากไปก็ไปเลย | Phone off, wandering the Khwan Riam floating market crowds on a whim |
| BDSN | รอบบ่ายคนเต็มโรงหนังย่านสยาม ปิดมือถือ ไม่รู้เรื่องย่อมาก่อน | A packed matinee at a Siam cinema, phone off, sight unseen |
| BDSH | คว่ำมือถือ กินข้าวเที่ยงที่ร้านคนเยอะในตลาดบางแค ที่มีคนโพสต์ไว้ | Phone down, lunch at a busy Bang Khae stall someone posted |
| BFMN | เก็บมือถือในล็อกเกอร์ ว่ายน้ำตอนบ่ายกับแก๊งประจำย่านบางนา | Phone in a locker, afternoon swim with your crew in Bang Na |
| BFMH | เก็บมือถือ เดินตลาดดอกไม้เทเวศร์ที่คึกคัก ป้า ๆ รู้จักคุณ | Phone away, walking busy Thewet flower market, the aunties know you |
| BFSN | แก๊งประจำที่ฟู้ดฮอลล์เอ็มสเฟียร์ วางมือถือซ้อนคว่ำไว้ | Your crew at the EmSphere food hall, phones stacked face down |
| BFSH | เก้าอี้ประจำที่ร้านในตลาดคลองเตยที่คึกคัก นั่งคุยกับป้า ๆ | Your stool at a busy Khlong Toei Market stall, aunties chatting |
| CDMN | ปิดมือถือ เดินสำรวจโรงงานศิลปะช่างชุ่ย | Phone off, exploring Chang Chui's art sheds |
| CDMH | ทิ้งมือถือไว้บ้าน ไม่เปิดแผนที่ เดินผ่านชุมชนริมคลองลาดกระบัง | Phone at home, no map, walking Lat Krabang's canal villages |
| CDSN | อ่านหนังสือเล่มจริงที่คาเฟ่ร้านหนังสือแถวพระอาทิตย์ เพิ่งเจอ | A paper book at a Phra Athit bookshop café, just found |
| CDSH | ปิดมือถือที่พิพิธภัณฑ์ชาวบางกอก บ้านเก่าที่ในที่สุดก็ได้ไป | Phone off at the Bangkokian Museum, an old house you finally visit |
| CFMN | เก็บมือถือในล็อกเกอร์ ว่ายเลนประจำที่สระว่ายน้ำย่านยานนาวา | Phone locked away, you swim your lane at a Yan Nawa pool |
| CFMH | ไม่ถ่ายรูปเลยสักรูป เดินทุ่งนาคลองสามวาเหมือนทุกครั้ง | No photos, just the Khlong Sam Wa rice field walk, as always |
| CFSN | ที่นั่งประจำในคาเฟ่ย่านรามอินทรา ถือสมุดสเก็ตช์แทนมือถือ | Your seat at a Ramintra café, sketchbook instead of the phone |
| CFSH | มื้อเที่ยงที่ร้านริมคลองตลิ่งชันที่จำเมนูคุณได้ มือถือเก็บไว้ | Taling Chan canal shop lunch, they know your order, phone away |

#### 📅 Your weekly plan shows two picks. How do you decide?

แผนประจำสัปดาห์ส่งมาให้ 2 ตัวเลือก คุณตัดสินใจยังไง?  
`jg-weekly-picks` · context: meetup · kind: plan

| Type | ไทย | English |
|---|---|---|
| BDMN 🎲 | ตอบตกลงทันที ไปเต้นกับคนแปลกหน้าที่ป๊อปอัปในวัน แบงค็อก | On the spot: dancing with strangers at a One Bangkok pop-up |
| BDMH 🎲 | ตัดสินใจเช้านั้นเลย เดินกลุ่มใหญ่รอบคลองลับ ๆ แถววัดบางบอน | Decide that morning: a big walk round Wat Bang Bon's hidden canals |
| BDSN 🎲 | ตอบตกลงอันที่คนเยอะกว่า นิทรรศการที่กำลังดังใน Warehouse 30 | Say yes to the busier pick: Warehouse 30's trending exhibition |
| BDSH 🎲 | นาทีสุดท้าย แกงฮาลาลสำหรับ 6 คนในหนองจอก ร้านที่มีคนบอกต่อ | Last minute: halal curry for six in Nong Chok, someone mentioned it |
| BFMN 🗓️ | ลงปฏิทินล่วงหน้าหลายวัน แบดวันพฤหัสกับแก๊งประจำ | Into the calendar days ahead: Thursday badminton with your crew |
| BFMH 🎲 | อันไหนก็ได้ที่ผ่านตลาดบางลำพูคนคึกคัก ที่เดินทุกวันอาทิตย์ | Whichever pick passes Bang Lamphu's busy market, walked every Sunday |
| BFSN 🗓️ | จองโต๊ะประจำที่เซ็นทรัล พระราม 2 ล่วงหน้าหนึ่งสัปดาห์ สำหรับ 6 คน | Book your table at Central Rama 2 a week ahead, for six |
| BFSH 🗓️ | วางแผนมาทั้งสัปดาห์ แกงฮาลาลสำหรับ 6 คน เจ้าของร้านรู้เมนูคุณ | Planned all week: halal curry for six, the owner knows your order |
| CDMN 🎲 | ตัดสินใจเช้านั้น สองคนปั่นจักรยานไปคาเฟ่ที่มีคนโพสต์ในภาษีเจริญ | That morning, cycling for two to a Phasi Charoen café someone posted |
| CDMH 🎲 | ตามใจตอนนั้น โต๊ะเล็ก ๆ สำรวจตรอกหลังวัดเบญจมบพิตร | On a whim, a small Table exploring lanes behind the Marble Temple |
| CDSN 🗓️ | จองล่วงหน้าหนึ่งสัปดาห์ คาเฟ่เงียบ ๆ ที่เพื่อนยืนยันว่าดี | Book a week ahead: the quiet café a friend swears by |
| CDSH 🎲 | ตัดสินใจทันที ไปกินเค้กที่ร้านเบเกอรี่เก่าที่เพิ่งได้ยินชื่อ | On the spot: cake at an old bakery you just heard about |
| CFMN 🗓️ | จองวิ่งเย็นกลุ่มเล็กชุดเดิมทันทีที่แผนมา | Book the same small evening run the moment the plan lands |
| CFMH 🗓️ | จองตั้งแต่วันแรก เส้นประจำของคุณ เดินริมน้ำบางพลัดเงียบ ๆ | Book your route on day one: the quiet Bang Phlat riverside walk |
| CFSN 🗓️ | ล็อกคาเฟ่มุมประจำล่วงหน้าหนึ่งสัปดาห์ โต๊ะเล็ก ๆ | Lock in your corner café a week ahead, a small Table |
| CFSH 🗓️ | จองล่วงหน้าหนึ่งสัปดาห์ เก้าอี้สองตัวที่ตลาดทุ่งครุพลาซ่า ทุกครั้งที่เงินเข้า | Booked a week ahead: two stools at Tungkru Plaza Market, every payday |

#### ☀️ A whole Sunday free, nothing on the calendar. What feels best?

วันอาทิตย์ว่างทั้งวัน ไม่มีนัดกับใครเลย แบบไหนดีที่สุด?  
`drive-free-sunday` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: useful | ลงมือช่วยคนแปลกหน้าประกอบบูธป๊อปอัปที่เซ็นทรัล ปิ่นเกล้า | Hands-on with strangers, building stalls for a Central Pinklao pop-up |
| BDMH motive: known | พาเพื่อนลุยสำเพ็งย่านเก่าตามสัญชาตญาณ ใคร ๆ ก็ยกให้คุณเป็นไกด์ | Walking friends down old Sampeng Lane on a hunch, everyone's trusted guide |
| BDSN motive: freedom | ใครว่างก็มา ไม่มีแผน ไปคาเฟ่ในวัน แบงค็อกที่ใคร ๆ ก็โพสต์ | Whoever's free, no plan, that One Bangkok café everyone keeps posting |
| BDSH motive: calm | ได้ไปซะที บรันช์ช้า ๆ กับเพื่อนที่ร้านดังในตลาดพลู | Finally, a slow brunch with friends at that Talat Phlu shop |
| BFMN motive: discovery | วิ่งกับรันคลับวันอาทิตย์ที่สวนสันติภาพอีกตามเคย รอบนี้ได้ฝึกท่ายืดจากโค้ช | Sunday run club at Santiphap Park again, learning the coach's stretch drill |
| BFMH motive: belonging | พายเรือคลองลัดมะยมกับแก๊งเดิม คลองของเรา คนของเรา | Paddling Khlong Lat Mayom with the old crew, your canal, your people |
| BFSN motive: useful | เป็นเจ้าภาพบรันช์ที่โต๊ะเดิมในคาเฟ่ย่านสนามเป้า สั่งอาหารให้ทุกคน | Hosting brunch at your table in Sanam Pao, ordering for everyone |
| BFSH motive: known | มื้อเที่ยงยาว ๆ ที่ตลาดวังหลัง ป้า ๆ จำเมนูของทุกคนได้หมด | Long lunch at Wang Lang, the aunties knowing everyone's order |
| CDMN motive: freedom | ปั่นจักรยานคนเดียวผ่านกำแพงภาพวาดในซอยที่ไม่รู้จัก ไม่มีเส้นทาง | Riding solo past murals down sois you don't know, no route |
| CDMH motive: calm | ได้ไปเดินริมแม่น้ำวัดราษฎร์บูรณะคนเดียวซะที ก้าวช้า ๆ ริมน้ำ | Finally walking Wat Rat Burana's riverside alone, slow steps by the water |
| CDSN motive: discovery | มุมหนึ่งในห้องสมุด TCDC กับหนังสือเรื่องที่คุณไม่รู้อะไรเลย | TCDC library corner, a book on something you know nothing about |
| CDSH motive: belonging | ร้านกาแฟห้องแถวแถวแพร่งภูธรที่เพิ่งเจอ เพื่อนบ้านลากเก้าอี้มาให้นั่งด้วย | Phraeng Phuthon shophouse café you just found, neighbours pulling up a stool |
| CFMN motive: useful | วิ่งรอบเดิมทุกวันอาทิตย์ที่สวนสราญรมย์ คราวนี้คุมเพซให้เพื่อน | Pacing a friend on the same Sunday laps, Saranrom Park |
| CFMH motive: known | เดินตอนเช้าผ่านปากคลองตลาด คนขายดอกไม้ทักชื่อคุณทุกร้าน | Morning walk through Pak Khlong Talat, flower sellers greeting you by name |
| CFSN motive: freedom | มุมเดิมที่เดอะ คอมมอนส์ กาแฟหนึ่งแก้ว ปิดมือถือ ไม่ต้องตอบใคร | Your corner at The Commons, coffee, phone off, nobody to answer |
| CFSH motive: calm | ก๋วยเตี๋ยวนางเลิ้งชามช้า ๆ บนเก้าอี้ตัวเดิม ไม่ต้องรีบไปไหน | Slow Nang Loeng noodles on your stool, nowhere to be |

#### 🍽️ What makes a Table dinner worth it for you?

มื้อเย็นกับโต๊ะแบบไหนที่คุณว่าคุ้ม?  
`drive-table-dinner` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN motive: known | คนแปลกหน้าที่จ๊อดแฟร์จำชื่อคุณได้ก่อนของหวานมา แล้วเดินเล่นต่อด้วยกัน | Strangers at Jodd Fairs remembering your name by dessert, then a wander |
| BDMH motive: freedom | ทั้งโต๊ะเดินเตร็ดเตร่ซอยแถวคลองโอ่งอ่างที่ไม่มีใครรู้จัก ไม่ต้องมีเส้นทาง | The whole Table wandering Khlong Ong Ang's unknown lanes, no route set |
| BDSN motive: calm | ร้านริมน้ำพระราม 3 ที่ใคร ๆ ก็โพสต์ คุยกันยาวไม่มีใครเร่ง | A Rama III riverside spot everyone keeps posting, talk nobody rushes |
| BDSH motive: discovery | ทั้งโต๊ะลองสูตรเก่าที่ไม่มีใครรู้จัก เจ้าของร้านย่านราชวงศ์เล่าให้ฟังทีละจาน | The whole Table tasting unknown old recipes, a Ratchawong cook explaining each |
| BFMN motive: belonging | ตีแบดทุกเดือนกับทั้งโต๊ะ แล้วไปกินข้าวต่อ คนกันเองทั้งนั้น | Badminton every month with the whole Table, then dinner, your people |
| BFMH motive: useful | ทั้งโต๊ะช่วยกันกางเก้าอี้ให้ป้า ๆ ในตลาดอีกเหมือนเคย | The whole Table hands-on, setting stools for the market aunties again |
| BFSN motive: known | พนักงานร้านในห้างเอ็มโพเรียมจำเมนูของทั้งโต๊ะได้หมดแล้ว | The Emporium mall staff already know the whole Table's order |
| BFSH motive: freedom | กลับไปตลาดใหม่ดอนเมืองอีกรอบ ใครอยากกินอะไรก็หยิบเอาเลย | Back to Talat Mai Don Mueang, everyone grabbing whatever food they fancy |
| CDMN motive: calm | นึกสนุกชวนเพื่อนร่วมโต๊ะคนหนึ่งไปเดินเงียบ ๆ ที่สวนเบญจกิติ | On a whim, a quiet Benjakitti walk with one Table-mate |
| CDMH motive: discovery | เดินซอยนางเลิ้งกับคนที่เพิ่งรู้จัก ฟังเรื่องราวของเขา | Walking Nang Loeng's lanes with someone you just met, hearing their story |
| CDSN motive: belonging | ในที่สุดก็เจอคนที่เข้าใจหนังแปลก ๆ ที่คุณชอบ นั่งคาเฟ่แถวสะพานควายด้วยกัน | Finally one person getting your odd films, at a Saphan Khwai café |
| CDSH motive: useful | สั่งอาหารให้เพื่อนร่วมโต๊ะขี้อายคนหนึ่ง ที่ร้านที่เพื่อนยืนยันว่าเด็ด | Ordering for one shy Table-mate at a stall a friend swears by |
| CFMN motive: known | เพื่อนร่วมโต๊ะสองคนที่รู้ใจคุณ แล้วเดินรอบสวนเบญจสิริต่อ | Two Table friends who know you well, then a Benjasiri loop |
| CFMH motive: freedom | อยากกลับเมื่อไหร่ก็กลับ แล้วปั่นช้า ๆ เลียบคลองกลับบ้านทางเดิม | Leave when you like, then the same slow canal ride home |
| CFSN motive: calm | สามคนที่คาเฟ่ร้านเดิมในทรู ดิจิทัล พาร์ค นั่งกันไม่รีบ | Three of you at the same True Digital Park café, no rush |
| CFSH motive: discovery | โต๊ะเล็ก ๆ ที่ร้านประจำของคุณ ได้ฟังว่าแกงหม้อนี้เริ่มมายังไง | A small Table at your stall, hearing how the curry began |

#### 🌧️ You've had a rough week. What fixes it?

สัปดาห์นี้หนักมาก อะไรช่วยให้หายเหนื่อย?  
`drive-rough-week` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: freedom | ชวนใครก็ได้ที่ว่างไปตามล่าป๊อปอัปที่สยามสแควร์ ไม่ต้องมีแผน | Grabbing whoever's free to hunt Siam Square pop-ups, no plan |
| BDMH motive: calm | พายเรือช้า ๆ กับเพื่อนผ่านสวนในลาดกระบังที่ไม่มีใครเคยไป | Slow paddle with friends past Lat Krabang farms none of you know |
| BDSN motive: discovery | ดูละครอินดี้แบบไม่รู้ตัวมาก่อนกับเพื่อน แล้วนั่งคุยกันต่อจนดึก | A surprise indie play with friends, then talking it over till late |
| BDSH motive: belonging | แก๊งเพื่อนมหาลัยกลับมาเจอกัน ได้ต่อคิวข้าวหน้าเป็ดบางรักร้านนั้นซะที | Uni gang reunited, finally braving that Bang Rak roast duck rice queue |
| BFMN motive: useful | ช่วยพามือใหม่วอร์มอัปที่รันคลับในเกษตรศาสตร์อีกตามเคย | Helping beginners warm up at the Kasetsart run club again |
| BFMH motive: known | เต้นแอโรบิกกับคนเยอะ ๆ ที่สวนสันติชัยปราการ ป้า ๆ ตะโกนเรียกชื่อคุณ | Aerobics with the crowd at Santichaiprakarn, the aunties cheering your name |
| BFSN motive: freedom | แก๊งเดิมที่เมเจอร์ รัชโยธิน หนังเรื่องไหนฉายก็ดูเรื่องนั้น ไม่ต้องนัดเวลา | The old gang at Major Ratchayothin, any film that's on, no schedule |
| BFSH motive: calm | โจ๊กปรินซ์ร้อน ๆ ตอนค่ำ กินช้า ๆ กับแก๊งหน้าเดิม | Slow evening jok at Jok Prince with the same crowd |
| CDMN motive: discovery | เดินคนเดียวรอบวัน แบงค็อกเป็นครั้งแรก อ่านป้ายงานดีไซน์ทุกจุด | A first solo walk through One Bangkok, reading every design plaque |
| CDMH motive: belonging | ปั่นเข้าตลาดพลูครั้งแรก มีคนโบกมือเรียกเหมือนเป็นเพื่อนบ้าน | First ride into Talat Phlu, waved in like a neighbour |
| CDSN motive: useful | ช่วยเพื่อนหนึ่งคนเกลาพอร์ตโฟลิโอ ที่คาเฟ่ที่เพิ่งเจอ | Helping one friend polish their portfolio at a café you just found |
| CDSH motive: known | จิบชากับเพื่อนที่รู้ใจ ที่ร้านริมน้ำไม่มีป้ายชื่อ | Tea with the friend who gets you, at an unmarked riverside shop |
| CFMN motive: freedom | วิ่งรอบเดิมคนเดียวรอบราชมังคลากีฬาสถาน ไม่ต้องตอบใคร | The same solo laps round Rajamangala Stadium, answering nobody |
| CFMH motive: calm | เดินรอบสวนลุมพินีช้า ๆ ตอนพลบค่ำ เส้นเดิม ไม่ต้องทำอะไรอื่น | The same slow loop of Lumphini at dusk, nothing else |
| CFSN motive: discovery | มุมเดิมในคาเฟ่ที่แฟชั่นไอส์แลนด์ เรียนคอร์สออนไลน์ที่ค้างไว้จนจบซะที | Your corner at a Fashion Island café, finally finishing that online course |
| CFSH motive: belonging | มื้อดึกร้านหัวมุมแถวโชคชัย 4 ย่านที่รู้สึกเป็นของคุณ | Supper at your corner shop by Chokchai 4, a neighbourhood that's yours |

#### 👋 Someone new joins your Regular Table and looks lost. You…

มีคนใหม่มาร่วมโต๊ะประจำ แล้วดูยังงง ๆ อยู่ คุณ…  
`drive-newcomer` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN motive: calm | พาทุกคนเดินช้าลง เดินเล่นสบาย ๆ ในตลาดป๊อปอัปยามค่ำ ให้เขาได้ปรับตัว | Slow everyone down for an easy wander through a night market pop-up |
| BDMH motive: discovery | พาทุกคนออกสำรวจซอยเก่าแพร่งภูธร เรียนรู้ไปพร้อม ๆ กัน | Everyone exploring Phraeng Phuthon's old lanes, learning them side by side |
| BDSN motive: belonging | แนะนำเขาให้ทุกคนรู้จัก ที่คาเฟ่ที่โต๊ะเพิ่งเจอ | Introducing them to everyone at a café the Table just found |
| BDSH motive: useful | สั่งอาหารให้เขาที่ร้านกลางคืนแถวบางนาที่ใคร ๆ ก็โพสต์กัน | Ordering for them at a Bang Na night stall everyone keeps posting |
| BFMN motive: known | จำชื่อเขาให้ได้ก่อนใคร เหมือนที่รันคลับยังจำชื่อคุณได้ | Learning their name first, the way the run club still remembers yours |
| BFMH motive: freedom | บอกเขาว่าที่นี่ทำตามใจได้ แล้วเดินเล่นถนนทรงวาดกับทุกคนเหมือนทุกที | No set way here: they wander Song Wat with everyone, like always |
| BFSN motive: calm | ให้เขานั่งมุมเงียบปลายโต๊ะเดิมของเรา ระหว่างที่ทุกคนคุยกัน ที่เอ็มควอเทียร์ | Seating them at your table's quiet end while everyone chats, EmQuartier |
| BFSH motive: discovery | ร้านประจำย่านบางโพ ทุกคนชวนเขาเล่าเรื่องบ้านเกิด | Your stall in Bang Pho, everyone asking about their hometown |
| CDMN motive: belonging | เดินสวนลุมพินีกันสองคน เล่าให้ฟังว่าคุณเจอโต๊ะนี้ครั้งแรกได้ยังไง | A one-on-one Lumphini walk, sharing how you first found this Table |
| CDMH motive: useful | เดินไปส่งเขาที่ท่าเรือ ผ่านซอยริมน้ำที่ไม่มีใครรู้จักทั้งสองคน | Walking them to the pier by riverside lanes neither of you knows |
| CDSN motive: known | เป็นมือใหม่ทั้งสองคนที่คาเฟ่แถวสามย่าน ถามเขาในสิ่งที่คุณเองก็อยากให้มีคนถาม | Both first-timers at a Samyan café, asking what you'd want asked |
| CDSH motive: freedom | บอกเขาว่าอยากกลับเมื่อไหร่ก็ได้ แล้วไปนั่งร้านข้างทางที่เพิ่งเห็นด้วยกันสองคน | Free to leave anytime, you two share a stall you just spotted |
| CFMN motive: calm | ชวนเขาไปเดินเงียบ ๆ รอบสวนเบญจกิติที่คุณเดินทุกสัปดาห์ แค่สองคน | Inviting them on your weekly calm walk round Benjakitti, just you two |
| CFMH motive: discovery | เดินกุฎีจีนเส้นประจำทุกสัปดาห์ แค่เขากับคุณ ถามว่าเขาโตมาที่ไหน | Weekly Kudi Chin walk, just them, asking where they grew up |
| CFSN motive: belonging | จองที่นั่งให้เขาในคืนบอร์ดเกมประจำสัปดาห์ ตอนนี้ที่นั่งนั้นเป็นของเขาแล้ว | Saving them a seat at the weekly board game night, theirs now |
| CFSH motive: useful | นั่งกินก๋วยเตี๋ยวร้านเดิม แล้วจดร้านโปรดของคุณไว้ให้เขาเงียบ ๆ | Over the same noodles, quietly listing your favourite stalls for them |

#### 🏡 What would make Bangkok finally feel like home?

อะไรจะทำให้กรุงเทพฯ รู้สึกเป็นบ้านจริง ๆ ซะที?  
`drive-home` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: discovery | ปั่นจักรยานกับเพื่อนไปทุกป๊อปอัป ได้รู้จักเมืองทุกครั้งที่มันเปลี่ยน | Riding with friends to every pop-up, learning the city as it changes |
| BDMH motive: belonging | กลุ่มเดินเที่ยวที่รับคุณเป็นพวก พาสำรวจย่านเก่าคนละย่านทุกเดือน | A walking group that adopts you, exploring a different old quarter monthly |
| BDSN motive: useful | พาคนมาใหม่ไปงานเปิดทุกงานที่ Warehouse 30 แล้วแนะนำให้ทุกคนรู้จักกันตอนจิบกาแฟ | Bringing newcomers to every Warehouse 30 opening, introducing everyone over coffee |
| BDSH motive: known | แม่ครัวร้านริมถนนเพชรบุรีรู้จักคุณว่าเป็นคนที่พาคนแปลกหน้ามากินทีละกลุ่ม | Phetchaburi Road stall cooks knowing you for bringing strangers to eat |
| BFMN motive: freedom | แก๊งปั่นวันอาทิตย์ที่สวนหลวง ร.9 ยังอยู่ตรงนั้นเสมอ จะไปวันไหนก็ได้ | Suan Luang's Sunday riding crew, still there whenever you turn up |
| BFMH motive: calm | พายเรือช้า ๆ ทุกสัปดาห์ในคลองตลิ่งชัน กับแก๊งสบาย ๆ หน้าเดิม | A slow weekly paddle on the Taling Chan canals, same easy crew |
| BFSN motive: discovery | ทั้งโต๊ะเจอกันทุกเดือนที่คาเฟ่ในซีคอนสแควร์ ผลัดกันสอนทักษะให้กัน | The whole Table at a Seacon café monthly, someone teaching a skill |
| BFSH motive: belonging | เก้าอี้ตัวเดิมทุกคืนวันศุกร์ที่ร้านแถวรามคำแหง กับแก๊งคนกันเอง | Same Friday stools at a Ramkhamhaeng stall with the gang, your people |
| CDMN motive: useful | พานักเดินทางที่หลงทางในสถานีกลางกรุงเทพอภิวัฒน์ สถานีที่คุณเคยเดินสำรวจคนเดียว | Guiding lost travellers through Krung Thep Aphiwat, a station you explored alone |
| CDMH motive: known | คนขายริมคลองแถววัดลาดบัวขาวที่ยังจำคุณได้ ตั้งแต่ครั้งแรกที่เดินหลงเข้าไป | A vendor by Wat Lat Bua Khao who remembers your first wander |
| CDSN motive: freedom | ทุกสุดสัปดาห์ไปคาเฟ่ไม่ซ้ำร้านคนเดียว เลือกตามใจตอนนั้น | A different café every weekend, alone, picked on a whim |
| CDSH motive: calm | บ่ายช้า ๆ กับเพื่อนหนึ่งคน ที่คาเฟ่ในสวนผลไม้ที่เพิ่งเจอ | Slow afternoons with one friend at an orchard café you just found |
| CFMN motive: discovery | ยังวิ่งที่สวนวชิรเบญจทัศเหมือนเดิม และเจอนกตัวใหม่ทุกเดือน | Still running Wachirabenjatas Park, spotting a different bird each month |
| CFMH motive: belonging | เดินซอยรอบวัดมหาบุศย์เส้นเดิมทุกเช้า เพื่อนบ้านนับคุณเป็นคนในครอบครัว | Same morning walk round Wat Mahabut's lanes, neighbours calling you family |
| CFSN motive: useful | จิบกาแฟที่มุมประจำในคาเฟ่ สอนเพื่อนแต่งรูป | Over coffee at your corner café, teaching a friend to edit photos |
| CFSH motive: known | ที่ตลาดใหม่ดอนเมือง ก๋วยเตี๋ยวชามของคุณมาถึงก่อนจะได้สั่ง | At Talat Mai Don Mueang, your noodles arrive before you order |

#### 🏅 Your proudest small moment this month was…

เรื่องเล็ก ๆ ที่คุณภูมิใจที่สุดเดือนนี้คือ…  
`drive-proud` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN motive: belonging | คนแปลกหน้าจากทัวร์เดินชมสถานีกลายเป็นแก๊งเที่ยวสุดสัปดาห์ของคุณ | Strangers from a station walking tour becoming your weekend gang |
| BDMH motive: useful | พาคนที่มาครั้งแรกทั้งกลุ่มเดินเลียบคลองภาษีเจริญได้ครบทุกคน | Getting a group of first-timers safely along Khlong Phasi Charoen on foot |
| BDSN motive: known | ทุกคนถามหาร้านที่คุณเลือก หลังจากคุณไปเจอคาเฟ่แกลเลอรีร้านนั้น | Everyone asking for your pick after you spotted that gallery café |
| BDSH motive: freedom | ทิ้งแผนเดิม พาแก๊งไปร้านสุ่ม ๆ ริมถนนประชาอุทิศ | Ditching the plan for a random Pracha Uthit stall with the gang |
| BFMN motive: calm | พาคลาสโยคะประจำสัปดาห์ให้นิ่งและพร้อมเพรียงกัน | Keeping the weekly yoga class calm and in sync |
| BFMH motive: discovery | กลุ่มไทเก๊กของป้า ๆ ที่สวนลุมพินี เล่นรำพัดได้ครบทั้งชุดซะที | The aunties' tai chi group at Lumphini finally nails the fan routine |
| BFSN motive: belonging | ทั้งโต๊ะประจำมาดูหนังที่เมเจอร์ รัชโยธิน ครบหนึ่งปีพอดี | The whole Regular Table at Major Ratchayothin film night, one year on |
| BFSH motive: useful | ช่วยร้านโปรดบนถนนทรงวาดเลี้ยงคนทั้งซอยในวันครบรอบร้าน | Helping feed the whole lane at your favourite Song Wat stall's anniversary |
| CDMN motive: known | คนที่เพิ่งเจอกันที่คาเฟ่นักปั่น บอกว่าตามแผนที่เส้นทางของคุณอยู่ | Someone you just met at a cycling café following your route maps |
| CDMH motive: freedom | เดินเตร็ดเตร่ตลาดเก่าบางแคคนเดียวครั้งแรก ไม่มีแผนขากลับ | First solo wander through Bang Khae's old market, no plan back |
| CDSN motive: calm | เจอคาเฟ่อ่านหนังสือเงียบ ๆ แล้วนั่งอยู่สี่ชั่วโมงแบบสบายใจ | Spotted a quiet reading café, then stayed four calm hours |
| CDSH motive: discovery | ได้ดูจิตรกรรมฝาผนังวัดช่องนนทรีครั้งแรก มีเพื่อนหนึ่งคนเล่าเรื่องให้ฟัง | First look at Wat Chong Nonsi's murals, one friend telling stories |
| CFMN motive: belonging | เพื่อนว่ายน้ำคนเดียวของคุณที่ดินแดง เลนเดิม ตอนนี้เรียกว่าเลนของเรา | One swim buddy at Din Daeng, same lane, now calling it ours |
| CFMH motive: useful | ช่วยเพื่อนบ้านสูงวัยหนึ่งคนถือดอกไม้จากปากคลองตลาดเดินกลับบ้านทุกสัปดาห์ | Walking Pak Khlong Talat flowers home with one old neighbour, weekly |
| CFSN motive: known | ที่นั่งประจำในอารีย์ บาริสตาเขียนชื่อคุณบนแก้วโดยไม่ต้องถาม | Your seat in Ari, the barista writing your name without asking |
| CFSH motive: freedom | ปฏิเสธนัดทั้งหมด ไปนั่งกินมื้อเที่ยงยาว ๆ คนเดียวที่ร้านประจำ | Turning down plans for a long solo lunch at your stall |

#### 🎂 A friend asks you to plan their birthday. You…

เพื่อนขอให้คุณจัดวันเกิดให้ คุณ…  
`drive-birthday-plan` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN motive: useful | ล่าหางานศิลปะยามค่ำทั้งกลุ่มรอบสะพานพระราม 8 จัดทุกอย่างเอง | A group night art hunt round Rama VIII Bridge, every detail sorted |
| BDMH motive: known | พาทุกคนลุยซอยแพร่งภูธรที่ไม่มีใครรู้จัก กลายเป็นไกด์ในตำนานของคืนนั้น | Lead everyone down Phraeng Phuthon lanes nobody knows, the night's legendary guide |
| BDSN motive: freedom | ไม่จองอะไรเลย นัดทุกคนที่เอเชียทีค แล้วค่อยตัดสินใจหน้างาน | Book nothing, gather the crowd at Asiatique, decide on the spot |
| BDSH motive: calm | มื้อเย็นฮาลาลยาว ๆ ไม่รีบ ริมแม่น้ำร้านที่ใคร ๆ ก็โพสต์ | Long, unhurried halal dinner by the river that everyone keeps posting |
| BFMN motive: discovery | คืนโบว์ลิ่งของแก๊งที่ซีคอนสแควร์อีกแล้ว คราวนี้มีโปรมาสอนหมุนลูก | The gang's bowling night at Seacon Square again, a pro teaching spin |
| BFMH motive: belonging | ทั้งแก๊งเดินตลาดสะพานใหม่ตอนค่ำ เหมือนทุกวันเกิด | The whole gang walking Saphan Mai night market, like every birthday |
| BFSN motive: useful | จัดปาร์ตี้ทั้งงานที่ร้านประจำย่านเอกมัย เพลย์ลิสต์ เค้ก ที่นั่งครบ | Run the whole party at your spot in Ekkamai: playlist, cake, seats |
| BFSH motive: known | โต๊ะประจำของแก๊งเดิมที่ตลาดนัดห้วยขวาง มีเทียนวันเกิดรออยู่แล้ว | The old gang's Huai Khwang night market table, a candle waiting |
| CDMN motive: freedom | ปั่นจักรยานกันสองคนเลียบคลองลาดพร้าว อยากเลี้ยวทางไหนก็เลี้ยว | You two on bikes, Khlong Lat Phrao path, whichever turn looks fun |
| CDMH motive: calm | เดินเงียบ ๆ ยามค่ำริมน้ำแถววัดอรุณ เส้นที่ยังไม่เคยเดิน | Quiet night walk by Wat Arun on a stretch you haven't tried |
| CDSN motive: discovery | ตั๋วสองใบดูหนังอินดี้แบบไม่รู้ว่าเรื่องอะไรที่เฮาส์ สามย่าน แล้วไปกินของหวานต่อ | Two tickets to a surprise indie film at House Samyan, then dessert |
| CDSH motive: belonging | มื้อเย็นเงียบ ๆ ครั้งแรกกับครอบครัวของเพื่อน ที่ร้านเก่าริมถนนเอกชัย | First quiet dinner with their family at an old Ekkachai Road shop |
| CFMN motive: useful | เตรียมขนมไปเอง แล้ววนรอบสวนเสรีไทยเส้นเดิมอีกรอบ แค่สองคน | Snacks packed, then the Seri Thai Park loop again, you two |
| CFMH motive: known | เดินเงียบ ๆ ยามค่ำในบางลำพู เจ้าของร้านรู้จักชื่อคุณทุกร้าน | Quiet night walk through Bang Lamphu, shopkeepers who know your name |
| CFSN motive: freedom | ตั๋วสองที่โรงหนังเดิม แล้วอยู่ข้างนอกดึกแค่ไหนก็ได้ | Two seats at the same cinema, out as late as you like |
| CFSH motive: calm | มื้อดึกสบาย ๆ สองคน ที่ร้านก๋วยเตี๋ยวริมคลองร้านเดิม | Calm supper for two at the same canal-side noodle stall |

#### 🗓️ You get a whole week off. Where does it go?

ได้หยุดทั้งสัปดาห์ คุณใช้มันไปกับอะไร?  
`drive-week-off` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: known | ปั่นเป็นกลุ่มไปป๊อปอัปคนละที่ทุกวัน คุณคือเพื่อนที่ถือแผนที่ | Group rides to a different pop-up daily, the friend with the map |
| BDMH motive: freedom | ทั้งสัปดาห์กับเพื่อน ไม่มีแผนเที่ยว เดินเลียบคลองไหนก็ได้ที่น่าสนใจ | A week with friends and no itinerary, walking whichever canal looks good |
| BDSN motive: calm | สัปดาห์ช้า ๆ กับเพื่อน วันละคาเฟ่ย่านประดิพัทธ์ไม่ซ้ำกัน | Friends, a slow week, a different Pradiphat café each day |
| BDSH motive: discovery | กินตะลุยตลาดหัวตะเข้กับเพื่อน ได้เรียนสูตรที่ไม่เคยรู้มาก่อน | Friends eating through Hua Takhe, learning recipes you don't know |
| BFMN motive: belonging | วิ่งตอนเช้าทั้งสัปดาห์กับแก๊งเดิมที่สวนคลองช่องนนทรี คนของคุณทั้งนั้น | A week of morning runs, the same Chong Nonsi Canal Park crew |
| BFMH motive: useful | พายเรือกับแก๊งเดิมทั้งสัปดาห์ เก็บขยะในคลองบางหลวง | The old crew paddling all week, clearing litter from Khlong Bang Luang |
| BFSN motive: known | เป็นเจ้าภาพคืนบอร์ดเกมที่คาเฟ่เดิม ใครเดินเข้ามาก็ตะโกนเรียกชื่อคุณ | Hosting board game nights at the same café, everyone shouting your name |
| BFSH motive: freedom | มื้อเที่ยงยาว ๆ ทุกวันกับแก๊งหน้าเดิม ตลาดไหนก็ได้ที่ใครอยากไป | Long lunch daily with the same crowd, whichever market anyone fancies |
| CDMN motive: calm | ปั่นช้า ๆ คนเดียว เปลี่ยนเส้นทางในสวนหลวง ร.9 ทุกเช้า | Slow solo rides, a different Suan Luang Rama IX path each morning |
| CDMH motive: discovery | เดินไปวัดเก่าวันละวัดไม่ซ้ำ อ่านเรื่องราวทุกป้าย | A different old temple on foot each day, reading every story |
| CDSN motive: belonging | ไปงานอ่านงานเขียนครั้งแรกที่ทรู ดิจิทัล พาร์ค หวังว่าจะเจอคนแบบเดียวกัน | A first writers' reading at True Digital Park, hoping for your people |
| CDSH motive: useful | นั่งกินข้าวไปจดสูตรที่ไม่เคยรู้ไป เก็บไว้ให้หลาน ๆ ของเจ้าของร้าน | Over lunch, writing down recipes you don't know for a cook's grandkids |
| CFMN motive: known | วิ่งรอบสวนจตุจักรทุกเช้า คนที่มาเดินรู้จังหวะคุณดี | Daily laps of Chatuchak Park, the walkers who know your pace |
| CFMH motive: freedom | กลับไปปั่นคนเดียวยามเช้าเลียบคลองตลิ่งชัน ไม่มีใครรอ | Back to solo morning rides along Taling Chan's canals, nobody waiting |
| CFSN motive: calm | สัปดาห์ช้า ๆ นั่งสเก็ตช์ภาพที่มุมเดิมในคาเฟ่ร้านเดิม | A slow week sketching in your corner of the same café |
| CFSH motive: discovery | มื้อเที่ยงบนเก้าอี้ตัวเดิมในตลาด ได้เรียนตำน้ำพริกของร้านซะที | Lunch on your stool at the market, finally learning their chilli paste |

#### ☕ What makes you go back to a café?

อะไรทำให้คุณกลับไปคาเฟ่ร้านเดิมอีก?  
`drive-cafe-return` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: freedom | ทุกครั้งมีคนกลุ่มใหม่ปั่นจักรยานมา ไม่มีใครนัดเวลา ที่อารีย์ | A different crowd cycling in each visit, no set hours, Ari |
| BDMH motive: calm | คาเฟ่ไม้ริมคลองที่เพิ่งเจอ เดินไปสบาย ๆ กับเพื่อน | A wooden canal café you just found, a calm walk with friends |
| BDSN motive: discovery | งานศิลปะเปลี่ยนทุกเดือน ให้นั่งคุยกับเพื่อนได้ไม่ซ้ำ | A different art show every month to talk over with friends |
| BDSH motive: belonging | ร้านกาแฟริมน้ำที่เพิ่งเจอ ตอนนี้กลายเป็นที่รวมตัวของแก๊ง | A riverside coffee shop you just found, now where your friends gather |
| BFMN motive: useful | คาเฟ่ข้างสนามฟุตซอลเดิม คุณคอยจัดน้ำให้ทั้งทีม | The café by the same futsal court, sorting water for the team |
| BFMH motive: known | ร้านชาไทยปลายทางเดินของแก๊ง เรียกชื่อทุกคนได้หมด | The Thai tea stall after the gang's walk, everyone called by name |
| BFSN motive: freedom | กลับไปคาเฟ่ริมน้ำร้านใหญ่ร้านเดิม ใครจะมาตอนไหนก็ได้ | Back to the big riverside café, the crowd turning up whenever |
| BFSH motive: calm | แก๊งหน้าเดิม กาแฟโบราณกับขนมปังปิ้งช้า ๆ ที่ร้านเก่าตลาดศรีย่าน | Same crowd, slow kopi and toast at an old Si Yan shop |
| CDMN motive: discovery | คาเฟ่ที่ปั่นไปคนเดียว เปลี่ยนเส้นทางซอยเล็กทุกครั้ง | A café reached by solo rides, a different back road each time |
| CDMH motive: belonging | คาเฟ่ห้องแถวที่เดินหลงเข้าไปเมื่อเดือนก่อน ตอนนี้เพื่อนบ้านเก็บเก้าอี้ไว้ให้คุณแล้ว | A shophouse café you wandered into last month, neighbours saving your stool |
| CDSN motive: useful | คาเฟ่ที่เพิ่งเจอ เจ้าของขอให้คุณช่วยเลือกหนังสือเข้าชั้น | A café you just found, the owner asking your help choosing books |
| CDSH motive: known | ร้านกาแฟไม้เก่าที่เพิ่งเจอเมื่อเดือนก่อน เจ้าของจำเรื่องของคุณได้ | Old wooden coffee shop found last month, the owner remembering your story |
| CFMN motive: freedom | คาเฟ่ปลายทางของเส้นปั่นเดิม จะนั่งนานแค่ไหนก็ได้ | The café ending the same ride loop, stay however long you like |
| CFMH motive: calm | ร้านกาแฟเงียบ ๆ ปลายทางเดินรอบวัดเส้นเดิม | A quiet coffee stall ending the same temple walk |
| CFSN motive: discovery | ที่นั่งประจำในคาเฟ่ บาริสตาสอนวิธีชงแบบใหม่ทุกเดือน | Your seat at the café, the barista teaching a different brew monthly |
| CFSH motive: belonging | ร้านกาแฟเก่าย่านทุ่งสองห้อง เก้าอี้ตัวเดิมของคุณรออยู่ | The old coffee shop in Thung Song Hong where your stool waits |

#### ✨ Why did you say yes to tonight?

ทำไมคืนนี้คุณถึงตอบตกลง?  
`drive-yes-tonight` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN motive: calm | ทัวร์ปั่นจักรยานกลางคืนครั้งแรก ผ่านห้างย่านสยาม กลุ่มใหญ่ ปั่นสบาย ๆ | A first night bike tour past Siam's malls, big group, easy pace |
| BDMH motive: discovery | เดินกลางคืนรอบภูเขาทองกับคนแปลกหน้า ฟังเรื่องเล่าเมืองเก่า | A night walk round the Golden Mount with strangers swapping old stories |
| BDSN motive: belonging | คืนเปิดร้านดนตรีย่าน RCA ทุกคนชอบเพลงแนวเดียวกับคุณ | Opening night at an RCA music venue, everyone loving your bands |
| BDSH motive: useful | ทำน้ำพริกไปเองสำหรับมื้อบ้านริมคลองครั้งแรก มีพอให้ทุกคน | Homemade nam prik for your first canal-house potluck dinner, enough for all |
| BFMN motive: known | แก๊งเต้นคืนวันศุกร์ยังรอคุณมาก่อนถึงจะเริ่ม | The Friday dance crew still waits for you before starting |
| BFMH motive: freedom | แก๊งเดิมเดินเล่นตลาดนัดปัฐวิกรณ์อีกรอบ ไม่มีแผน อยู่จนตลาดวาย | The gang wandering Pattavikorn night market again, no plan, till close |
| BFSN motive: calm | นั่งริมน้ำพระราม 3 กับแก๊งหน้าเดิม ไม่มีอะไรเสียงดัง | Sitting on the Rama III riverside with the same crowd, nothing loud |
| BFSH motive: discovery | ร้านมื้อดึกประจำของแก๊ง ได้รู้ซะทีว่าน้ำซุปทำยังไง | The old gang's supper stall, finally learning how the broth is made |
| CDMN motive: belonging | เดินกลางคืนกลุ่มเล็ก ๆ ครั้งแรกที่วัน แบงค็อก อาจได้เจอคนแบบเดียวกัน | A first small night walk at One Bangkok, maybe your people |
| CDMH motive: useful | ช่วยเพื่อนหนึ่งคนถ่ายรูปริมคลองที่ยังไม่เคยเดินตอนกลางคืน | Helping one friend shoot a canal you haven't walked by night |
| CDSN motive: known | คาเฟ่แผ่นเสียงเพิ่งเปิดย่านประดิพัทธ์ กับเพื่อนคนเดียวที่รู้ใจคุณที่สุด | Just-opened vinyl café in Pradiphat, with the one friend who gets you |
| CDSH motive: freedom | อยากกลับก่อนก็ได้ ไปนั่งกินก๋วยเตี๋ยวเงียบ ๆ ที่ร้านไม่มีป้าย | Free to leave early for quiet noodles at an unmarked stall |
| CFMN motive: calm | เพราะเป็นคืนแบดกลุ่มเล็กกลุ่มเดิม สบาย ๆ ไม่วุ่นวาย | Because it's the same small badminton night, easy and calm |
| CFMH motive: discovery | เดินรอบนางเลิ้งเส้นเดิมตอนค่ำ เพื่อนบ้านคนหนึ่งเล่าประวัติตลาดให้ฟังซะที | Same evening walk round Nang Loeng, one neighbour finally telling its story |
| CFSN motive: belonging | คืนบอร์ดเกมกับโต๊ะประจำเล็ก ๆ ของคุณ กลุ่มที่รู้สึกเป็นของคุณ | Board game night with your small Regular Table, the group that's yours |
| CFSH motive: useful | ทำขนมไปช่วยงานมื้อเย็นเล็ก ๆ ของเพื่อนบ้าน เหมือนทุกครั้ง | Making dessert for a neighbour's small dinner, like every time |

#### 🪞 When do you feel most like yourself?

ตอนไหนที่คุณรู้สึกเป็นตัวเองที่สุด?  
`drive-yourself` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: discovery | ออกไปตั้งแต่เช้ามืดกับแก๊ง ตามล่าภาพวาดบนกำแพงย่านเจริญกรุง ได้รู้จักศิลปิน | Out at dawn with a crew hunting Charoenkrung murals, learning the artists |
| BDMH motive: belonging | ปั่นตอนเช้ามืดไปป่าชายเลนบางขุนเทียน ครั้งแรกของทั้งแก๊ง | Dawn ride to Bang Khun Thian's mangroves, the whole gang's first |
| BDSN motive: useful | ดูแลโต๊ะต้อนรับงานทอล์กที่เดอะ แจม แฟคทอรี่ หาที่นั่งให้คนแปลกหน้า | Running the welcome desk at a Jam Factory talk, seating strangers |
| BDSH motive: known | แก๊งชมกันไม่หยุด ที่คุณพาไปเจอข้าวมันไก่ร้านนี้บนถนนบรรทัดทอง | Your crowd raving about the Banthat Thong chicken rice you just found |
| BFMN motive: freedom | ชมรมจักรยานแก๊งเดิม ปั่นยามเช้ามืดรอบทุ่งลาดกระบัง อยากวนรอบไหนก็วน | Same bike club, dawn rides round Lat Krabang's fields, on a whim |
| BFMH motive: calm | รำไทเก๊กยามเช้ามืดกับกลุ่มเดิมริมแม่น้ำ หายใจช้า ๆ | Dawn tai chi with the same group by the river, slow breaths |
| BFSN motive: discovery | กาแฟประจำสัปดาห์กับแก๊งที่คาเฟ่ในห้าง ผลัดกันเล่าสิ่งที่ได้เรียนรู้ | The weekly crew coffee at a mall café, each sharing something learned |
| BFSH motive: belonging | โจ๊กยามเช้ากับป้า ๆ ที่ตลาดริมทุ่งนา เหมือนคนในครอบครัว | Morning jok with the aunties at a rice-field market, like family |
| CDMN motive: useful | สำรวจเส้นทางรถไฟฟ้าสายสีชมพูคนเดียวตอนเช้ามืด ทำแผนที่ไว้ให้คนอื่น | Exploring the Pink Line route alone at dawn, mapping it for others |
| CDMH motive: known | เดินริมคลองที่เพิ่งเจอ คนขายของบนเรือโบกมือทักแล้ว | Walking a canal you just found, a boat vendor already waving hello |
| CDSN motive: freedom | นั่งคนเดียวที่คาเฟ่ที่เพิ่งเจอ เปิดสมุดสเก็ตช์ ปฏิทินว่างเปล่า | Alone at a café you just found, sketchbook out, calendar empty |
| CDSH motive: calm | จิบชาเงียบ ๆ กับเพื่อนหนึ่งคน ที่ร้านเก่าริมคลองที่เพิ่งเจอ | Quiet tea with one friend at an old canal shop, just found |
| CFMN motive: discovery | วิ่งเช้ามืดเส้นเดิมที่สวนเสรีไทย ลองเทคนิคหายใจที่เพิ่งอ่านเจอ | The same dawn run at Seri Thai Park, testing a breathing trick |
| CFMH motive: belonging | เดินผ่านสวนกล้วยไม้ยามเช้ามืดอีกครั้ง เจ้าของสวนนับคุณเป็นพวกเดียวกัน | Dawn walk through the orchid farms again, growers counting you in |
| CFSN motive: useful | ช่วยเพื่อนแก้ซีวีพร้อมกาแฟเย็น ที่นั่งประจำในคาเฟ่ | Fixing a friend's CV over iced coffee, your seat in the café |
| CFSH motive: known | ลูกค้าคนแรกของร้านก๋วยเตี๋ยวหัวตะเข้ ชาไทยแก้วของคุณมาโดยไม่ต้องสั่ง | First in at Hua Takhe noodles, your Thai tea poured without asking |

#### 🥡 A long lunch with coworkers. What makes it a good one?

มื้อเที่ยงยาว ๆ กับเพื่อนร่วมงาน แบบไหนถึงเรียกว่าดี?  
`drive-coworker-lunch` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN motive: belonging | ทั้งทีมเดินไปฟู้ดฮอลล์ป๊อปอัปด้วยกัน รู้สึกเป็นแก๊งเดียวกัน | The whole team on foot to a pop-up food hall, one crew |
| BDMH motive: useful | ตามสัญชาตญาณ เดินพาทีมไปตลาดพลู หิ้วขนมกลับมาฝากทุกคน | On a hunch, walking the team to Talat Phlu, snacks for everyone |
| BDSN motive: known | เลือกร้านมื้อเที่ยงย่านสีลมที่ยังไม่มีใครลอง แล้วทุกคนก็ชมไม่หยุด | Picking a Silom lunch spot nobody's tried, everyone raving after |
| BDSH motive: freedom | ไม่ดูนาฬิกา ทั้งทีมไปร้านอาหารทะเลริมน้ำที่มีคนเคยบอกไว้ | No clock, the team at a riverside seafood place someone mentioned |
| BFMN motive: calm | เดินเล่นรอบสวนจตุจักรเส้นเดิมกับทีมหลังกินข้าว ไม่มีใครพูดเรื่องงาน | The team's same stroll round Chatuchak Park after, no work talk |
| BFMH motive: discovery | กินก๋วยเตี๋ยวร้านเดิม แล้วพาทีมเดินย่านบางโพ ซักถามช่างแกะไม้ | After the same noodles, the team walking Bang Pho, quizzing the carvers |
| BFSN motive: belonging | โต๊ะประจำในฟู้ดคอร์ตห้าง มุกภายในเต็มโต๊ะ ครอบครัวที่ทำงานของคุณ | Your table at the mall food court, in-jokes, your work family |
| BFSH motive: useful | ร้านแกงโปรดของทีม ตักกับข้าวให้น้องที่เพิ่งเข้าทำงานจนพูนจาน | The team's favourite curry shop, piling the newest hire's plate |
| CDMN motive: known | ได้เดินไปคาเฟ่ย่านอารีย์ซะที กับเพื่อนร่วมงานคนเดียวที่เข้าใจคุณ | Finally, an Ari café walk with the one coworker who gets you |
| CDMH motive: freedom | ชวนเพื่อนร่วมงานคนหนึ่งเดินเตร็ดเตร่ซอยริมคลองที่ไม่มีใครรู้จัก ไม่ต้องรีบกลับ | Wandering canal lanes neither of you know with one coworker, no rush |
| CDSN motive: calm | คาเฟ่เงียบ ๆ ที่เพิ่งเห็น กับเพื่อนร่วมงานหนึ่งคน คว่ำมือถือไว้ | A quiet café you just spotted, one coworker, phones face down |
| CDSH motive: discovery | มื้อเที่ยงฮาลาลริมน้ำครั้งแรกกับเพื่อนร่วมงานหนึ่งคน ได้ฟังเรื่องของสูตรด้วย | A first riverside halal lunch with one coworker, the recipe's story included |
| CFMN motive: belonging | วิ่งช่วงพักเที่ยงที่สวนเบญจสิริเส้นเดิม กับคู่วิ่งคนเดียวของคุณในที่ทำงาน | The same lunchtime run at Benjasiri with your one running buddy |
| CFMH motive: useful | เดินไปตลาดเส้นเดิม หิ้วข้าวกลับมาฝากเพื่อนร่วมงานสองคน | The same walk to the market, carrying lunch back for two coworkers |
| CFSN motive: known | มุมเดิมในคาเฟ่ดีไซน์ พนักงานจำออร์เดอร์ของทั้งสองคนได้ | Your corner at a design café, the staff knowing both orders |
| CFSH motive: freedom | เพื่อนร่วมงานหนึ่งคน ร้านก๋วยเตี๋ยวเจ้าเดิม ไม่มีใครดูนาฬิกา | One coworker, the same noodle stall, nobody checking the clock |

#### 👨‍👩‍👧 Your family visits for a weekend. What do you most want for them?

ครอบครัวมาเยี่ยมช่วงสุดสัปดาห์ คุณอยากให้เขาได้อะไรที่สุด?  
`drive-family-visit` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN motive: useful | พาทุกคนเดินไปขึ้นชิงช้าสวรรค์เอเชียทีคครั้งแรก คุณถือกระเป๋าให้ | Walking everyone to their first Asiatique Ferris wheel ride, you holding bags |
| BDMH motive: known | พาทุกคนเดินตลาดวังหลังครั้งแรก เรื่องเล่าทุกเรื่องมาจากคุณ | Everyone's first Wang Lang market walk, every story told by you |
| BDSN motive: freedom | ให้ทุกคนเดินสำรวจงานแฟร์ที่ศูนย์สิริกิติ์ตามใจ แล้วค่อยมารวมกันกินมื้อเที่ยง | Everyone exploring a Queen Sirikit Centre fair, then regrouping for lunch |
| BDSH motive: calm | มื้อเที่ยงช้า ๆ ทั้งครอบครัว ที่ร้านบนถนนทรงวาดที่เพื่อนยืนยันว่าต้องลอง | Slow family lunch at a Song Wat spot a friend swears by |
| BFMN motive: discovery | ทั้งครอบครัวมาร่วมปั่นประจำสัปดาห์ที่สวนหลวง ลองจักรยานสองที่นั่ง | The whole family joining your weekly Suan Luang ride, trying tandem bikes |
| BFMH motive: belonging | พาครอบครัวเดินตลาดพลู ที่เจ้าของร้านทุกเจ้ารู้จักคุณ | Walking the whole family through Talat Phlu, where stall owners know you |
| BFSN motive: useful | จองโต๊ะประจำที่ร้านในห้าง สั่งเมนูโปรดของทุกคนไว้ล่วงหน้า | Booking your table at the mall restaurant, everyone's favourites ordered ahead |
| BFSH motive: known | มื้อเที่ยงร้านริมคลอง เจ้าของร้านทักครอบครัวคุณได้ทุกคน | Lunch at the canal-side shop, the owner greeting your family by name |
| CDMN motive: freedom | แค่คุณกับพี่น้อง เดินสำรวจสามย่านมิตรทาวน์ อยากไปทางไหนก็ไป | Just you and your sibling exploring Samyan Mitrtown, wherever you like |
| CDMH motive: calm | เดินเงียบ ๆ ในสวนเก่าย่านบางมดครั้งแรกกับตายาย | A first quiet walk through the Bang Mot orchards with your grandparent |
| CDSN motive: discovery | พ่อหรือแม่หนึ่งคน ดูโชว์ที่ลิโด้ คอนเน็คท์ที่ไม่มีใครรู้จัก แล้วฟังว่าเขาคิดยังไง | One parent, an unknown Lido Connect show, then their verdict |
| CDSH motive: belonging | มื้อเที่ยงแรกย่านเจริญไชย กับตายายที่โตมาแถวนั้น | Your first Charoen Chai lunch with the grandparent who grew up there |
| CFMN motive: useful | เดินรอบเดิมยามเช้าที่สวนสมเด็จพระนางเจ้าสิริกิติ์ฯ เข็นรถเข็นให้ตายาย | The same morning loop at Queen Sirikit Park, pushing your grandparent's wheelchair |
| CFMH motive: known | เดินตลาดนางเลิ้ง ป้า ๆ ในตลาดรุมเอาใจพ่อแม่คุณ | Walking Nang Loeng Market, the aunties fussing over your parents |
| CFSN motive: freedom | คุณกับพี่น้องที่คาเฟ่ในห้างร้านเดิม ไม่ต้องมีแผนเที่ยว | You and your sibling at the same mall café, no itinerary |
| CFSH motive: calm | มื้อเช้าช้า ๆ กับพ่อแม่ กาแฟโบราณที่ลุงชงรอไว้แล้ว | A slow kopi breakfast with your parents, the uncle already pouring |

#### ☔ Rain cancels your plans. What do you do with the afternoon?

ฝนตกจนแผนล่ม บ่ายนี้คุณทำอะไรดี?  
`drive-rain-afternoon` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN motive: known | พาทุกคนเดินป๊อปอัปที่มีหลังคา สมกับเป็นเพื่อนที่มีแผนสำรองวันฝนตกเสมอ | Walking everyone round a covered pop-up, the friend famous for rain plans |
| BDMH motive: freedom | กางร่มแล้วพาแก๊งเดินซอยริมคลองที่ไม่มีใครรู้จัก | Umbrellas up, the gang wandering canal lanes nobody knows |
| BDSN motive: calm | เพื่อน ๆ นั่งเบียดกันในคาเฟ่ที่เพิ่งเจอ ฟังฝนตกบนหลังคา | Friends crowding a café you just found, rain on the roof |
| BDSH motive: discovery | แก๊งไปนั่งกินร้านห้องแถวเก่าที่ไม่รู้จัก มีคนทำอธิบายทุกจาน | The gang eating at an unknown old shophouse, the cook explaining dishes |
| BFMN motive: belonging | ทั้งแก๊งย้ายฟุตซอลเข้าในร่มอีกตามเคย ไม่มีใครตกหล่น | The whole crew moving futsal indoors again, nobody left out |
| BFMH motive: useful | แก๊งช่วยป้า ๆ ที่ตลิ่งชันเก็บร้านกลางฝนอีกตามเคย | The gang hands-on, packing up the Taling Chan aunties' stalls again |
| BFSN motive: known | ห้องคาราโอเกะห้องเดิม ทุกคนเชียร์ให้ร้องเพลงประจำตัวของคุณ | The same karaoke room, everyone chanting for your signature song |
| BFSH motive: freedom | ติดฝนในร้านก๋วยเตี๋ยวแถวตลาดศรีย่านกับแก๊งเดิม สั่งชามแล้วชามเล่า | The old gang, rained into Si Yan noodles, bowl after bowl |
| CDMN motive: calm | เดินช้า ๆ ในงานแฟร์ดีไซน์ที่ไบเทค กับเพื่อนขี้สงสัยหนึ่งคน | A slow walk through a BITEC design fair with one curious friend |
| CDMH motive: discovery | เพื่อนหนึ่งคน ร่มสองคัน กับพิพิธภัณฑ์กองทัพอากาศที่ยังไม่เคยไปสำรวจ | One friend, two umbrellas, and the Air Force Museum you haven't explored |
| CDSN motive: belonging | คาเฟ่บอร์ดเกมครั้งแรกย่านพญาไท คนแปลกหน้าชวนคุณสองคนเข้าเล่นด้วย | First board game café in Phaya Thai, strangers inviting you two in |
| CDSH motive: useful | ช่วยเพื่อนหนึ่งคนสั่งอาหารแบบโบราณ ที่ร้านที่เพิ่งเจอ | Helping one friend order old-style dishes at a shop you just found |
| CFMN motive: known | สตูดิโอโยคะเล็ก ๆ ย่านทองหล่อ ครูเก็บที่ประจำไว้ให้คุณ | The small Thonglor yoga studio, the teacher saving your spot |
| CFMH motive: freedom | เดินเลียบคลองเส้นเดิมอยู่ดี แค่คุณกับร่มหนึ่งคัน | The same canal walk anyway, just you and an umbrella |
| CFSN motive: calm | ฝนตกกระทบกระจกคาเฟ่ข้างที่นั่งประจำ หนังสือหนึ่งเล่ม เพื่อนหนึ่งคน | Rain on the café window by your seat, a book, one friend |
| CFSH motive: discovery | นั่งจิบชาเงียบ ๆ บนเก้าอี้ตัวเดิม ได้ถามเรื่องรูปเก่าในร้านซะที | Quiet tea on your stool, finally asking about the old photos |

#### 📦 You just moved to a new part of town. First thing you do?

เพิ่งย้ายมาอยู่ย่านใหม่ สิ่งแรกที่คุณทำคือ?  
`drive-new-neighbourhood` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN motive: freedom | ร่วมปั่นจักรยานกับคนแปลกหน้าในทริปป๊อปอัป แล้วแยกไปตามใจ | Join strangers on a pop-up bike ride, then peel off wherever |
| BDMH motive: calm | ทัวร์เดินเล่นสบาย ๆ ในซอยเก่ากับเพื่อนบ้าน | An easy walking tour of the old lanes with neighbours |
| BDSN motive: discovery | เช้าแรกไปนั่งคาเฟ่ที่คนเยอะที่สุด ถามคนในร้านเรื่องย่านนี้ | First morning in the busiest café, quizzing the crowd about the area |
| BDSH motive: belonging | นั่งกินกับคนแปลกหน้าที่ร้านเก่าริมคลอง พอเที่ยงก็เหมือนครอบครัวเดียวกัน | Eating with strangers at an old canal shop, family by noon |
| BFMN motive: useful | ชวนแก๊งเดิมมาตั้งรันคลับให้คนในย่าน | Bring the old crew over to start a neighbourhood run club |
| BFMH motive: known | เต้นแอโรบิกตอนเช้ากับคนที่ลานวัดทุกวัน จนเขาจำชื่อคุณได้ | Morning aerobics with the temple crowd daily, until they know your name |
| BFSN motive: freedom | ชวนเพื่อนกลุ่มเดิมมานั่งคาเฟ่ในห้างใกล้บ้าน ไม่มีแผนอะไร | Inviting the same friends over to the nearest mall café, no plan |
| BFSH motive: calm | แก๊งเดิมแวะมากินมื้อเที่ยงช้า ๆ ที่ร้านริมถนนสุขสวัสดิ์ | The old gang over for slow lunch at Suk Sawat stalls |
| CDMN motive: discovery | ปั่นจักรยานคนเดียวสำรวจย่าน เริ่มจากตึกดีไซน์สวย ๆ | Exploring the area alone by bike, design buildings first |
| CDMH motive: belonging | เดินตลาดเก่าที่ไม่รู้จัก จนเจ้าของร้านรับคุณเป็นคนกันเอง | Wandering an unknown old market until a stall owner adopts you |
| CDSN motive: useful | เจอคาเฟ่เล็ก ๆ ตามสัญชาตญาณ แล้วอาสาออกแบบป้ายเมนูให้ | Finding a tiny café on a hunch, offering to design its menu |
| CDSH motive: known | ชามแรกที่ร้านก๋วยเตี๋ยวเก่าแก่ที่สุดในย่าน เจ้าของร้านถามเรื่องของคุณ | First bowl at the oldest noodle shop, the owner asking your story |
| CFMN motive: freedom | วิ่งตอนพระอาทิตย์ขึ้นเหมือนเดิม แค่ย้ายมาที่สวนบางแคภิรมย์ จังหวะของคุณเอง | The same sunrise run, now round Bang Khae Phirom Park, your pace |
| CFMH motive: calm | ยังเดินช้า ๆ ยามเช้าเหมือนเดิม แต่ตอนนี้ผ่านสวนเก่าย่านบางมด | Still your slow morning walk, now through Bang Mot's old orchards |
| CFSN motive: discovery | สมุดสเก็ตช์วันเสาร์เล่มเดิม ไปนั่งคาเฟ่ใกล้บ้าน ค่อย ๆ รู้จักถนนแถวนี้ | The same Saturday sketchbook, a nearby café, learning the streets |
| CFSH motive: belonging | ร้านก๋วยเตี๋ยวเช้าริมทุ่งนา ไม่ถึงวันศุกร์ก็กลายเป็นขาประจำ | A morning noodle shop by the rice fields, a regular by Friday |

#### 🎈 A party where you know one person. What makes it a good night?

ไปปาร์ตี้ที่รู้จักแค่คนเดียว แบบไหนถึงเป็นคืนที่ดี?  
`drive-party-one-friend` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN motive: calm | ปาร์ตี้ย้ายไปเดินเล่นสบาย ๆ ในสวนที่ไม่มีใครรู้จัก | The party drifting into a park nobody knows, an unhurried stroll |
| BDMH motive: discovery | ปาร์ตี้ที่ถนนพระอาทิตย์กลายเป็นทริปเดินเมืองเก่า คนแปลกหน้าเล่าเรื่องเก่าให้ฟัง | A Phra Athit party becoming an old-town walk, strangers telling stories |
| BDSN motive: belonging | คืนแรกที่ร้านดนตรีสีลมซอย 4 ทุกคนร้องเพลงด้วยกัน | First night at a Silom Soi 4 music bar, everyone singing |
| BDSH motive: useful | ช่วยเจ้าของงานตักข้าวต้มหม้อใหญ่ให้คนแปลกหน้า | Helping the host serve big pots of khao tom to strangers |
| BFMN motive: known | ปาร์ตี้จัดที่ RCA ที่ดีเจยังเรียกคุณขึ้นไปเต้นเหมือนเดิม | The party's at RCA, where the DJ still calls you to dance |
| BFMH motive: freedom | ลากทั้งปาร์ตี้ไปเดินกินสตรีทฟู้ดเส้นเดิม ไปทางไหนก็ได้ | Dragging the party out for the same street food walk, any direction |
| BFSN motive: calm | ทั้งแก๊งที่คาเฟ่สวนร้านโปรดย่านพร้อมพงษ์ เพลงเบา ๆ | The whole crowd at your favourite Phrom Phong garden café, soft music |
| BFSH motive: discovery | กินปูที่ร้านริมน้ำร้านโปรดของคุณ คนแปลกหน้าสอนเคล็ดลับแกะปู | Eating crab at your favourite riverside place, strangers teaching tricks |
| CDMN motive: belonging | ไปสำรวจสวนยามค่ำกับเพื่อนคนเดียวที่รู้จัก แล้วได้เข้าแก๊งของเขา | Exploring a night park with your one friend, then joining their crew |
| CDMH motive: useful | เดินไปส่งเพื่อนคนเดียวที่รู้จักกลับบ้าน ผ่านซอยเก่าแถวอิสรภาพที่คุณไม่คุ้น | Walking your one friend home down old Itsaraphap lanes you don't know |
| CDSN motive: known | คุยยาวที่ระเบียงกับคนที่เพิ่งเจอ ที่เข้าใจเพลย์ลิสต์ของคุณ | Balcony talk with someone you just met who gets your playlist |
| CDSH motive: freedom | แอบหนีไปกับเพื่อนคนเดียวที่รู้จัก ไปร้านข้างทางที่เพิ่งเห็น | Slipping off with your one friend to a stall you spotted |
| CFMN motive: calm | จัดใกล้สวนเบญจสิริ มีทางเดินเงียบ ๆ เส้นเดิมรอให้ออกไปสูดอากาศ | It's near Benjasiri, your same quiet walk ready when you need air |
| CFMH motive: discovery | เดินบางลำพูอีกรอบกับเพื่อนคนเดียวที่รู้จัก ได้รู้ว่าร้านเก่าของครอบครัวเขาอยู่ตรงไหน | Walking Bang Lamphu again with one friend, finding their family's old shop |
| CFSN motive: belonging | จัดที่คาเฟ่ประจำในอารีย์ เพื่อนคนเดียวที่รู้จักเก็บที่นั่งไว้ให้ | It's at your Ari café, your one friend saving your seat |
| CFSH motive: useful | อยู่ในครัวห้องแถวบ้านเจ้าของงานอีกตามเคย ช่วยตายายของเขาหั่นผักไปคุยไป | In the host's shophouse kitchen again, chopping and chatting with their grandparent |

#### 🧑‍🤝‍🧑 Your team gets a free afternoon out together. What do you push for?

ทีมได้บ่ายว่างออกไปเที่ยวด้วยกัน คุณอยากชวนไปไหน?  
`drive-team-afternoon` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN motive: discovery | พาทีมไปปีนผาจำลองที่สตูดิโอโบลเดอริง ครั้งแรกของทุกคน | A first team climbing session at a bouldering studio |
| BDMH motive: belonging | ทั้งทีมเดินสำรวจตลาดเก่าด้วยกัน กลับมาเป็นแก๊งเดียวกัน | The team exploring an old market together, coming back one crew |
| BDSN motive: useful | จองเวิร์กช็อปป๊อปอัปที่สามย่านมิตรทาวน์ ให้เพื่อนร่วมทีมได้ที่นั่งครบทุกคน | Booking a pop-up workshop at Samyan Mitrtown, seats for the whole team |
| BDSH motive: known | พาทีมไปร้านฮาลาลที่เพิ่งเจอ ทุกคนชมว่าคุณจมูกไวเรื่องของกิน | The team at a halal stall you just found, praising your nose |
| BFMN motive: freedom | แบดประจำสัปดาห์ของทีม เปิดคอร์ตไว้ ใครอยากตีก็มา | The team's weekly badminton, open court, whoever wants to play |
| BFMH motive: calm | ทีมเดินเลียบคลองช้า ๆ เส้นเดิมในหนองแขม | The team's same slow canal walk in Nong Khaem |
| BFSN motive: discovery | คาเฟ่โปรดของทีมที่สยามสแควร์ มีคนมาสอนลาเต้อาร์ต | The team's favourite Siam Square café, a guest teaching latte art |
| BFSH motive: belonging | ทุกคนเบียดกันกินข้าวบนม้านั่งตัวเดิมในตลาด เหมือนครอบครัว | Everyone squeezed onto the same market bench over lunch, like family |
| CDMN motive: useful | สำรวจทรู ดิจิทัล พาร์คก่อน แล้วพาเพื่อนร่วมงานสองคนที่ตามมาเดิน | Exploring True Digital Park first, then guiding the two who come |
| CDMH motive: known | เดินวัดยานนาวาครั้งแรก กับเพื่อนร่วมงานคนเดียวที่สนใจเรื่องของคุณจริง ๆ | First walk round Wat Yannawa with the one coworker who truly asks |
| CDSN motive: freedom | แอบแยกไปคาเฟ่แกลเลอรีที่เพิ่งเห็นคนเดียว แล้วค่อยตามทีมทีหลัง | Slipping off alone to a gallery café you spotted, team later |
| CDSH motive: calm | นั่งในสวนบ้านพิพิธภัณฑ์เงียบ ๆ ครั้งแรก กับเพื่อนร่วมงานหนึ่งคน | A first quiet hour in a house museum garden with one coworker |
| CFMN motive: discovery | สตูดิโอโยคะที่เดิม ลองสไตล์ใหม่กับเพื่อนร่วมงานหนึ่งคน | The same yoga studio, trying a different style with one coworker |
| CFMH motive: belonging | เดินเลียบคลองโอ่งอ่างเส้นเดิม กับเพื่อนร่วมงานสนิทสองคน | The same Khlong Ong Ang walk with your two closest coworkers |
| CFSN motive: useful | ที่นั่งประจำในคาเฟ่ ช่วยเพื่อนร่วมงานหนึ่งคนตั้งค่าแล็ปท็อป | Your seat at a café, helping one coworker set up their laptop |
| CFSH motive: known | ข้าวมันไก่มื้อเงียบ ๆ ร้านที่เจ้าของรู้จักชื่อเล่นคุณ | Quiet chicken rice where the owner knows your nickname |

#### 🎆 Looking back on a good year in Bangkok, what made it good?

มองย้อนไปปีที่ดีในกรุงเทพฯ อะไรทำให้มันดี?  
`drive-good-year` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN motive: belonging | คนแปลกหน้าจากคืนเต้นสตรีทแดนซ์ที่ลิโด้ คอนเน็คท์ ตอนนี้เหมือนคนในบ้าน | Strangers from Lido Connect dance nights who now feel like home |
| BDMH motive: useful | ออกสำรวจเส้นทางเมืองเก่า แล้วพาคนมาใหม่กลุ่มหนึ่งเดินตาม | Exploring old-town routes, then leading a group of newcomers along them |
| BDSN motive: known | ทุกคนรอฟังคุณเล่านิทรรศการที่ BACC ก่อนใคร ตอนนั่งจิบกาแฟ | Everyone asking for your first look at BACC shows over coffee |
| BDSH motive: freedom | ตอบตกลงทุกมื้อสตรีทฟู้ดที่ชวนกะทันหัน แก๊งไปไหนก็ไปด้วย | Saying yes to every random street food feast, wherever the gang wandered |
| BFMN motive: calm | ปั่นวันอาทิตย์แบบสบาย ๆ รอบสวนหลวง ร.9 กับแก๊งเดิม ไม่มีดราม่า | Steady Sunday rides round Suan Luang with the same crew, no drama |
| BFMH motive: discovery | เดินตลาดเดิมกับแก๊ง ได้สูตรอาหารเก่าเดือนละสูตร | Walking the same market with the crew, one old recipe a month |
| BFSN motive: belonging | คืนวันศุกร์กับโต๊ะประจำของคุณครบทุกคน ที่คาเฟ่ย่านทองหล่อ | Friday nights with your whole Regular Table at a Thonglor café |
| BFSH motive: useful | ทำอาหารเลี้ยงทั้งโต๊ะทุกเดือนที่ห้องแถวเดิมในตลิ่งชัน | Cooking monthly for the whole Table at the same Taling Chan shophouse |
| CDMN motive: known | คนที่เจอตอนเดินสวนคนเดียวครั้งแรก กลายเป็นเพื่อนที่เข้าใจคุณจริง ๆ | From a first solo park walk: a friend who truly gets you |
| CDMH motive: freedom | วันว่างคนเดียว เดินเลียบคลองเก่าเดือนละสายไม่ซ้ำ | Solo days wandering a different old canal each month |
| CDSN motive: calm | บ่ายเงียบ ๆ กับเพื่อนหนึ่งคน คาเฟ่ริมน้ำไม่ซ้ำร้าน | Quiet afternoons with one friend, a different riverside café each time |
| CDSH motive: discovery | ฟังเรื่องเล่ากุฎีจีนระหว่างมื้อเที่ยง กับคนที่เพิ่งรู้จักหนึ่งคน | Kudi Chin stories over lunch with one person you just met |
| CFMN motive: belonging | เพื่อนวิ่งสามคนหน้าเดิมที่สวนรมณีนาถ แก๊งเล็ก ๆ ของคุณ | Same three running friends at Romaneenat Park, your little crew |
| CFMH motive: useful | ทุกวันเสาร์เดินตลาดเงียบ ๆ กับเพื่อนบ้านสูงวัย ช่วยถือของให้ | Every Saturday a quiet market walk with your elderly neighbour, carrying bags |
| CFSN motive: known | ที่นั่งประจำในห้องสมุด TCDC พนักงานจำชื่อคุณและหนังสือที่ชอบได้ | Your seat at the TCDC library, staff knowing your name and books |
| CFSH motive: freedom | มื้อเที่ยงยาว ๆ คนเดียวทุกสัปดาห์ ที่ร้านริมคลองร้านเดิม | A long solo lunch every week at the same canal-side shop |

#### 🤝 You click with someone at a Table. What makes you want to meet them again?

คุยถูกคอกับใครสักคนที่โต๊ะ อะไรทำให้คุณอยากเจอเขาอีก?  
`drive-new-friend` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN motive: useful | ช่วยเขาตั้งตัวในคลาสสตรีทแดนซ์ครั้งแรกที่คนแน่นห้อง | Helping them through a packed first street dance class |
| BDMH motive: known | เขาจำเรื่องที่คุณเล่าได้ทุกเรื่อง จากทริปเดินริมคลองบางกอกใหญ่ครั้งแรกที่คนแน่น | Them remembering your stories from a crowded first Khlong Bangkok Yai walk |
| BDSN motive: freedom | นึกอยากไปก็ไป ดูดนตรีบนรูฟท็อปกับคนเยอะ ๆ อยู่จนดึก | On a whim, a rooftop gig with the crowd, staying late |
| BDSH motive: calm | มื้อเย็นที่ครึกครื้นแต่ไม่เร่ง ร้านริมน้ำที่ทั้งสองคนไม่เคยไป | A lively, unhurried dinner at a riverside place neither of you knows |
| BFMN motive: discovery | พาเขามารันคลับวันพฤหัสฯ ที่เดิม แล้วได้เรียนท่ายืดจากเขา | Bringing them to the same Thursday run club, then learning their stretch |
| BFMH motive: belonging | เขาเข้ากับแก๊งได้ทันที ตอนเดินตลาดวงศกรเส้นเดิม | Them fitting right into the gang's same Wongsakorn Market walk |
| BFSN motive: useful | เป็นเจ้าภาพคืนบอร์ดเกมประจำสัปดาห์ด้วยกัน ช่วยกันดูแลทุกคน | Co-hosting the weekly board games night, both looking after everyone |
| BFSH motive: known | ร้านริมทางลาดพร้าว 101 ป้า ๆ กับคนทั้งซอยเชียร์คุณสองคน | Lat Phrao 101 stalls, the aunties and whole soi cheering you two |
| CDMN motive: freedom | ไม่ต้องมีแผน แค่สองคนเดินเล่นในแคมปัสที่ไม่มีใครรู้จัก | No itinerary, just you two wandering a campus neither of you knows |
| CDMH motive: calm | เดินเงียบ ๆ ตอนพลบค่ำเลียบคลองที่ทั้งสองคนเพิ่งเจอ | A quiet dusk walk along a canal you both just found |
| CDSN motive: discovery | ดูหนังอินดี้ด้วยกันครั้งแรก แล้วได้ฟังเรื่องราวที่ไม่คาดคิดของเขา | You two at a first indie film, then their surprising backstory |
| CDSH motive: belonging | มื้อเที่ยงเงียบ ๆ ครั้งแรกที่ร้านเก่าของครอบครัวเขาในนางเลิ้ง | A first quiet lunch at their family's old shop in Nang Loeng |
| CFMN motive: useful | วิ่งเหยาะเส้นเดิมที่สวนเสรีไทยกันสองคน คุณคุมจังหวะให้เขารอบแรก | You two on your same Seri Thai jog, pacing their first lap |
| CFMH motive: known | เดินปากคลองตลาดเงียบ ๆ อีกครั้ง เขาสังเกตเห็นของเล็ก ๆ ที่คุณรัก | One quiet Pak Khlong Talat walk again, them noticing what you love |
| CFSN motive: freedom | มุมเดิมในคาเฟ่ดีไซน์ เขาก็นั่งได้เป็นชั่วโมงแบบไม่มีแผน | Your corner of a design café, them happy to sit for hours |
| CFSH motive: calm | มื้อเย็นสบาย ๆ ที่ห้องแถวร้านเดิม คุยกันช้า ๆ ง่าย ๆ | A calm dinner at the same old shophouse, slow easy talk |

#### 👵 Your grandparent wants a day out with you. What do you choose?

ตายายอยากออกไปเที่ยวกับคุณหนึ่งวัน คุณเลือกอะไร?  
`drive-grandparent-day` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN motive: known | ชวนลูกพี่ลูกน้องไปโบว์ลิ่งครั้งแรก ตายายเชียร์ชื่อคุณลั่น | Rounding up cousins for a first bowling game, your grandparent cheering you |
| BDMH motive: freedom | ทั้งครอบครัวเที่ยวสำรวจคลองบางพรม อยากแวะตรงไหนก็แวะ ไม่มีตารางเวลา | The whole family exploring Khlong Bang Phrom, stopping wherever, no schedule |
| BDSN motive: calm | มื้อเที่ยงสบาย ๆ กับครอบครัว ที่ร้านในห้างที่ใคร ๆ ก็โพสต์ | A calm family lunch at that mall spot everyone keeps posting |
| BDSH motive: discovery | มื้อเที่ยงอาหารทะเลริมชายฝั่งครั้งแรกของครอบครัว ตายายเล่าเรื่องนาเกลือ | Family's first seafood lunch on the coast, grandparent explaining salt fields |
| BFMN motive: belonging | เดินรอบสวนหลวง ร.9 กับทั้งครอบครัว เหมือนทุกวันหยุด | The family walk round Suan Luang Rama IX, together like every holiday |
| BFMH motive: useful | เดินตลาดเทเวศร์อีกรอบ ลูกพี่ลูกน้องช่วยถือต้นไม้ คุณเข็นรถเข็นให้ตายาย | Walking Thewet market again, cousins carrying plants, you pushing the wheelchair |
| BFSN motive: known | ร้านประจำของครอบครัวในห้าง พนักงานทักตายายด้วยชื่อ | The family's mall restaurant, staff greeting your grandparent by name |
| BFSH motive: freedom | ทุกคนสั่งอะไรก็ได้ตามใจ ที่ร้านข้าวในตลาดร้านเดิม | Everyone ordering whatever they like at the same market lunch spot |
| CDMN motive: calm | เดินช้า ๆ ในไอคอนสยามครั้งแรก ทางเรียบไม่มีบันได แค่สองคน | First slow, step-free stroll through ICONSIAM, just you two |
| CDMH motive: discovery | เดินสั้น ๆ รอบสวนกล้วยไม้ครั้งแรก ได้เรียนชื่อดอกไม้ไปด้วยกัน | A first short walk round the orchid farms, both learning flower names |
| CDSN motive: belonging | คาเฟ่ที่เพิ่งเจอ นั่งฟังเรื่องบ้านหลังแรกของครอบครัวในกรุงเทพฯ | A café you just found, hearing about the family's first Bangkok home |
| CDSH motive: useful | ร้านเก่าริมคลองที่เพิ่งเจอ สั่งอาหารนุ่ม ๆ ที่ตายายกินง่าย | An old canal shop you just found, ordering soft dishes for them |
| CFMN motive: known | เดินเช้าเส้นเดิมที่สวนจตุจักร แค่สองคน คนเดินสวนโบกมือทัก | The same Chatuchak Park morning walk, just you two, walkers waving hello |
| CFMH motive: freedom | เดินริมคลองเส้นเดิมของตายาย แค่สองคน ตามจังหวะของเขา | Their same canal-side walk, just you two, at their own pace |
| CFSN motive: calm | ที่นั่งประจำในคาเฟ่สงบ ๆ ในห้าง แอร์เย็น คุยกันได้ยาว ๆ | Your seat at a calm mall café, cool air, a long chat |
| CFSH motive: discovery | แค่สองคนที่ร้านประจำ ได้ฟังเรื่องวัยเด็กสมัยตลาดน้ำของตายายซะที | Just you two at your stall, finally hearing their boat-market childhood |

### Funny (30)

#### 🚆 BTS Siam, 6 pm. Three packed trains have left without you. What now?

บีทีเอสสยาม 6 โมงเย็น ปล่อยรถไฟแน่นเอี้ยดไปแล้ว 3 ขบวน เอาไงต่อ?  
`funny-bts-siam-6pm` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินไปสามย่านมิตรทาวน์กับคนแปลกหน้าสองคนจากชานชาลา ไปล่าป๊อปอัปกัน | Walk to Samyan Mitrtown with two platform strangers, hunting pop-ups |
| BDMH | ชวนคนแปลกหน้าสามคนบนชานชาลา เดินลัดเข้าซอยเก่าบ้านครัวด้วยกัน | Lead three platform strangers on foot into Ban Khrua's old lanes |
| BDSN | ไม่ไปแล้ว เรียกแก๊งมาหาแทน ที่คาเฟ่ของหวานที่ใคร ๆ ก็โพสต์ | Bring the gang to you: the dessert café everyone keeps posting |
| BDSH | ทักเพื่อนสองคน ไปร้านโจ๊กบรรทัดทองที่เพื่อนอีกคนเชียร์นักหนา | Text two friends: Banthat Thong, the jok stall a friend swears by |
| BFMN | จ๊อกไปสมทบแก๊งวิ่งประจำทุกพฤหัสที่วัน แบงค็อก มีคนถือน้ำเย็นมาเผื่อคุณแล้ว | Jog to the crew's weekly One Bangkok run. Someone's brought you water |
| BFMH | ไปเต้นแอโรบิกรอบเย็นที่สวนลุมพินี ป้า ๆ แถวหน้ากวักมือเรียกเหมือนทุกวัน | Join the crowd at Lumphini's evening aerobics. The aunties wave you in |
| BFSN | ทักแก๊งว่าไปโต๊ะเดิมที่สยามพารากอน รอชานชาลาโล่งค่อยกลับ | Text the gang: same Siam Paragon table till the platform clears |
| BFSH | แก๊งเดิมนั่งข้าวมันไก่ซอยรางน้ำ ส่งน้ำจิ้มขิงให้กันไปมา | The old crew at Soi Rangnam khao man gai, ginger sauce passing |
| CDMN | ใส่หูฟัง เดินสำรวจสกายวอล์กยาวไปถึงชิดลม | Headphones in, explore the skywalk all the way to Chit Lom |
| CDMH | เดินเล่นซอยริมคลองหลังบ้านจิม ทอมป์สัน อยากรู้ว่าทะลุไปไหน | Wander the canal lanes behind Jim Thompson House, curious where they go |
| CDSN | นั่งดูนิทรรศการเพิ่งเปิดที่หอศิลป์กรุงเทพฯ รอให้ชานชาลาได้หายใจก่อน | Sit with BACC's just-opened show till the platform breathes again |
| CDSH | นั่งกินก๋วยเตี๋ยวเรือคนเดียว ร้านไม่มีป้ายแถวสะพานหัวช้าง | Boat noodles alone at that Hua Chang shop with no signboard |
| CFMN | ลงหมอชิต วิ่งห้ารอบเดิมรอบสวนสมเด็จพระนางเจ้าสิริกิติ์ | Off at Mo Chit: same five laps of Queen Sirikit Park |
| CFMH | เดินเลียบคลองแสนแสบกลับบ้าน เหมือนทุกเย็นที่บีทีเอสแน่น | Walk the Saen Saep canal path home, like every packed BTS evening |
| CFSN | นั่งมุมประจำที่คาเฟ่ในสยามสแควร์ ค่อยลองบีทีเอสอีกทีตอนสองทุ่ม | Your corner seat at a Siam Square café. BTS again at 8 |
| CFSH | ก๋วยเตี๋ยวร้านเก่าสามย่าน ลุงยกชามมาวางให้โดยไม่ต้องสั่ง | Samyan noodles: the uncle sets your bowl down without asking |

#### 🛵 Your motorbike taxi's favourite shortcut ends somewhere neither of you knows. You…

ทางลัดสุดโปรดของพี่วินพามาโผล่ที่ไหนก็ไม่รู้ งงกันทั้งสองคน คุณ…  
`funny-motorbike-shortcut` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เห็นแฟชั่นไอส์แลนด์อยู่ลิบ ๆ เรียกเพื่อนมาเดินสำรวจด้วยกันเลย | Fashion Island on the horizon? Call friends over and explore |
| BDMH | โผล่มาตลาดเก่ามีนบุรี ปักหมุดส่งกลุ่ม แล้วชวนกันมาเดินสำรวจ | Min Buri's old market? Pin it to the group and explore together |
| BDSN | ฟลุกมาโผล่ช่างชุ่ย เรียกเพื่อนมานั่งคาเฟ่ที่เพิ่งเปิดสัปดาห์นี้ | Chang Chui, by luck. Call friends to whatever café opened this week |
| BDSH | เรียกแก๊งมากินก๋วยเตี๋ยวริมคลองบางบอน ร้านที่ไม่มีใครเคยได้ยินชื่อ | Summon the gang to Bang Bon canal noodles nobody's heard of |
| BFMN | ขอไปเกษตรฯ เลย แก๊งปั่นจักรยานวันอาทิตย์ยังนัดห้าโมงเย็นเหมือนเดิม | Kasetsart, please. The crew's Sunday ride still starts at five |
| BFMH | หัวเราะ แล้วขอไปสวนสันติชัยปราการ ตะกร้อประจำสัปดาห์ของแก๊งรออยู่ | Laugh, then off to Santichaiprakarn for the gang's weekly takraw |
| BFSN | ขอพี่วินเปลี่ยนไปคาเฟ่อารีย์ โต๊ะเดิมกับแก๊ง คืนนี้มีเรื่องเล่าแล้ว | Redirect to the same Ari café table. The gang gets tonight's story |
| BFSH | ขอไปตลาดวังหลังแทน ป้า ๆ ต้องขอฟังเรื่องนี้ระหว่างกินข้าวแน่ | Wang Lang Market, please. The aunties will want the story over lunch |
| CDMN | ลงเดินสำรวจ มจธ. บางมด ซะเลย | Hop off and explore the KMUTT Bang Mot campus on foot |
| CDMH | โผล่มาป่าชายเลนบางขุนเทียน เดินทางริมทะเลครั้งแรกซะเลย | The Bang Khun Thian mangroves? Walk the seaside path, a first |
| CDSN | คาเฟ่จิ๋วแถวอุดมสุขที่ยังไม่มีรีวิวสักอัน นั่งเล่นซะหน่อย | A tiny Udom Suk café with no reviews. Stay a while |
| CDSH | หลงมาเจอแผงส้มบางมด นั่งฟังเจ้าของเล่าเรื่องสวนเพลินเลย | Stumbled onto a Bang Mot orange stall. Stay for the orchard stories |
| CFMN | ขอบคุณพี่วิน แล้ววิ่ง 5 กิโลรอบเดิมริมคลองลาดพร้าว | Thank the rider, then your same 5 km Khlong Lat Phrao loop |
| CFMH | ขอลงที่คลองลัดมะยม เดินริมคลองเส้นเดิม โบกมือลาพี่วิน | Off at Khlong Lat Mayom, same canal walk, waving the rider off |
| CFSN | กลับไปคาเฟ่แถวโชคชัย 4 ที่นั่งเดิม ลาเต้เย็นแก้วเดิม | Back to the Chokchai 4 café, same seat, same iced latte |
| CFSH | ขอไปร้านก๋วยเตี๋ยวแถวบ้าน ชวนพี่วินนั่งกินด้วยกันสักชาม | Your neighbourhood noodle shop, and the rider stays for a bowl |

#### 🌧️ It starts pouring the second you step out of the office. Plan B?

ก้าวพ้นประตูออฟฟิศปุ๊บ ฝนเทลงมาปั๊บ แผนสำรองคือ?  
`funny-rain-leaving-office` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทั้งทีมวิ่งหลบเข้าเทอร์มินอล 21 ไล่สำรวจทุกชั้นทุกธีม | Dash the whole team into Terminal 21 and explore every themed floor |
| BDMH | แชร์ร่มกัน พาทีมเดินเล่นตลาดน้อยครั้งแรกกลางสายฝน | Share umbrellas, lead the team on a first Talat Noi wander |
| BDSN | ต้อนทีมเข้าเอ็มสเฟียร์ ไปหาคาเฟ่ที่เพิ่งเปิด | Herd the team into EmSphere for whatever café just opened |
| BDSH | ทั้งทีมเบียดใต้ผ้าใบผืนเดียว ร้านข้างทางที่ยังไม่มีใครเคยลอง | The whole team under one tarp at a stall nobody's tried |
| BFMN | ย้ายแบดคืนนี้เข้าในร่มเหมือนเคย คอร์ตของทีมไม่เปียกแน่ | Move badminton night indoors again. The team's court stays dry |
| BFMH | พับขากางเกง ทั้งทีมลุยน้ำไปตลาดบางแคเหมือนทุกหน้าฝน | Trousers rolled, the team wades to Bang Khae market like every monsoon |
| BFSN | โต๊ะเดิมของทีมที่ไอคอนสยาม ชาไทยไปเรื่อย ๆ จนฝนซา | The team's same ICONSIAM table, Thai tea till the rain softens |
| BFSH | ยกทีมไปร้านก๋วยเตี๋ยวเก่าแถวอารีย์ ป้ารู้เมนูทุกคนอยู่แล้ว | Everyone to the old Ari noodle shop. Auntie already knows |
| CDMN | ชวนเพื่อนร่วมงานหนึ่งคนไปเดินสำรวจสถานีกลางกรุงเทพอภิวัฒน์ หลบฝนใต้หลังคาใหญ่ | Explore Krung Thep Aphiwat with one coworker, dry under its huge roof |
| CDMH | ใส่เสื้อกันฝน เดินตลาดเทเวศร์ครั้งแรก กลิ่นมะลิลอยมากับสายฝน | Poncho on, a first Thewet flower market wander, jasmine in the rain |
| CDSN | หลบเข้าห้องสมุด TCDC หยิบหนังสือดีไซน์สุ่ม ๆ มาสักเล่ม | Duck into the TCDC library with a random design book |
| CDSH | หลบฝนที่ร้านฮาลาลริมน้ำที่เพิ่งเห็น ซอยเจริญกรุง 103 | Shelter at a halal riverside stall you just spotted, Charoen Krung 103 |
| CFMN | เดินวนในซีคอนสแควร์เหมือนทุกที มือถือน้ำเต้าหู้อุ่น ๆ | Indoor laps of Seacon Square as always, warm soy milk in hand |
| CFMH | เสื้อกันฝนตัวเก่า เดินกลับบ้านริมคลองโอ่งอ่างเส้นเดิม | The same old poncho, the same walk home along Khlong Ong Ang |
| CFSN | คาเฟ่ล็อบบี้ตึกในสาทร ที่นั่งเดิม ฟังเสียงฝนเป็นเพลงประกอบ | Your Sathon lobby café, same seat, rain as background music |
| CFSH | ก๋วยเตี๋ยวนางเลิ้งกับเพื่อนร่วมงานหนึ่งคน ป้ารินชาให้ก่อนนั่งเสมอ | Nang Loeng noodles with one coworker. The auntie pours your tea first |

#### 📍 Your ride app dropped you across a 10-lane road from where your Table is waiting…

แอปเรียกรถปักหมุดพลาด ส่งคุณลงอีกฝั่งของถนน 10 เลน ส่วนโต๊ะของคุณรออยู่ฝั่งโน้น…  
`funny-grab-wrong-pin` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินตามฝูงคนแปลกหน้าข้ามสกายวอล์กแถวเมเจอร์ รัชโยธิน คุยกันไปตลอดทาง | Follow a crowd of strangers over the Ratchayothin skywalk, chatting |
| BDMH | ปีนสะพานลอยไปกับคนแปลกหน้า ทะลุเข้าตลาดนัดเลียบด่วนพอดี | Climb the footbridge with strangers into the Liab Duan night market |
| BDSN | ไม่ข้ามแล้ว ชวนทั้งโต๊ะมาคาเฟ่ไหนก็ได้ฝั่งนี้แทน | Invite the whole Table to whatever café is on your side |
| BDSH | เห็นร้านก๋วยเตี๋ยวคนแน่นฝั่งนี้ เลยย้ายทั้งโต๊ะมาหาแทน | Spotted a packed noodle stall over here. The Table moves to you |
| BFMN | วิ่งขึ้นสะพานลอยเหมือนทุกที ทั้งโต๊ะโบกมือเรียกอยู่ฝั่งโน้น | Run up the footbridge stairs as always, the whole Table waving |
| BFMH | เพื่อนร่วมโต๊ะเดินข้ามมารับไปร้านกลางคืนที่ตลาดพลูอีกตามเคย | Table friends walk over, fetch you to Talat Phlu's night stalls again |
| BFSN | แชตบอกทั้งโต๊ะว่ามาฝั่งนี้เถอะ คาเฟ่ร้านเดิมก็อยู่ฝั่งนี้พอดี | Text the whole Table: the same café is on this side anyway |
| BFSH | ตลาดปัฐวิกรณ์อยู่ฝั่งคุณพอดี ทั้งโต๊ะเลยมาเจอที่แผงประจำ | Pattavikorn is on your side. The Table meets you at your stall |
| CDMN | เดินข้ามสะพานลอยที่ไม่เคยขึ้น ดูเครื่องบินร่อนลงดอนเมือง | Walk a footbridge you haven't tried, planes landing at Don Mueang |
| CDMH | เดินเลียบคลองที่ไม่รู้จัก ไปจนเจอสะพานกลับรถ | Follow a canal you don't know to the next U-turn bridge |
| CDSN | แวะคาเฟ่สุ่ม ๆ ฝั่งนี้ แล้วพี่ รปภ. ใจดีพาเดินข้ามถนน | A random café on this side, then the guard walks you across |
| CDSH | หลงมาเจอแผงในตลาดสะพานใหม่ แม่ค้าชี้ทางข้ามให้ | Stumbled on a Saphan Mai Market stall. The vendor points the way |
| CFMN | ขึ้นลงสะพานลอยคนเดียวสองรอบตามเคย แล้วค่อยไปสมทบโต๊ะ | Climb the footbridge twice alone, as always, then join the Table |
| CFMH | เดินอ้อมไปสะพานลอยข้างตลาดเก่าที่ใช้ประจำ | Walk round to the old market footbridge you always use |
| CFSN | คาเฟ่เดิม ที่นั่งเดิมแถวไบเทค ให้โต๊ะมาหาคุณแทน | Same café, same seat near BITEC. The Table comes to you |
| CFSH | ข้าวมันไก่ฝั่งนี้ ลุงรู้อยู่แล้วว่าคุณสั่งอะไร | Khao man gai on your side. The uncle already knows the order |

#### ⛴️ Wrong boat: the Chao Phraya Express just sailed past your pier. Where do you get off?

ขึ้นเรือด่วนเจ้าพระยาผิดลำ เรือแล่นผ่านท่าที่จะลงไปหน้าตาเฉย จะลงท่าไหนแทน?  
`funny-boat-missed-pier` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ลงท่าคลองสาน แก๊งเดินสำรวจคาเฟ่ถนนเจริญนครกันเต็มที่ | Off at Khlong San: the gang explores Charoen Nakhon's cafés on foot |
| BDMH | ลงท่าพระปิ่นเกล้า พาแก๊งไปสำรวจพิพิธภัณฑ์ศิริราช | Phra Pin Klao pier: lead the gang to explore the Siriraj museums |
| BDSN | นั่งยาวไปท่าสี่พระยา แก๊งลองคาเฟ่ที่เพิ่งเปิดร้านไหนก็ได้ | Stay on to Si Phraya, the gang tries whichever café just opened |
| BDSH | ข้ามฟากกับแก๊งไปหาร้านริมน้ำฝั่งวัดอรุณที่ยังไม่มีใครรู้จัก | Cross with the gang to a Wat Arun riverside lunch nobody knows |
| BFMN | ลงพระปิ่นเกล้า ไปปั่นจักรยานริมน้ำกับแก๊งอีกรอบ | Off at Phra Pin Klao for the crew's riverside cycle again |
| BFMH | ลงท่าเตียนก็ได้ เดินเส้นเดิมกับแก๊งผ่านร้านปลาแห้ง | Tha Tien it is: the gang's same walk past the dried-fish shops |
| BFSN | นั่งยาวไปเอเชียทีค โต๊ะริมน้ำตัวเดิมของแก๊ง แผนใหม่ทั้งหมด | Stay on to Asiatique. The gang's same riverside table, plan rewritten |
| BFSH | ย้อนกลับไปท่าราชวงศ์ ร้านโจ๊กประจำของแก๊งในเยาวราช | Back to Ratchawong: the gang's congee stall in Yaowarat |
| CDMN | ลงท่าสี่พระยากับเพื่อนหนึ่งคน เดินสำรวจแกลเลอรีย่านเจริญกรุง | Off at Si Phraya with one friend, exploring Charoenkrung's galleries |
| CDMH | ลงท่าสะพานพุทธ เดินเข้าซอยกุฎีจีนเป็นครั้งแรก | Off at Memorial Bridge, a first walk into Kudi Chin's lanes |
| CDSN | ลงท่าพระอาทิตย์กับเพื่อนหนึ่งคน ไปคาเฟ่ที่อยากลองมานาน | Phra Arthit with one friend, and a café you'd meant to try |
| CDSH | ลงท่าราชินีกันสองคน กินร้านห้องแถวเก่าที่เพื่อนอีกคนเชียร์ไว้ | Rajinee pier, two of you, the shophouse lunch a friend swears by |
| CFMN | เปลี่ยนแผน ไปเดินเร็วริมน้ำถนนเจริญนครรอบเดิม | Power-walk the same Charoen Nakhon riverside loop instead |
| CFMH | ลงท่าเทเวศร์ เดินริมคลองกลับบ้านเส้นเดิม ผ่านตลาดดอกไม้ | Off at Thewet, the same canal walk home past the flowers |
| CFSN | ลงท่ามหาราช มุมประจำในคาเฟ่ วิวแม่น้ำ | Off at Tha Maharaj: your corner café seat, river view |
| CFSH | ลงท่าวังหลัง ป้าตักก๋วยเตี๋ยวใส่ชามรอแล้ว | Off at Wang Lang, the auntie already ladling your noodles |

#### 🌊 Twenty minutes of rain and your soi is now a small canal. The family looks at you:

ฝนตกแค่ 20 นาที ซอยหน้าบ้านกลายเป็นคลองย่อม ๆ ทั้งบ้านหันมามองคุณ:  
`funny-flooded-soi` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ลุยน้ำพาลูกพี่ลูกน้องไปเดินไบเทค มีงานอะไรก็สำรวจงานนั้น | Wade out with the cousins to explore whatever's on at BITEC |
| BDMH | ใส่รองเท้าแตะ พาทั้งบ้านไปสำรวจทุ่งนาคลองสามวาตอนน้ำเต็มทุ่ง | Flip-flops on, lead the family to explore Khlong Sam Wa's fields |
| BDSN | ยกครอบครัวไปเดอะมอลล์ บางกะปิ ลองร้านที่ยังไม่มีใครเคยกิน | Everyone to The Mall Bang Kapi: a restaurant nobody's tried yet |
| BDSH | ลุยน้ำพาทั้งบ้านไปร้านก๋วยเตี๋ยวริมคลอง ร้านที่บ้านข้าง ๆ แนะนำมา | Splash the family to canal noodles, a tip from next door |
| BFMN | ฟุตซอลวันอาทิตย์กับพี่น้องยังเตะตามนัด ลุยน้ำหัวเราะกันเหมือนทุกที | The siblings' Sunday futsal goes ahead, everyone splashing and laughing as always |
| BFMH | เหมือนทุกหน้าฝน เรือลำเก่าของบ้านออกโรง พายกันไปตลาด | Like every rainy season, the old family boat paddles everyone to market |
| BFSN | สุกี้ทั้งบ้านที่โต๊ะเดิมในพาราไดซ์ พาร์ค นั่งรอตัวแห้ง | Family hot pot at the same Paradise Park table, drying off |
| BFSH | ทั้งบ้านไปร้านก๋วยเตี๋ยวโชคชัย 4 เจ้าของร้านยื่นผ้าเช็ดตัวให้ตามเคย | Everyone to the Chokchai 4 noodle shop. The owner lends towels again |
| CDMN | ชวนพี่น้องหนึ่งคนไปสำรวจทางเดินริมคลองลาดพร้าว กางร่มคันเดียวกัน | Explore the Khlong Lat Phrao path with one sibling, sharing one umbrella |
| CDMH | ใส่บู๊ต ชวนพี่น้องหนึ่งคนไปสำรวจทุ่งนาคลองสามวา | Boots on, explore Khlong Sam Wa's rice fields with one sibling |
| CDSN | แอบหนีไปกับลูกพี่ลูกน้องหนึ่งคน ไปคาเฟ่ที่เพื่อนเชียร์นักหนา | Slip off with one cousin to a café a friend swears by |
| CDSH | นั่งชานบ้านกับตายาย ฟังเรื่องน้ำท่วมสมัยก่อนที่ไม่เคยได้ยิน | Porch time with your grandparent, hearing flood stories for the first time |
| CFMN | บู๊ตยาง เดินเร็วไปบีทีเอสอ่อนนุช เหมือนทุกครั้งที่น้ำท่วม | Rubber boots, brisk walk to BTS On Nut, same as every flood |
| CFMH | บู๊ตคู่เก่า เดินเงียบ ๆ ไปตลาดหัวตะเข้เส้นเดิม | The old boots, the same quiet walk to Hua Takhe market |
| CFSN | ที่นั่งริมหน้าต่างตัวโปรด เพลย์ลิสต์เดิม นั่งดูซอยกลายเป็นคลอง | Favourite window seat, same playlist, watching the soi become a canal |
| CFSH | นั่งหน้าบ้านในตลาดพลูกับพ่อแม่ คุยกับเพื่อนบ้านเหมือนทุกที | Front step in Talat Phlu with your parents, neighbours chatting as ever |

#### 🚕 Taxi on Sukhumvit with coworkers. The meter is running, the car isn't. 15 minutes so far. What now?

นั่งแท็กซี่บนสุขุมวิทกับเพื่อนร่วมงาน มิเตอร์วิ่ง แต่รถไม่วิ่ง ผ่านไป 15 นาทีแล้ว ทำไงดี?  
`funny-traffic-sukhumvit` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | จ่ายค่ารถ ขอบคุณพี่คนขับ แล้วพาทีมเดินไปสำรวจเอ็มสเฟียร์ | Pay, thank the driver, then walk the team to explore EmSphere |
| BDMH | ลงจากรถ พาทีมเดินลัดชุมชนริมคลองอ่อนนุชเป็นครั้งแรก | Lead the team on foot through On Nut's canal lanes, a first |
| BDSN | ลงที่เอกมัยกับทีม ไปรูฟท็อปที่ใคร ๆ ก็โพสต์ | Out at Ekkamai with the team: the rooftop everyone keeps posting |
| BDSH | ลงกันหมด ไปนั่งเก้าอี้พลาสติกร้านข้างทางที่เพื่อนเชียร์นักหนา | Everyone out, onto plastic stools at a stall a friend swears by |
| BFMN | ลงที่สวนเบญจสิริ วิ่งรอบสวนกับทีมอีกตามเคย | Hop out at Benjasiri Park for the team's laps again |
| BFMH | ทีมเดินลัดผ่านตลาดคลองเตยทุกวันศุกร์ วันนี้ก็เหมือนเดิม | The team's same Friday detour on foot through Khlong Toei Market |
| BFSN | ลงที่ทองหล่อ โต๊ะเดิมของทีมที่เดอะ คอมมอนส์ | Out at Thonglor: the team's same table at The Commons |
| BFSH | นั่งยาวไปอุดมสุข โต๊ะสตรีทฟู้ดเดิมของทีม | Stay on to Udom Suk, the team's same street food table |
| CDMN | แอบลงคนเดียว เดินกลับบ้านบนสกายวอล์กเบญจกิติเป็นครั้งแรก | Slip out alone, first time walking home over the Benjakitti skywalk |
| CDMH | แอบลงคนเดียว ไปเดินสำรวจลานวัดธรรมมงคล สุขุมวิท 101 | Slip out alone to explore Wat Thammamongkhon's grounds off Soi 101 |
| CDSN | ลงไปนั่งรอคนเดียวที่คาเฟ่ในทรู ดิจิทัล พาร์ค ร้านที่ไม่เคยเข้า | Wait it out alone at a True Digital Park café, a first |
| CDSH | ลงคนเดียวที่ร้านกาแฟห้องแถวเก่าแถวบางนา ได้แวะสักที | Out alone at an old Bang Na shophouse coffee stop, finally |
| CFMN | ลงจากรถ วิ่งเหยาะ ๆ 2 กิโลสุดท้ายกลับบ้านเหมือนทุกที | Hop out and jog the last 2 km home, as always |
| CFMH | ลงเดินกลับบ้านคนเดียวผ่านซอยเก่าคลองเตย เพื่อนบ้านโบกมือทักเหมือนทุกที | Walk home alone through old Khlong Toei lanes, neighbours waving as always |
| CFSN | นั่งต่อเงียบ ๆ เพลย์ลิสต์เดิม ให้มิเตอร์เป็นเครื่องเคาะจังหวะ | Stay put, same playlist, the meter ticking along like percussion |
| CFSH | ลงที่ร้านก๋วยเตี๋ยวพระโขนง ร้านที่เก็บเก้าอี้ตัวเดิมไว้ให้ | Hop out at the Phra Khanong noodle shop that saves your stool |

#### ☂️ You left your umbrella at the café again, the third this month. You…

ลืมร่มไว้ที่คาเฟ่อีกแล้ว เดือนนี้คันที่สาม คุณ…  
`funny-umbrella-forgot` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนเพื่อนตระเวนคาเฟ่อารีย์สามร้าน ร่มผูกติดกระเป๋าไว้เลย | Explore three Ari cafés with friends, umbrella strapped to your bag |
| BDMH | พาเพื่อนบุกสำเพ็งครั้งแรก ตามล่าร่มทรงโบราณ | Lead friends on a first Sampeng Lane hunt for old-style umbrellas |
| BDSN | กลับไปเอาร่มกับเพื่อน แล้วแวะคาเฟ่แกลเลอรีข้าง ๆ ที่เพิ่งเปิด | Back with friends, then the gallery café that just opened next door |
| BDSH | ไปตลาดบางกะปิกับเพื่อน ซื้อร่ม แล้วต่อด้วยร้านที่ยังไม่มีใครรู้จัก | Bang Kapi market with friends: umbrellas, then a stall nobody knows |
| BFMN | ไปวิ่งกับกลุ่มวิ่งเดิมที่สวนเสรีไทย เพื่อนยื่นหมวกแก๊ปให้ใส่ | The same Seri Thai Park run club, a friend lending a cap |
| BFMH | แก๊งเดินเลียบคลองภาษีเจริญตามนัด เพื่อนดึงคุณเข้ามาใต้ร่ม | The gang's usual Khlong Phasi Charoen walk, friends pulling you under theirs |
| BFSN | มื้อเที่ยงที่คาเฟ่เดิมริมช่องนนทรีกับแก๊ง มีคนพกร่มสำรองมาให้ | The gang's same café lunch by Chong Nonsi. Someone brings a spare |
| BFSH | ตลาดบางแค ป้า ๆ เก็บร่มไว้ให้ครบสามคัน แถมขนมอีกถุง | Bang Khae market: the aunties kept all three, plus a snack |
| CDMN | ซื้อคันใหม่สีสดจากแผงเพิ่งเปิดในสยามสแควร์ เดินกลับบ้านแบบมีสไตล์ | A bright one from a new Siam Square stall, home in style |
| CDMH | เดินสำรวจร้านเก่าถนนทรงวาด หาร่มทำมือคันแข็งแรง | Explore old Song Wat shops for a sturdy umbrella made by hand |
| CDSN | นั่งคาเฟ่ที่เพิ่งเจอ ผูกร่มไว้กับข้อมือเลย | Sit in a café you just found, umbrella tied to your wrist |
| CDSH | นั่งรอฝนซาที่ร้านกาแฟไม่มีป้าย | Wait out the rain at a coffee stall with no signboard |
| CFMN | วิ่งกลับไปเอาเหมือนทุกที บาริสต้าแถมคุกกี้ให้ชิ้นนึง | Jog back for it as always, and the barista adds a cookie |
| CFMH | เดินย้อนเลียบคลองบางกอกใหญ่ เจ้าของร้านโบกร่มรออยู่หน้าประตู | Walk back along Khlong Bangkok Yai. The owner waves it already |
| CFSN | คาเฟ่ประจำจำได้ มีชั้นติดชื่อคุณ ร่มวางเรียงสามคัน | The café remembers: a shelf with your name, three umbrellas on it |
| CFSH | ร้านกาแฟในตลาดพลูยังเก็บไว้ให้ วางคู่กับอีกสองคัน | Talat Phlu's coffee shop still has it, next to the other two |

#### 🥵 38°C, and the weather app says "feels like 46". The afternoon plan?

38 องศา แอปพยากรณ์อากาศบอก "รู้สึกเหมือน 46" บ่ายนี้ไปไหนดี?  
`funny-hottest-day` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | พาเพื่อนเดินชมแกลเลอรีแอร์เย็นใน MOCA ครั้งแรกของทุกคน | Lead friends through MOCA's cool galleries, a first for everyone |
| BDMH | พาเพื่อนเดินซอยร่มรื่นริมคลองบางกอกน้อยเป็นครั้งแรก | Lead friends on a first walk down shady Khlong Bangkok Noi lanes |
| BDSN | จองตั๋วทั้งแก๊ง หนังเรื่องไหนก็ได้ แบ่งป๊อปคอร์นถังใหญ่กัน | Book the whole gang into whatever film's on, sharing one huge popcorn |
| BDSH | ชวนเพื่อนไปตามหาร้านอาหารทะเลรับลมที่บางขุนเทียน | Take friends hunting for seafood by the Bang Khun Thian sea breeze |
| BFMN | กลับไปว่ายน้ำกับแก๊งที่สระศูนย์เยาวชนไทย-ญี่ปุ่นเหมือนเดิม | Back to the gang's swim at the Thai-Japanese Sports Centre pool |
| BFMH | เหมือนทุกบ่ายที่ร้อนจัด แก๊งพายเรือในคลองลัดมะยมที่ร่มรื่น | Like every hot afternoon, the gang paddles the shady Lat Mayom canals |
| BFSN | แก๊งเดินเอ็มควอเทียร์รอบเดิม แอร์เย็น ของหวานจานใหญ่แบ่งกันกิน | The gang's same EmQuartier loop, cool air, one big dessert shared |
| BFSH | ขาประจำกลุ่มเดิมใต้พัดลมตลาดวังหลัง น้ำแข็งไสคนละถ้วย | The same crowd under Wang Lang Market's fans, shaved ice all round |
| CDMN | ได้ไปเดินโถงแอร์เย็นของวัน แบงค็อกสักที ลากเพื่อนไปหนึ่งคน | Finally wander One Bangkok's cool halls, one friend in tow |
| CDMH | ชวนเพื่อนหนึ่งคนไปสำรวจโถงหินอ่อนเย็น ๆ ของวัดเบญจมบพิตร | With one friend, explore the cool marble halls of Wat Benchamabophit |
| CDSN | เพื่อนหนึ่งคน กาแฟเย็นหนึ่งแก้ว คาเฟ่ที่เพิ่งเจอเพราะแอร์เย็นสุด | One friend, iced coffee, a café just found for its air con |
| CDSH | ได้ไปนั่งคาเฟ่ห้องแถวเก่าในตลาดน้อยกับเพื่อนสักที เปิดพัดลมเบา ๆ | An old Talat Noi shophouse café with one friend, fan on, finally |
| CFMN | เลิกวิ่งวันนี้ ไปว่ายน้ำเงียบ ๆ เลนเดิมเหมือนทุกที | Swap the run for a quiet swim, same lane as always |
| CFMH | สวนหลวง ร.9 กับเพื่อนหนึ่งคน เดินจากร่มไม้หนึ่งไปอีกร่ม รอบเดิมช้า ๆ | Suan Luang Rama IX with one friend, shade to shade, same loop |
| CFSN | มุมเย็นมุมเดิมในศูนย์อาหารแฟชั่นไอส์แลนด์ กางสมุดสเกตช์ | The same cold corner of Fashion Island's food court, sketchbook out |
| CFSH | เพื่อนเก่าหนึ่งคน พัดลมร้านก๋วยเตี๋ยว ชาเย็นแก้วแล้วแก้วเล่า | One old friend, the noodle shop fan, iced tea on repeat |

#### 🚄 You reached the Airport Rail Link two whole hours early to see a friend off. Now what?

มาถึงแอร์พอร์ต เรล ลิงก์ก่อนเวลาตั้งสองชั่วโมง เพื่อไปส่งเพื่อนขึ้นเครื่อง ทำอะไรดี?  
`funny-airport-link-early` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ลงที่ลาดกระบัง พาแก๊งเดินสำรวจ สจล. | Hop off at Lat Krabang, the crew exploring the KMITL campus |
| BDMH | พาแก๊งไปตลาดหัวตะเข้ ครั้งแรกของทุกคน | Lead the crew to Hua Takhe old market, a first for everyone |
| BDSN | แวะหัวหมากกับแก๊ง ลองคาเฟ่ที่ยังไม่มีใครเคยไป | Stop the crew at Hua Mak for a café nobody's tried yet |
| BDSH | แก๊งได้กินก๋วยเตี๋ยวริมคลองข้างวัดลาดบัวขาวเป็นครั้งแรก | The crew's first canal noodles by Wat Lat Bua Khao |
| BFMN | เดินเร็วรอบอารีย์เส้นเดิมกับแก๊ง ออกจากพญาไทก่อนเพื่อนขึ้นเครื่อง | Power-walk the crew's same Ari loop from Phaya Thai before boarding |
| BFMH | ธรรมเนียมแก๊งก่อนไปส่งที่สนามบิน เดินหาข้าวเช้าในตลาดสะพานควาย | The crew's pre-airport ritual: breakfast walk through Saphan Khwai market |
| BFSN | โต๊ะส่งเพื่อนตัวเดิมที่คาเฟ่แถวมักกะสัน คุยกันยาวสองชั่วโมง | The gang's same send-off table at a Makkasan café, two hours talking |
| BFSH | โจ๊กแถวสถานีมักกะสันกับแก๊ง เหมือนทุกครั้งที่ไปส่งใคร | The crew's jok near Makkasan station, same as every send-off |
| CDMN | แค่คุณกับเพื่อนที่จะบิน เดินสำรวจลานโล่ง ๆ ของราชมังคลา | Just you and the departing friend, exploring Rajamangala's empty concourse |
| CDMH | แค่สองคน เดินผ่านบ้านริมคลองสะพานสูงเป็นครั้งแรก | Just you two, a first walk past Saphan Sung's canal homes |
| CDSN | ลงราชปรารภ ไปคาเฟ่เงียบ ๆ ที่อยากลองมานาน แค่สองคน | Ratchaprarop stop: a quiet café you've meant to try, just you two |
| CDSH | มื้อเช้ามื้อสุดท้ายด้วยกัน ที่ห้องแถวแถวมักกะสันที่เพิ่งเห็น | One last breakfast together at a Makkasan shophouse you spotted |
| CFMN | เดินวนสกายวอล์กพญาไทรอบเดิมกับเพื่อนเก่า ก่อนเพื่อนขึ้นเครื่อง | Same Phaya Thai skywalk laps with your old friend, before boarding |
| CFMH | แค่สองคน เดินริมคลองลาดกระบังอีกรอบก่อนเที่ยวบิน | Just you two: Lat Krabang's canal walk again before the flight |
| CFSN | สองที่นั่งในคาเฟ่เดิมที่สถานีพญาไท เหมือนทุกครั้งที่มีใครบิน | Two seats at the same Phaya Thai station café, like every flight |
| CFSH | ข้าวมันไก่ร้านเก่าประตูน้ำกับเพื่อน ยังอร่อยที่สุดเหมือนเดิม | Khao man gai at the Pratunam shop with them, still the best |

#### 🚇 Glued to your phone, you rode the MRT five stops the wrong way. You…

มัวแต่ไถมือถือ นั่งเอ็มอาร์ทีเลยไปผิดทางตั้งห้าสถานี คุณ…  
`funny-mrt-wrong-direction` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ลงสถานีคลองเตย เรียกเพื่อนสองคนมาเดินสำรวจสกายวอล์กเบญจกิติ | Off at Khlong Toei: call two friends, explore the Benjakitti skywalk |
| BDMH | ลงอิสรภาพ ทักเพื่อนมาเดินสำรวจซอยริมคลองบางกอกใหญ่ | Off at Itsaraphap, text friends to explore the Khlong Bangkok Yai lanes |
| BDSN | ลงลาดพร้าว ชวนเพื่อนไปคาเฟ่เปิดเช้าที่ใคร ๆ ก็โพสต์ | Lat Phrao stop: friends, and the early café everyone keeps posting |
| BDSH | ลงวัดมังกร ชวนเพื่อนมากินข้าวเช้าร้านในเยาวราชที่ยังไม่มีใครเคยลอง | Off at Wat Mangkon, invite friends to a Yaowarat breakfast nobody's tried |
| BFMN | หัวเราะ แล้วลงสวนจตุจักร ไปวิ่งเช้ากับแก๊งรอบเดิม | Laugh, hop off at Chatuchak Park for the crew's same morning run |
| BFMH | ลงสนามไชย เดินเส้นเดิมกับแก๊งในสวนสราญรมย์ | Sanam Chai: the gang's same walk through Saranrom Park |
| BFSN | ลงสามย่าน โต๊ะเดิมของแก๊งที่สามย่านมิตรทาวน์ | Off at Sam Yan: the gang's same table at Samyan Mitrtown |
| BFSH | ลงอิสรภาพก็ได้ ไปกินข้าวเช้าวันเสาร์กับแก๊งที่กุฎีจีนตามเคย | Itsaraphap it is: the gang's Saturday breakfast in Kudi Chin again |
| CDMN | ลงบางยี่ขัน เดินดูคาเฟ่ริมน้ำแถวนั้น อยากรู้ว่ามีอะไรบ้าง | Hop off at Bang Yi Khan and wander its riverside cafés, curious |
| CDMH | ลงบางขุนนนท์ เดินสำรวจซอยริมคลอง | Off at Bang Khun Non to explore its canal lanes on foot |
| CDSN | ลงศูนย์วัฒนธรรม ไปคาเฟ่แถวรัชดาที่เล็งไว้ | Off at Thailand Cultural Centre for a Ratchada café you'd spotted |
| CDSH | ลงบางโพ ได้กินร้านก๋วยเตี๋ยวเก่าบนถนนค้าไม้สักที | Off at Bang Pho for that old woodworking-street noodle shop, finally |
| CFMN | ลงลุมพินี วิ่งรอบสระเส้นเดิม แค่ช้ากว่าเดิมหน่อย | Off at Lumphini for the same lake loop, just later |
| CFMH | ลงสามยอด เดินย่านเก่าเส้นเดิม แค่อ้อมหน่อย | Off at Sam Yot, the same old-town walk the long way round |
| CFSN | นั่งกลับ เพลย์ลิสต์เดิม ที่นั่งเดิมในคาเฟ่แถวห้วยขวาง | Ride back, same playlist, same seat at the café by Huai Khwang |
| CFSH | ลงวัดมังกร ไปร้านติ่มซำที่รู้ว่าคุณสั่งอะไร | Wat Mangkon stop: dim sum at the shop that knows your order |

#### 💦 April. A water gun soaks you on the way to a work meeting. You…

เดือนเมษา โดนปืนฉีดน้ำสาดเปียกทั้งตัวระหว่างไปประชุมงาน คุณ…  
`funny-songkran-splash` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | เปียกแล้วก็เปียกไป พาทีมไปเล่นน้ำข้าวสารครั้งแรกหลังเลิกงาน | Soaked anyway: lead the team to its first Khao San water fight |
| BDMH | คว้าขันมาใบนึง พาทีมเดินเล่นสงกรานต์รอบถนนพระอาทิตย์ครั้งแรก | Grab a bowl, lead the team's first Songkran walk round Phra Athit |
| BDSN | ย้ายประชุมไปคาเฟ่ในเอ็มควอเทียร์ที่ยังไม่มีใครเคยไป มีผ้าเช็ดตัวแจกทุกคน | Move the meeting to an EmQuartier café nobody's tried, towels for everyone |
| BDSH | ทั้งทีมไปกินมื้อเที่ยงร้านในนางเลิ้งที่ยังไม่มีใครรู้จัก | The whole team lunches at a Nang Loeng shop nobody knows |
| BFMN | หัวเราะไป คืนนี้มีปาร์ตี้เต้นสงกรานต์ประจำปีของทีมที่ RCA | Laugh it off: the team's yearly Songkran dance party at RCA tonight |
| BFMH | เล่นน้ำประจำปีของทีมริมคลองโอ่งอ่าง เปียกไปด้วยกันอีกปี | The team's yearly splash along Khlong Ong Ang, soaked together again |
| BFSN | ประชุมไปจิบกาแฟไปที่คาเฟ่ริมน้ำพระราม 3 ร้านเดิมของทีม ผมยังเปียกอยู่เลย | Coffee meeting at the team's same Rama III riverside café, wet hair |
| BFSH | กลับไปร้านก๋วยเตี๋ยวโชคชัย 4 ร้านประจำของทีม ประชุมกลายเป็นมื้อเที่ยง | Back to the team's Chokchai 4 noodle shop. The meeting becomes lunch |
| CDMN | ตามล่าเสื้อแห้งสักตัวจากป๊อปอัปในสยามสแควร์ | Hunt down a dry shirt at a Siam Square pop-up |
| CDMH | ตากแดดให้แห้ง ระหว่างเดินซอยตลาดน้อยครั้งแรก | Dry in the sun on a first wander through Talat Noi's lanes |
| CDSN | แวะคาเฟ่ที่อยากลองมานาน เป่าตัวให้แห้ง แล้วเข้าประชุมทางวิดีโอ | Dry off at a café you've meant to try, then call in |
| CDSH | หลบไปตัวแห้งที่ร้านกาแฟเก่าริมน้ำที่เพิ่งเจอ | Dry off in an old riverside coffee shop you just found |
| CFMN | เดินเร็วจังหวะเดิมต่อไป ถึงสกายวอล์กถัดไปก็แห้งแล้ว | Keep walking at the same brisk pace. Dry by the next skywalk |
| CFMH | เดินถนนสามเสนเส้นเดิมต่อ ยิ้มไปด้วย แดดช่วยตากให้แห้ง | Walk the same Samsen route anyway, smiling. The sun dries you |
| CFSN | เข้าประชุมทางวิดีโอจากมุมประจำในคาเฟ่ แห้งและอุ่นสบาย | Join on video from your corner café seat, dry and cosy |
| CFSH | ลุงร้านกาแฟตลาดน้อยยื่นผ้าเช็ดตัวให้โดยไม่ต้องขอ | The Talat Noi coffee uncle hands you a towel without asking |

#### 🚤 On the way to a party, the Saen Saep canal boat splashes your best outfit. You…

ระหว่างไปปาร์ตี้ เรือคลองแสนแสบสาดน้ำใส่ชุดที่ดีที่สุดของคุณ แล้วคุณ…  
`funny-canal-boat-splash` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN | ไปถึงปาร์ตี้แถวรัชดาตัวเปียก ๆ ท่ามกลางคนแปลกหน้า เปิดฟลอร์เต้นเองเลย | Arrive damp at a Ratchada party of strangers and start the dancing |
| BDMH | ลงผ่านฟ้ากับคนแปลกหน้าที่โดนสาดเหมือนกัน เดินสำรวจเมืองเก่าจนตัวแห้ง | Phan Fa with splashed strangers, exploring the old town till dry |
| BDSN | คนแปลกหน้าในปาร์ตี้ที่เอกมัยให้ยืมเสื้อตัวใหม่เอี่ยม | A stranger at the Ekkamai party lends you a brand-new shirt |
| BDSH | ทั้งปาร์ตี้แวะร้านข้างทางในบางกะปิที่ยังไม่มีใครรู้จัก | The party crowd detours to a Bang Kapi stall nobody knows |
| BFMN | เต้นจนแห้งกับแก๊งที่คลับเดิมในทองหล่อ | Dance it dry with the crew at the same Thonglor club |
| BFMH | หัวเราะกับขาประจำบนเรือ แล้วเดินไปบ้านครัวด้วยกัน | Laugh with the boat regulars, then walk to Ban Khrua together |
| BFSN | โต๊ะเดิมของแก๊งในเอ็มโพเรียม เพื่อนเอาแจ็กเก็ตแห้งมาคลุมให้ | The crowd's same Emporium table, friends draping a dry jacket over you |
| BFSH | แก๊งเดิมนั่งกินก๋วยเตี๋ยวรอตัวแห้งก่อนเข้าปาร์ตี้ เหมือนทุกที | The old crew dries off over noodles before the party, as always |
| CDMN | ลงท่าเรือบางกะปิ เดินสำรวจเดอะมอลล์บางกะปิหาชุดแห้ง | Off at Bang Kapi pier, explore The Mall for a dry outfit |
| CDMH | ลงจากเรือ เดินสำรวจซอยริมคลองที่ไม่รู้จักจนตัวแห้ง | Hop off and explore unknown canal lanes on foot till dry |
| CDSN | แวะคาเฟ่เงียบ ๆ ที่ไม่มีใครรู้จัก ไปถึงปาร์ตี้สายนิดแต่แห้งสนิท | Detour to a quiet café nobody knows, arrive fashionably late and dry |
| CDSH | ได้แวะร้านกาแฟห้องแถวเก่าข้างท่าเรือสักที นั่งตากพัดลม | An old shophouse café by the pier, finally. Sit by the fan |
| CFMN | เดินที่เหลือด้วยจังหวะเดิม ลมเย็นช่วยเป่า | Walk the rest at the same brisk pace, evening breeze helping |
| CFMH | เดินเลียบคลองกลับบ้านทางเดิม เปลี่ยนชุด แล้วออกมาใหม่ | Walk home the same way along the canal, change, try again |
| CFSN | เปลี่ยนเป็นชุดสบายตัวเดิม แล้วไปนั่งคาเฟ่ที่รู้ใจ | Comfy outfit on again, then coffee at the café that knows you |
| CFSH | ลงท่าผ่านฟ้า ป้า ๆ ร้านกาแฟส่งผ้าเช็ดตัวให้ | Phan Fa pier: the aunties at the coffee shop pass a towel |

#### ⛈️ 2 pm on Saturday, and the rain has washed out the whole family plan. Plan B?

บ่ายสองวันเสาร์ ฝนเทจนแผนเที่ยวของทั้งบ้านล่มหมด แผนสำรองคือ?  
`funny-cancelled-plans-rain` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ยกครอบครัวไปเดินบางกอกอารีนา วันนี้มีงานอะไรก็ไปสำรวจ | Pile the family into Bangkok Arena to explore whatever's on |
| BDMH | ใส่เสื้อกันฝน พาลูกพี่ลูกน้องไปดูจิตรกรรมฝาผนังวัดช่องนนทรีครั้งแรก | Ponchos on, lead the cousins to Wat Chong Nonsi's murals, a first |
| BDSN | พาครอบครัวไปร้านในวัน แบงค็อกที่ยังไม่มีใครเคยกิน ฝนพรมกระจก | The family at a One Bangkok restaurant nobody's tried, rain outside |
| BDSH | พาครอบครัวไปร้านอาหารทะเลแถวราษฎร์บูรณะที่เพื่อนเชียร์นักหนา | The family to a Rat Burana seafood shop a friend swears by |
| BFMN | โบว์ลิ่งที่ซีคอนสแควร์ เลนเดิม กระดานคะแนนเสียงดังทั้งบ้าน | Bowling at Seacon Square, same lanes, loud family scoreboard |
| BFMH | ใส่เสื้อกันฝน ทั้งบ้านเดินตลาดนัดจตุจักรโซนหลังคาเส้นเดิม | Ponchos on, the family's same walk through Chatuchak market's covered lanes |
| BFSN | สุกี้ที่โต๊ะเดิมของบ้านในแฟชั่นไอส์แลนด์ ฝนเป็นแค่เสียงประกอบ | Hot pot at the family's same Fashion Island table, rain as background |
| BFSH | ก๋วยเตี๋ยวหน้าวัดบางบอนทั้งบ้าน เจ้าของร้านรู้จักทุกคน | Wat Bang Bon noodles for everyone. The owner knows you all |
| CDMN | ชวนลูกพี่ลูกน้องหนึ่งคนไปสำรวจตึกออกแบบใน มจธ. เดินใต้ทางเดินมีหลังคา | Explore the KMUTT design buildings with one cousin, under covered walkways |
| CDMH | พาคุณตาหรือคุณยายเดินช้า ๆ ชมพิพิธภัณฑ์เรือพระราชพิธีครั้งแรก | One grandparent, a slow first walk through the Royal Barges museum |
| CDSN | กับลูกพี่ลูกน้องหนึ่งคน คาเฟ่ที่เล็งไว้ บอร์ดเกมที่ไม่มีใครเล่นเป็น | One cousin, a café you spotted, a board game neither knows |
| CDSH | ได้พาตายายไปร้านอาหารทะเลบางขุนเทียนสักที | With your grandparent at a Bang Khun Thian seafood shop, finally |
| CFMN | วันฝนตกก็ไปเดินวนห้างเซ็นทรัล พระราม 9 กับพี่น้องหนึ่งคนตามเคย | Rainy-day mall laps round Central Rama 9 with one sibling, as usual |
| CFMH | ใส่บู๊ต เดินเงียบ ๆ รอบซอยสวนกล้วยไม้ทวีวัฒนาเส้นเดิม | Boots on, the same quiet walk round the Thawi Watthana orchid lanes |
| CFSN | ดูหนังวันเสาร์กับพี่น้องหนึ่งคนที่เซ็นทรัล ลาดพร้าว แถวเดิม | The Saturday film with one sibling at Central Ladprao, same row |
| CFSH | อยู่บ้านกับพ่อแม่ ขนมจากตลาดสะพานใหม่เหมือนทุกที | Home with your parents and Saphan Mai Market snacks, as always |

#### 🪫 Your phone dies somewhere you don't know, and you're meeting your Table at 7. You…

มือถือแบตหมดในย่านที่ไม่รู้จัก แต่นัดโต๊ะของคุณไว้ตอนหนึ่งทุ่ม คุณ…  
`funny-lost-without-signal` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินเข้างานพร้อมคนแปลกหน้าสามคน ที่ตอนนี้กลายเป็นเพื่อนแล้ว | Walk in with three strangers who are now friends |
| BDMH | แผงผลไม้บางมดชี้ทางให้ คนแปลกหน้าเดินพาไปส่ง | A Bang Mot fruit stall points the way. Strangers walk you through |
| BDSN | คาเฟ่สุ่ม ๆ ยืมสายชาร์จ ได้พนักงานทั้งร้านเป็นเพื่อน | A random café, a borrowed charger, and the whole staff as friends |
| BDSH | นั่งร้านคนแน่นในตลาดพลู ถามทางโต๊ะข้าง ๆ จบที่กินข้าวด้วยกัน | A busy Talat Phlu shop: ask strangers, end up eating together |
| BFMN | จ๊อกไปบางหว้าเหมือนวันซ้อมอินเทอร์วัลทุกที ทั้งโต๊ะเชียร์รับ | Jog to Bang Wa, like every interval day. The whole Table cheers |
| BFMH | เดินตามคลองที่คุ้นดี เดี๋ยวก็เจอทั้งโต๊ะเอง | Walk the canal you know well to the whole Table |
| BFSN | ยืมโทรศัพท์คนแถวนั้น ย้ายทั้งโต๊ะมาคาเฟ่ร้านเดิม | Borrow a phone, move the whole Table to the same café |
| BFSH | ถามพี่วินทางไปเทเวศร์ ร้านก๋วยเตี๋ยวประจำของโต๊ะ เหมือนทุกที | Ask a rider for Thewet. The Table's noodle shop, as always |
| CDMN | เดินคนเดียวดูทางจากแดดกับป้ายถนน บังเอิญได้รู้จักสะพานสูง | Walk by the sun and street signs, discovering Saphan Sung alone |
| CDMH | เดินเลียบริมน้ำที่ไม่รู้จัก ผ่านวัดบางปะกอก | Follow a riverbank you don't know past Wat Bang Pakok |
| CDSN | ชาร์จแบตไปกับกาแฟเย็น ที่คาเฟ่ในบางเขนที่เพิ่งเจอ | Charge up over iced coffee at a Bang Khen café, just found |
| CDSH | ร้านกาแฟเก่าสุ่ม ๆ ในหนองจอก บอกทางแถมเล่าเรื่องชีวิตให้ฟัง | A random old Nong Chok coffee shop gives directions and life stories |
| CFMN | เดินไปเอ็มอาร์ทีหลักสอง สถานีเดิม ไม่ต้องง้อมือถือ | Walk to MRT Lak Song, same stop as always, no phone needed |
| CFMH | คลองลัดมะยมเส้นที่เดินประจำ พาไปถึงที่นัดเอง | Khlong Lat Mayom, the way you always walk it, leads you there |
| CFSN | ร้านแก็ดเจ็ตในไอทีสแควร์ที่รู้จักคุณ ชาร์จมือถือให้ | The IT Square gadget shop that knows you charges your phone |
| CFSH | ตลาดปัฐวิกรณ์ รอดแล้ว เจ้าของแผงประจำให้ยืมที่ชาร์จ | Pattavikorn Market, phew. The owner at your stall lends a charger |

#### 🥪 11 pm at 7-Eleven, and your toastie order says a lot about you. Next you…

สี่ทุ่มกว่า ยืนรอโทสต์หน้าเคาน์เตอร์เซเว่น เมนูที่สั่งบอกนิสัยหมดแล้ว ต่อจากนี้คุณ…  
`funny-711-toastie` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | โทสต์หมดชิ้น ไปเต้นที่คลับย่านห้วยขวางที่ใคร ๆ ก็โพสต์กันอยู่ | Toastie down, then dancing at the Huai Khwang club everyone keeps posting |
| BDMH | พาแก๊งเดินซอกซอยตลาดน้อยตอนกลางคืนเป็นครั้งแรก | Lead the gang on a first night walk through Talat Noi's lanes |
| BDSN | ลากแก๊งไปคาเฟ่ของหวานเปิดดึกในอารีย์ ที่เพื่อนเชียร์นักหนา | Gang rounded up for the late Ari café a friend swears by |
| BDSH | ลากทุกคนไปกินโจ๊กแผงไม่มีป้ายแถวบางแค | Drag everyone to a Bang Khae jok stall with no signboard |
| BFMN | โทสต์ชีสเมนูเดิม แล้วไปเตะฟุตซอลรอบดึกกับแก๊งใต้แสงไฟ | Same cheese toastie, then late futsal with the crew under the lights |
| BFMH | เดินเล่นผ่านเสาชิงช้ากับแก๊งตอนดึกเหมือนทุกที กินโทสต์ไปคุยไป | Walk the gang back past the old Giant Swing, like always |
| BFSN | ซื้อโทสต์เผื่อทุกคน แล้วไปนั่งคาเฟ่เดิมในทองหล่อจนร้านปิด | Toasties for everyone, then the same Thonglor café till closing |
| BFSH | ไปข้าวต้มรอบดึกกับแก๊งเหมือนเดิม โทสต์แบ่งกันกินเป็นของเรียกน้ำย่อย | The gang's late khao tom again, the toastie shared as a starter |
| CDMN | ถือโทสต์ไปเดินสำรวจสกายวอล์กช่องนนทรีตอนกลางคืน | Explore the Chong Nonsi skywalk at night, toastie in hand |
| CDMH | เดินไปท่าเตียน ดูวัดอรุณเปิดไฟตอนกลางคืนเป็นครั้งแรก | Walk to Tha Tien: a first look at Wat Arun lit up |
| CDSN | นั่งกินโทสต์ไป อ่านหนังสือที่เพื่อนเชียร์หนักมากไป | Sit with the toastie and the book a friend swears by |
| CDSH | ในที่สุดก็ได้นั่งกินโจ๊กรถเข็นเจ้าเก่าที่เดินผ่านทุกคืน | Finally sit down at the old jok cart you pass nightly |
| CFMN | แฮมชีสเหมือนเดิม แล้วเล่นโยคะที่ระเบียงก่อนนอน | Same ham and cheese, then yoga on your balcony before bed |
| CFMH | เดินกลับบ้านทางอ้อมเลียบคลองแสนแสบเหมือนทุกคืน | Walk home the long way along Khlong Saen Saep, as always |
| CFSN | นั่งกินโทสต์บนโซฟา เปิดหนังเรื่องโปรดเรื่องเดิมอีกรอบ | Toastie on the sofa, the same comfort film, again |
| CFSH | โทสต์เก็บไว้ก่อน ป้าปาท่องโก๋จองที่นั่งไว้ให้แล้ว | Toastie later. The patongko auntie already saved your seat |

#### 🐕 A soi dog has fallen asleep right across your doorway and looks very comfortable. You…

หมาซอยนอนขวางหน้าประตูบ้านพอดี หลับปุ๋ยสบายใจเชียว คุณ…  
`funny-soi-dog-doorway` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | แอบออกประตูข้าง ไปลองรันคลับที่เห็นในโซเชียล | Hop out the side gate to try a run club you spotted |
| BDMH | ปล่อยน้องหลับไป แล้วไปเดินทัวร์ชุมชนกุฎีจีนกับคนแปลกหน้า | Let it sleep; join strangers on a Kudi Chin walking tour |
| BDSN | โพสต์รูปน้องก่อน แล้วพาแก๊งไปลองคาเฟ่ย่านเจริญกรุงที่ใคร ๆ ก็พูดถึง | Post it, then the gang tries the Charoenkrung café everyone's talking about |
| BDSH | รอน้องตื่น แล้วชวนเพื่อนไปกินข้าวหมกฮาลาลเจริญกรุง 103 ที่เล็งไว้นานสักที | Wait, then finally halal khao mok on Charoen Krung 103 with friends |
| BFMN | ก้าวข้ามแบบเบาที่สุด ยังไปวิ่งกับแก๊งที่สวนเบญจสิริทัน | Step over very gently, and still make the crew's Benjasiri Park run |
| BFMH | ก้าวข้ามไป แล้วไปเดินริมน้ำสะพานพระราม 8 กับแก๊งเหมือนทุกที | Hop over, then the gang's walk by Rama VIII Bridge, as always |
| BFSN | ส่งรูปเข้ากลุ่มแชต มื้อเช้าวันนี้ย้ายไปคาเฟ่เดิมที่ประดิพัทธ์ | Photo to the group chat. Breakfast moves to the same Pradiphat café |
| BFSH | ป้า ๆ ในซอยมารวมตัว ทั้งซอยนั่งกินโจ๊กกันหน้าประตูบ้านคุณ | The aunties gather and the whole soi eats jok at your door |
| CDMN | ออกประตูข้าง ไปเดินอุทยาน 100 ปี จุฬาฯ เป็นครั้งแรก | Side gate, then a first walk in Chula Centenary Park |
| CDMH | ปล่อยน้องนอนไป แล้วออกไปสำรวจซอยริมคลองเก่าหลังบ้าน | Leave it be and explore the old canal lanes behind your soi |
| CDSN | สเก็ตช์รูปน้องจากหน้าต่าง แล้วไปลองคาเฟ่ที่เพื่อนเชียร์ | Sketch it, then sit in the café a friend swears by |
| CDSH | นั่งฟังประวัติน้องหมาจากเพื่อนบ้านรุ่นใหญ่ เพิ่งเคยได้ฟังครั้งแรก | Sit for the dog's life story from the old neighbour. A first |
| CFMN | ยืดเส้นตรงหน้าประตูเลย แล้วไปวิ่งรอบเดิมที่สวนสมเด็จพระนางเจ้าสิริกิติ์ | Stretch at the door, then the same laps of Queen Sirikit Park |
| CFMH | ลูบหัวน้องเบา ๆ ก้าวข้ามดี ๆ แล้วไปรำไทเก๊กที่สวนลุมพินีเหมือนทุกเช้า | A pat, a careful step, then tai chi at Lumphini as always |
| CFSN | สั่งลาเต้เย็นร้านเดิมมาส่ง ให้น้องหมาเป็นยามเฝ้าประตู | Iced latte delivered from the same café, the dog on guard |
| CFSH | นั่งกินข้าวเหนียวหมูปิ้งบนขั้นบันไดข้างน้องเหมือนทุกเช้า | Khao niao and moo ping on the step beside it, like always |

#### 🌶️ You asked for "a little spicy" and the som tam arrived fiery anyway. You…

สั่งส้มตำ "เผ็ดนิดเดียว" แต่มาเผ็ดจนน้ำตาซึม คุณ…  
`funny-som-tam-too-spicy` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | พาทุกคนข้ามถนนไปร้านชานมไข่มุกป๊อปอัป คุณเลี้ยงเอง | Lead everyone across the road to a bubble tea pop-up, your treat |
| BDMH | พาแก๊งเดินล่าไอติมกะทิทั่วจตุจักร ดับไฟในปาก | Lead the crew on a coconut ice cream hunt through Chatuchak |
| BDSN | ทุกคนแห่เข้าร้านสมูทตี้ที่เห็นตอนเดินมา | Everyone into the smoothie café you all spotted on the way |
| BDSH | สั่งอาหารอีสานที่ไม่มีใครรู้จักมาเต็มโต๊ะ ข้าวเหนียวไว้แบ่งกัน | Order the whole table Isan dishes nobody knows, sticky rice shared |
| BFMN | หัวเราะกลบเกลื่อน แล้วไปตีแบดกับแก๊งทั้งที่ยังสูดน้ำมูกอยู่ | Laugh it off, then the crew's badminton game, still sniffling |
| BFMH | เดินเลียบแม่น้ำกับแก๊งให้หายเผ็ดเหมือนทุกที | Walk it off with the gang along the river, as always |
| BFSN | ม็อกเทลให้ทั้งโต๊ะ สูตรกู้ชีพเดิมเหมือนครั้งก่อน | Mocktails for the whole table, the same rescue as last time |
| BFSH | ป้าหัวเราะ แล้วส่งข้าวเหนียวมาให้ทั้งโต๊ะ | The auntie laughs and sends khao niao for the whole table |
| CDMN | ชวนเพื่อนอีกคนเดินให้หายเผ็ด ไปแกลเลอรีที่อยากลองมานาน | Walk one friend to that gallery you were curious about |
| CDMH | ชวนเพื่อนหนึ่งคนแอบไปสำรวจวัดร่มรื่นข้าง ๆ ให้หายเผ็ด | Slip away with one friend to explore the shady temple next door |
| CDSN | หลบเข้าคาเฟ่เงียบ ๆ กับเพื่อนหนึ่งคน สั่งอะไรก็ได้ที่เย็นที่สุด | Hide in a quiet café with one friend, ordering whatever's coldest |
| CDSH | กับเพื่อนอีกคน ถามป้าถึงสูตรปลาร้าเก่าแก่ของร้านสักที | With one friend, finally ask the auntie about the stall's old recipe |
| CFMN | ชวนเพื่อนอีกคนวิ่งรอบสวนเส้นเดิม ให้เหงื่อไล่ความเผ็ด | Jog it off with one friend on the same park loop |
| CFMH | ปั่นจักรยานกลับบ้านเลียบคลองเส้นเดิมกับเพื่อน ปากยังแสบอยู่เลย | Cycle home with one friend the same canal way, lips burning |
| CFSN | กลับไปมุมประจำในคาเฟ่กับเพื่อนหนึ่งคน สั่งลาเต้เย็นดับไฟ | Back to your café corner with one friend for an iced latte |
| CFSH | กลับไปร้านเจ้าเก่า ป้ารู้ใจ พริกเม็ดเดียวพอ | Back to your old stall, where the auntie knows: one chilli |

#### ⏳ The queue at the famous shop is 90 minutes long. You…

คิวร้านดังยาว 90 นาที คุณ…  
`funny-queue-famous-shop` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | เลิกต่อคิว พาแก๊งเดินล่าป๊อปอัปแถวนั้นแทน | Ditch the queue and hunt pop-ups nearby with the gang |
| BDMH | ทิ้งคิว พาทุกคนเดินสำรวจถนนทรงวาดแทน | Leave the queue, lead everyone exploring Song Wat Road instead |
| BDSN | ยกแก๊งเข้าคาเฟ่ข้าง ๆ แบบสุ่ม ปรากฏว่าดีกว่าที่คิด | Everyone into the random café next door, which turns out great |
| BDSH | ลากทุกคนเข้าร้านข้าง ๆ ที่ไม่มีคิว ไม่รู้จักมาก่อนเลย | Pull everyone into the stall next door with no queue, sight unseen |
| BFMN | ผลัดกันต่อคิว ที่เหลือไปโยนโบว์ลิ่ง เหมือนครั้งก่อน | Queue in shifts while the crew goes bowling, like last time |
| BFMH | พาแก๊งเดินกลับไปร้านก๋วยเตี๋ยวเจ้าเก่า ลุงโบกมือเรียกเข้าร้าน | Walk the gang back to the old noodle shop; the uncle waves |
| BFSN | ขนเก้าอี้พับ ขนม กับเพลย์ลิสต์ของแก๊งมา เหมือนทุกคิวยาว | Bring stools, snacks and the gang's playlist, like every big queue |
| BFSH | แก๊งนี้ต่อคิวทุกรอบอยู่แล้ว 90 นาทีเพื่อก๋วยเตี๋ยวสูตรโบราณ ถือว่าคุ้ม | The gang queues every visit. Ninety minutes for those old-recipe noodles |
| CDMN | แอบหนีไปกับเพื่อนหนึ่งคน เดินดูร้านดีไซน์ที่เห็นตอนเดินมา | Slip away with one friend and wander a design shop you spotted |
| CDMH | แยกไปกับเพื่อนหนึ่งคน สำรวจซอยตึกแถวเก่าด้านหลังร้าน | Peel off with one friend to explore the old shophouse lane |
| CDSN | แค่สองคน นั่งคาเฟ่เงียบ ๆ ฝั่งตรงข้าม สั่งตามดวง | Just you two in the quiet café opposite, ordering on a hunch |
| CDSH | ได้ทิปจากป้าที่ต่อคิวอยู่ข้างหน้า ไปร้านเก่าเงียบ ๆ แถวนั้นแทน | A tip from the auntie ahead: a quiet old stall nearby |
| CFMN | สองคนไปวิ่งสวนรอบเดิม กลับมาพร้อมน้ำเย็นเผื่อทุกคนในคิว | Same park loop, you two, then back with cold water for everyone |
| CFMH | พาเพื่อนเดินไปตลาดเก่าที่ไปประจำแทน | Walk one friend to the old market you always shop instead |
| CFSN | นั่งต่อคิวกับเพื่อนหนึ่งคน ลาเต้เย็น กับเพลย์ลิสต์เดิม | Sit in the queue with one friend, iced lattes, the same playlist |
| CFSH | สองคนไปร้านประจำ ลุงรู้แล้วว่าจะสั่งอะไร | You two head to your stall, where the uncle knows your order |

#### 🍛 The auntie at your local stall has decided you need feeding and keeps adding extra. You…

ป้าร้านประจำลงความเห็นแล้วว่าคุณต้องกินเยอะ ๆ ตักเพิ่มให้ทุกรอบ คุณ…  
`funny-auntie-adopts-you` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | เดินย่อยก่อน แล้วไปจอยรันคลับในสวนแบบสุ่ม ๆ | Walk it off, then join a random run club at the park |
| BDMH | ชวนคนแปลกหน้าเดินชมนางเลิ้ง แบ่งของแถมกันไปตลอดทาง | Lead strangers on a Nang Loeng walk, sharing extras along the way |
| BDSN | ชวนเพื่อนมาช่วยกิน แล้วต่อของหวานที่ป๊อปอัปข้าง ๆ | Bring friends to split it, then dessert at a pop-up next door |
| BDSH | พาแก๊งมากินข้าวมันไก่ครั้งแรก ป้าจัดให้ดับเบิลทุกจาน | The gang's first khao man gai here. The auntie doubles everything |
| BFMN | กินเกลี้ยง แล้วไปโยคะกับแก๊งเผาผลาญเหมือนเดิม | Eat it all, then yoga with the crew burns it off, again |
| BFMH | กินเกลี้ยงจาน แล้วไปเต้นแอโรบิกกับป้า ๆ ทั้งหลายที่สวนลุมพินี | Clean the plate, then Lumphini aerobics with all the aunties |
| BFSN | ย้ายบรันช์ของโต๊ะประจำมาที่นี่ ของแถมเลี้ยงได้ทั้งโต๊ะ | Move the Regular Table's brunch here; the extras feed everyone |
| BFSH | ทั้งซอยมานั่งกินด้วยแล้ว ป้าเติมทั้งแกงทั้งเก้าอี้ | The whole soi eats here now; the auntie adds curry and stools |
| CDMN | ห่อของแถมไว้ แล้วไปเดินสำรวจแกลเลอรีย่านเจริญกรุง | Pack the extras and explore the galleries in Charoenkrung |
| CDMH | เดินย่อยคนเดียว สำรวจลานด้านหลังวัดโพธิ์ที่เงียบ ๆ | Walk it off alone, exploring Wat Pho's quiet back courtyards |
| CDSN | ใส่กล่องของแถมไว้ แล้วไปนั่งอ่านหนังสือในคาเฟ่ที่เพิ่งเห็น | Box the extras; read in a café you just spotted |
| CDSH | ถามถึงที่มาของแกงหม้อนี้สักที ระหว่างรอจานที่สาม | Finally ask for the story behind the curry, over a third helping |
| CFMN | จานเดิม ของแถมเดิม แล้ววิ่งไปทำงานผ่านสวน | Same plate, same extras, then a jog to work via the park |
| CFMH | เดินย่อยของแถมที่สวนสันติชัยปราการเหมือนทุกเช้า | Walk the extras off at Santichaiprakarn, like every morning |
| CFSN | ขอบคุณป้า กินของแถมจนหมด แล้วนั่งอ่านหนังสือที่เก้าอี้ตัวประจำ | Thank the auntie, eat every extra, book open on your stool |
| CFSH | พรุ่งนี้หิ้วขนมมาฝากป้าบ้าง ขอบคุณที่ตักเพิ่มให้ทุกครั้ง | Bring the auntie sweets tomorrow, a thank you for every extra |

#### ☕ The café wrote a completely different name on your cup, and now you answer to it. You…

ร้านกาแฟเขียนชื่อบนแก้วผิดไปคนละชื่อ แล้วคุณก็ขานรับไปแล้ว คุณ…  
`funny-wrong-name-cafe` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | ขานรับชื่อนี้ทั้งวัน แล้วพาทีมเดินไปป๊อปอัปมื้อเที่ยง | Answer to it, then walk the team to a lunch pop-up |
| BDMH | ตั้งให้วันนี้เป็นวันชื่อผิด พาทีมเดินสำรวจแพร่งภูธรตอนพักเที่ยง | Wrong-Name Day: lead the team exploring Phraeng Phuthon at lunch |
| BDSN | จองโต๊ะมื้อเที่ยงของทีมด้วยชื่อนี้ ที่คาเฟ่ที่ยังไม่มีใครลอง | Book the team lunch under it at a café nobody's tried |
| BDSH | จองร้านแกงที่พาหุรัดให้ทั้งทีมด้วยชื่อนี้ ทุกคนเพิ่งเคยมา | Book Phahurat curry for the team under it, a first for everyone |
| BFMN | ทีมฟุตซอลออฟฟิศเรียกชื่อนี้ทุกสัปดาห์แล้ว | The office futsal team uses it now, every week |
| BFMH | เดินไปตลาดตอนพักเที่ยงกับทีมเหมือนเดิม ทุกคนเรียกชื่อนี้กันหมด | Everyone uses it on the team's same lunch walk to the market |
| BFSN | บาริสตาจำชื่อนี้ได้แล้ว ทีมก็สั่งกาแฟด้วยชื่อนี้กันหมด | The barista remembers it, and now the team's café order uses it |
| BFSH | ที่ร้านก๋วยเตี๋ยวประจำของทีม ลุงก็เรียกชื่อนี้แล้ว | At the team's noodle stall, even the uncle uses it now |
| CDMN | ถือเป็นสัญญาณ พรุ่งนี้ไปลองคาเฟ่ร้านอื่นคนเดียว | Take it as a sign; explore a different café alone tomorrow |
| CDMH | เดินคนเดียวไปร้านโกปี๊ห้องแถวที่อยากลองมานาน | Walk alone to a shophouse kopi place you've been curious about |
| CDSN | หัวเราะเรื่องนี้กับเพื่อนร่วมงานหนึ่งคน ที่คาเฟ่ที่เพิ่งเห็น | Laugh about it with one coworker at a café you spotted |
| CDSH | ชวนเพื่อนร่วมงานหนึ่งคนไปลองโจ๊กร้านเก่าครั้งแรก หัวเราะเรื่องนี้กัน | Laugh it off over a first bowl of jok with one coworker |
| CFMN | ใช้ไปเลย ร้านเดิม ชื่อผิดเดิม เที่ยงไปโยคะคนเดียว | Keep it: same café, same wrong name, then solo yoga at lunch |
| CFMH | เดินผ่านตลาดเก่าทางเดิมช้า ๆ แม่ค้าเรียกชื่อนี้กันหมดแล้ว | On your same slow walk through the old market, vendors use it |
| CFSN | ใช้ชื่อนี้ไปเลย ร้านเดิม มุมเดิม บาริสตายิ้มให้ทุกครั้ง | Keep it. Same café, same corner, the barista smiles every time |
| CFSH | ที่มุมประจำในร้านโกปี๊ ลุงก็เรียกชื่อนี้ทุกวันแล้ว | In your corner of the kopi shop, the uncle uses it daily |

#### 🛵 Your food delivery went to the neighbour's door, they're already eating it, and they've offered to share. You…

อาหารเดลิเวอรีไปส่งผิดห้อง เพื่อนบ้านกินไปแล้วครึ่งนึง แถมชวนมากินด้วยกัน คุณ…  
`funny-delivery-wrong-door` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | ตกลง แล้วชวนสองครอบครัวไปเดินสำรวจป๊อปอัปที่สามย่านมิตรทาวน์ | Say yes, then the whole lot explores the pop-ups at Samyan Mitrtown |
| BDMH | สองครอบครัวเดินเลียบคลองไปหาของกินเพิ่ม ครั้งแรกที่ไปด้วยกัน | Everyone walks the canal path for seconds, a first together |
| BDSN | สั่งเพิ่มให้ทั้งสองบ้าน จากป๊อปอัปครัวที่ยังไม่มีใครลอง | Order more for everyone from a pop-up kitchen nobody's tried |
| BDSH | ทั้งบ้านลากเก้าอี้มานั่ง ได้ชิมแกงของบ้านข้าง ๆ เป็นครั้งแรก | The whole family pulls up chairs for the neighbour's curry, a first |
| BFMN | หัวเราะ แบ่งกันกิน แล้วชวนมาตีแบดกับครอบครัวทุกสัปดาห์ | Laugh, share, then rope them into the family's weekly badminton |
| BFMH | แบ่งกันกิน แล้วสองครอบครัวเดินไปตลาดด้วยกันเหมือนทุกเย็น | Share it, then everyone walks to the market like always |
| BFSN | ชวนเพื่อนบ้านมาร่วมคืนดูหนังวันศุกร์ของบ้านเราทุกสัปดาห์ | Invite them to the family's Friday film night, every week |
| BFSH | ยกแกงหม้อโปรดของบ้านออกมาแบ่ง นั่งโต๊ะยาวด้วยกัน | Bring out the family's favourite curry and share one long table |
| CDMN | หัวเราะ แล้วชวนพี่น้องเดินไปคาเฟ่ที่เพิ่งเห็นแถวนั้น | Laugh, then walk with your sibling to a café you spotted |
| CDMH | พาตายายเดินไปแผงในตลาดที่ทั้งสองคนยังไม่เคยลอง | Walk your grandparent to a market stall neither of you knows |
| CDSN | ยกให้เขาไปเลย คุณกับพี่น้องไปนั่งกินป๊อปอัปแทน | Let them have it; you and your sibling eat at a pop-up |
| CDSH | นั่งชิมคำหนึ่งกับพ่อแม่ ได้ลองสูตรประจำบ้านเขาสักที | Sit for one bite with your parents: a family recipe, finally shared |
| CFMN | สั่งเมนูเดิมใหม่อีกรอบ แล้วไปเดินสวนตอนเย็นกับพี่น้องตามเคย | Reorder the same thing, then the evening park walk with your sibling |
| CFMH | พาพ่อแม่เดินไปร้านเก่าหน้าซอยเหมือนทุกที | Walk your parents to the soi's old stall, as always |
| CFSN | สั่งเมนูเดิมใหม่ แล้วดูหนังต่อกับพี่น้อง | Reorder the same thing and finish the film with your sibling |
| CFSH | นั่งกินข้าวต้มด้วยกัน พ่อแม่รู้จักบ้านนี้ดีอยู่แล้ว | Share their khao tom; your parents already know them by name |

#### ❄️ You went into the mall just for the air con, and somehow it's three hours later. What happened?

เข้าห้างแค่จะไปตากแอร์ รู้ตัวอีกทีผ่านไปสามชั่วโมงแล้ว เกิดอะไรขึ้น?  
`funny-mall-aircon-refuge` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | โดนลากเข้าคลาสเต้นป๊อปอัปกับคนแปลกหน้าที่วัน แบงค็อก | Swept into a pop-up dance class with strangers at One Bangkok |
| BDMH | ไปลองคลาสมวยไทยชั้นบนกับคนแปลกหน้า | Joined strangers for a trial Muay Thai class upstairs |
| BDSN | ชวนเพื่อนมาดูหนังที่ยังไม่มีใครดูที่เฮาส์ สามย่าน | Called friends over for a film nobody's seen at House Samyan |
| BDSH | แก๊งตามมา ทุกคนได้ลองสตรีทฟู้ดโซนสุขสยามในไอคอนสยามเป็นครั้งแรก | Gang arrived, and everyone's first taste of SookSiam's street food at ICONSIAM |
| BFMN | โบว์ลิ่งกับแก๊งที่เลนเดิม ลากยาวไปสามเกม | Bowling with the crew at the same lanes, three games deep |
| BFMH | เดินออกจากห้างไปตลาดประตูน้ำกับแก๊งเหมือนเคย | Walked out with the gang to Pratunam market, like always |
| BFSN | แก๊งตามมาเจอที่คาเฟ่เดิม แล้วต่อคาราโอเกะ | The gang found you at the same café, then karaoke |
| BFSH | เจอแก๊งเก่า นั่งเล่าเรื่องกันสามชั่วโมงกับก๋วยเตี๋ยว | Bumped into the old gang; three hours of stories over noodles |
| CDMN | เดินสำรวจทุกชั้นของห้างที่เคยแค่ขับรถผ่าน | Explored every floor of a mall you'd only ever driven past |
| CDMH | บังเอิญเจอนิทรรศการภาพเก่ากรุงเทพฯ เดินดูวนสองรอบ | Stumbled on an old Bangkok photo exhibit and walked it twice |
| CDSN | เจอร้านหนังสือคาเฟ่ที่เพิ่งเห็น นั่งอ่านไปสองบทเพลินเลย | A bookshop café you just spotted, and two chapters later, here |
| CDSH | ลองขนมไทยทุกอย่างที่เคาน์เตอร์ที่เพิ่งเจอ | Tried every Thai dessert at a counter you just found |
| CFMN | เดินวนห้างรอบเดิม แล้วต่อว่ายน้ำที่ยิมชั้นบน | The same mall-walk laps, then a swim at the gym upstairs |
| CFMH | เดินทะลุห้างออกไปตลาดบางกะปิเหมือนทุกที | Walk through the mall to the Bang Kapi market, as always |
| CFSN | ที่นั่งมุมเดิมในคาเฟ่ในห้าง กับหนังสือหนึ่งเล่ม | The same corner seat at the mall café, with a book |
| CFSH | ร้านโปรดในฟู้ดคอร์ต แล้วนั่งยาว ๆ กับชาไทยแก้วใหญ่ | Your favourite food court stall, then a long sit with Thai tea |

#### 🎤 A friend said "just one song" at karaoke, and they're glowing on song 14. You…

เพื่อนสัญญาว่า "ร้องเพลงเดียวพอ" ตอนนี้ร้องอย่างมีความสุขถึงเพลงที่ 14 แล้ว คุณ…  
`funny-karaoke-one-song` · context: party

| Type | ไทย | English |
|---|---|---|
| BDMN | ไปชวนคนแปลกหน้าห้องข้าง ๆ มาแข่งเต้น | Grab strangers from the next room for a dance-off |
| BDMH | พาทั้งห้องออกไปเดินถนนพระอาทิตย์ตอนเที่ยงคืนเป็นครั้งแรก | Lead the room on a first midnight walk down old Phra Athit |
| BDSN | เพลงที่ 15 เป็นเพลงคู่เซอร์ไพรส์ของคุณ ทั้งห้องร้องตาม | Song 15 is your surprise duet, the whole karaoke room singing |
| BDSH | สั่งโจ๊กดึกมาให้ทุกคน จากร้านที่ไม่มีใครรู้จัก | Order everyone late jok from a shop nobody knows |
| BFMN | เต้นบนโซฟากับแก๊งตามเพลงประจำแก๊ง อีกรอบ | Dance on the sofa with the crew to their anthem, again |
| BFMH | พาทั้งห้องรำวงเหมือนทุกปี | Lead a ramwong round the room, like every year |
| BFSN | นั่งพิงพนัก ปรบมือเชียร์ทุกเพลง ห้องคาราโอเกะเดิมเหมือนทุกครั้ง | Sit back and cheer every song, same karaoke room as always |
| BFSH | สั่งของกินเล่นเพิ่มให้ทุกคน แล้วขอเพลงลูกทุ่งเก่าเหมือนเคย | Order snacks for everyone and request the old luk thung, as always |
| CDMN | แอบออกไปสำรวจสกายวอล์กตอนกลางคืนคนเดียว กลับมาทันเพลงที่ 20 | Slip out alone to explore the night skywalk, back for song 20 |
| CDMH | ชวนเพื่อนหนึ่งคนออกไปสำรวจซอยเก่าข้างนอก เสียงเพลงค่อย ๆ จางไป | Take one friend to explore the old soi outside, songs fading behind |
| CDSN | ชวนเพื่อนหนึ่งคนลงไปลองคาเฟ่ของหวานเงียบ ๆ ชั้นล่างที่เพิ่งเห็น | With one friend, try the quiet dessert café you just spotted downstairs |
| CDSH | ชวนเพื่อนหนึ่งคนออกไปกินก๋วยเตี๋ยวดึกร้านที่ยังไม่เคยลอง | Step out with one friend for a first bowl of late noodles |
| CFMN | กลับคนเดียวตอนเพลงที่ 15 พรุ่งนี้มีวิ่งในสวนตอนตีหก เหมือนทุกครั้ง | Leave alone at song 15 for your 6am park run, as always |
| CFMH | แอบกลับคนเดียว เดินเลียบคลองกลับบ้านทางเดิม | Slip out alone and walk home along the canal, as ever |
| CFSN | นั่งมุมประจำ ม็อกเทลสองแก้ว ฮัมเพลงตามไปเรื่อย ๆ | Stay in your corner with two mocktails, humming along |
| CFSH | นั่งข้างเพื่อนเก่า ร้องเพลงเก่าเพลงเดิมเบา ๆ ด้วยกัน | Sit by your old friend and sing the same old ballad, quietly |

#### ⏰ You're first at your Table dinner, and the chat fills with "nearly there!" You…

มาถึงมื้อเย็นของโต๊ะเป็นคนแรก ในแชตมีแต่ "ใกล้ถึงแล้ว!" คุณ…  
`funny-table-everyone-late` · context: meetup

| Type | ไทย | English |
|---|---|---|
| BDMN | ชวนโต๊ะข้าง ๆ ไปเดินล่าป๊อปอัปของหวาน รอเพื่อนมาถึง | Invite the table next door to hunt dessert pop-ups till they arrive |
| BDMH | รวมคนแปลกหน้าที่มาก่อนเวลา ออกไปเดินเล่นรอบซอยเก่า | Gather the other early strangers for a walk round the old soi |
| BDSN | สั่งเมนูแปลกที่สุดของคาเฟ่รอไว้ ทุกคนมาถึงจะได้เซอร์ไพรส์ | Order the café's oddest dishes so everyone arrives to a surprise |
| BDSH | สั่งเมนูสูตรโบราณที่ยังไม่มีใครลองรอไว้ ทุกคนมาถึงเจองานเลี้ยง | Order old-recipe dishes nobody's tried; everyone arrives to a feast |
| BFMN | กางบอร์ดเกมเดิมรอไว้ ใครมาถึงก็เข้าร่วมเลย | Set up the same board game; everyone joins as they arrive |
| BFMH | เดินไปยืนรอหน้าตลาด โบกมือเรียกทุกคนเข้ามาเหมือนทุกเดือน | Walk to the market and wave everyone in, like every month |
| BFSN | สั่งม็อกเทลรอไว้ให้ทุกคน นั่งรอที่โต๊ะเดิมเหมือนทุกครั้ง | Mocktails ordered for everyone, waiting at the same table as always |
| BFSH | ลุงเริ่มทำแกงเขียวหวานให้โต๊ะเราก่อนใครจะมาถึง | The uncle starts the Table's green curry before anyone arrives |
| CDMN | เดินคนเดียวไปสำรวจแกลเลอรีข้าง ๆ กลับมาในห้านาที | Walk alone to explore the gallery next door, back in five |
| CDMH | ออกไปสำรวจตึกแถวเก่าในละแวกคนเดียว จนกว่าจะมีคนมา | Explore the old shophouses alone till someone arrives |
| CDSN | นั่งอ่านหนังสือที่เพื่อนเชียร์คนเดียว จองที่นั่งเผื่อทุกคนไว้ | Sit alone with a book a friend swears by, saving everyone seats |
| CDSH | ได้นั่งคุยยาว ๆ ตัวต่อตัวกับเจ้าของร้านรุ่นเก่าเป็นครั้งแรก | A first long chat, one-on-one, with the shop's old owner |
| CFMN | เหมือนทุกครั้ง ออกไปเดินรอบสวนใกล้ ๆ หนึ่งรอบ | Same move every time: a quiet lap round the park nearby |
| CFMH | เดินคนเดียวไปแผงเดิมในตลาดเก่า ซื้อขนมมาแบ่ง | Walk alone to the same old market stall for sweets |
| CFSN | ที่นั่งประจำ ลาเต้เย็นหนึ่งแก้ว หนังสือหนึ่งเล่ม ค่อย ๆ มากันนะทุกคน | Your seat, an iced latte and a book. Take your time, everyone |
| CFSH | ป้าเทชาไทยให้ นั่งกันสองคนฟังเรื่องเก่า ๆ ไม่ต้องรีบ | The auntie pours your Thai tea and old stories, just you two |

#### 💬 The group chat has spent three happy days planning Saturday, still deciding. You…

กลุ่มแชตคุยแผนวันเสาร์กันอย่างสนุกมาสามวัน ยังเลือกไม่ได้สักที คุณ…  
`funny-group-chat-plan` · context: friends

| Type | ไทย | English |
|---|---|---|
| BDMN | ส่งลิงก์เดียวเข้ากลุ่ม ป๊อปอัปเต้นที่ยังไม่มีใครเคยไป | Send the group one link, a dance pop-up nobody's tried |
| BDMH | ปักหมุดให้ทุกคน เสาร์นี้เก้าโมง เดินชุมชนกุฎีจีนครั้งแรกของแก๊ง | Pin it for everyone: a first walk through Kudi Chin, 9am |
| BDSN | จองคาเฟ่ที่ใคร ๆ ก็โพสต์ไว้ 8 ที่ แล้วประกาศในกลุ่ม | Book the café everyone keeps posting for eight and announce it |
| BDSH | สุ่มร้านอีสานแถวโชคชัย 4 แล้วจองโต๊ะยาวไว้เลย | Pick a random Isan place near Chokchai 4, book a long table |
| BFMN | รีโพสต์ที่จองฟุตซอลของแก๊ง สนามเดิม เวลาเดิม | Repost the crew's futsal booking, same pitch, same time |
| BFMH | ชวนแก๊งขึ้นบันไดภูเขาทองเวลาเดิม ขนมคุณจัดให้ | Suggest the gang's Golden Mount steps, same time, snacks on you |
| BFSN | เสนอว่า "โต๊ะเดิม คาเฟ่เดิมแถวสะพานควาย บ่ายสอง" แล้วจองที่ไว้ให้ทุกคน | Suggest "same table, same Saphan Khwai café, 2pm" and save everyone seats |
| BFSH | โพสต์ว่า "เยาวราช ร้านลุง หนึ่งทุ่ม" ทุกคนตอบตกลงทันที | Post "Yaowarat, the uncle's stall, 7pm" and everyone agrees instantly |
| CDMN | ส่งสติกเกอร์เชียร์แผนของกลุ่ม แล้วเสาร์นี้ไปสำรวจแกลเลอรีคนเดียว | Send a cheering sticker, then explore a gallery alone on Saturday |
| CDMH | ระหว่างกลุ่มยังคุยกันอยู่ ชวนเพื่อนหนึ่งคนไปเดินสำรวจถนนทรงวาด | Invite one friend to explore Song Wat Road while the plans settle |
| CDSN | ทักหาเพื่อนหนึ่งคน ไปดูหนังที่ทั้งสองคนยังไม่เคยดู เสาร์นี้ | DM one friend: a film neither of you has seen, Saturday |
| CDSH | ทักเพื่อนหนึ่งคน มีร้านก๋วยเตี๋ยวไม่มีป้ายย่านประชาอุทิศ ไปกันไหม | DM one friend: a Pracha Uthit noodle shop with no signboard |
| CFMN | เดี๋ยวค่อยตามไป เช้าวันเสาร์ก็วิ่งคนเดียวที่สวนเบญจกิติเหมือนเดิม | Join later; Saturday morning is the same solo run at Benjakitti |
| CFMH | ทักเพื่อนหนึ่งคน ปั่นจักรยานรอบคลองเส้นเดิม | Message one friend: the canal bike loop, same as ever |
| CFSN | รอดูอยู่มุมประจำในคาเฟ่ มีเพื่อนหนึ่งคนนั่งข้าง ๆ | Wait it out in your corner of the café with one friend |
| CFSH | โทรหาเพื่อนเก่า เสาร์นี้ข้าวมันไก่ร้านเดิม | Call an old friend: Saturday khao man gai, same shop |

#### 🚗 Someone brought durian into the car. You…

มีคนหิ้วทุเรียนขึ้นรถมา คุณ…  
`funny-durian-in-the-car` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | เปิดกระจก แล้วพาทั้งบ้านแวะสำรวจตลาดป๊อปอัปที่ไหนก็ได้ | Windows down; the family detours to explore a random pop-up market |
| BDMH | พาทั้งบ้านไปเดินสวนผลไม้ฝั่งธนฯ ครั้งแรกซะเลย | Turn it into a first family walk through a Thonburi orchard |
| BDSN | เบี่ยงความสนใจทั้งบ้านด้วยการแวะคาเฟ่ที่ยังไม่มีใครลอง เปิดกระจกไว้ | Distract everyone with a café detour nobody's tried, windows open |
| BDSH | จอดข้างทาง ทั้งบ้านนั่งกินกันที่แผงริมถนน ในที่สุดก็ได้กิน | Pull over; the whole family eats it at a roadside stall, finally |
| BFMN | เปิดกระจก แล้วพาทั้งบ้านไปเดินสวนเส้นเดิมให้หายกลิ่น | Windows down, then the family's same evening park walk to air out |
| BFMH | เป็นแบบนี้ทุกปี ระหว่างผึ่งรถ ทั้งบ้านไปเดินตลาดเก่ากัน | Every year, same story. The family walks the old market meanwhile |
| BFSN | ถ่ายรูปครอบครัวกับทุเรียนแบบเดิมเหมือนปีที่แล้ว แล้วแวะคาเฟ่ | Same family durian photo as last year, then a café stop |
| BFSH | ปูหนังสือพิมพ์บนกระโปรงรถ หยิบข้าวเหนียวออกมา ทั้งบ้านกินกันเหมือนทุกปี | Newspaper on the bonnet, khao niao out, family feast like always |
| CDMN | ขอลงคนเดียวกลางทาง แล้วเดินสำรวจห้างที่ใกล้ที่สุด | Hop out alone and explore the nearest mall on foot |
| CDMH | ลงจากรถกับตายาย แล้วเดินสำรวจซอยเก่าริมน้ำ | Hop out with your grandparent and explore the old riverside lane |
| CDSN | เปิดกระจก ใส่หูฟังนั่งฟังเพลย์ลิสต์ที่เพื่อนเชียร์คนเดียว | Listen alone, window down, to the playlist a friend swears by |
| CDSH | ลองขนมทุเรียนครั้งแรกในชีวิต ตายายเชียร์สุดตัว | First durian dessert ever, your grandparent cheering you on |
| CFMN | เดินกลับบ้านผ่านสวนกับพี่น้อง เหมือนครั้งที่แล้ว | Walk home through the park with your sibling, like last time |
| CFMH | เดินตลาดกับพ่อแม่รอรถหายกลิ่น เหมือนทุกปี | Walk the market with your parents till it airs, like every year |
| CFSN | นั่งเบาะหลัง ดูหนังเรื่องเดิมในแท็บเล็ต แบ่งหูฟังกับพี่น้อง | Back seat, the same old film, sharing earphones with your sibling |
| CFSH | กินทุเรียนกับตายายสักพู เป็นธรรมเนียมทุกปีอยู่แล้ว | Eat a piece with your grandparent, the same tradition every year |

#### 🛍️ You went to the market for one thing and came back with nine bags. Now you…

ไปตลาดจะซื้อของอย่างเดียว กลับมาพร้อมถุงเก้าใบ ตอนนี้คุณ…  
`funny-market-bought-too-much` · context: family

| Type | ไทย | English |
|---|---|---|
| BDMN | จัดป๊อปอัปแข่งทำอาหารกับลูกพี่ลูกน้อง เฉพาะเมนูไวรัล | Throw a hands-on cook-off pop-up for the cousins, viral dishes only |
| BDMH | ชวนลูกพี่ลูกน้องไปสำรวจซอยหลังตลาด ช่วยกันหิ้วถุง | Explore the market's back lanes with the cousins, sharing the bags |
| BDSN | จัดบรันช์ให้ทั้งบ้าน ทำตามสูตรจากคลิปไวรัล | Host a whole-family brunch with recipes from a viral video |
| BDSH | ทำอาหารเลี้ยงทั้งบ้าน จากสูตรที่ยังไม่มีใครลองทำ | Cook a feast for the whole family from a recipe nobody's tried |
| BFMN | เหมือนทุกสัปดาห์ ลูกพี่ลูกน้อง จักรยาน ถุงเก้าใบ ปั่นกลับผ่านสวน | Same as every week: cousins, bikes, nine bags, home via the park |
| BFMH | ลงมือทำกับข้าวกันทั้งบ้าน สูตรตายาย ทุกวันอาทิตย์ | Hands-on cooking with the family: grandparent's recipe, every Sunday |
| BFSN | ชวนลูกพี่ลูกน้องมาบรันช์วันอาทิตย์เหมือนเดิม แต่จัดใหญ่ขึ้น | Invite the cousins for the family's same Sunday brunch, much bigger |
| BFSH | ตั้งโต๊ะยาวเลี้ยงทั้งซอย แกงชุดเดิมเหมือนทุกครั้ง | Long table for the whole soi, the same curry feast as always |
| CDMN | วางถุงลง แล้วไปเดินสวนที่ไหนก็ได้กับพี่น้อง | Drop the bags, then walk a random park with your sibling |
| CDMH | ชวนตายายเดินเลียบคลองเป็นครั้งแรก เอาของไปแบ่งเพื่อนบ้าน | A first canal walk with your grandparent, sharing the extras |
| CDSN | จัดเมนูชิมสไตล์คาเฟ่ให้พี่น้อง ทุกจานเป็นเซอร์ไพรส์ | A café-style tasting menu for your sibling, each plate a surprise |
| CDSH | นั่งในครัวกับตายาย หัดแกงสูตรเก่าของบ้านสักที | Finally learn your grandparent's old curry, sitting together in the kitchen |
| CFMN | จัดถุงให้เรียบร้อย แล้วไปวิ่งคนเดียวในสวนตามเดิม | Sort the bags, then your same solo jog in the park |
| CFMH | เดินช่วยพ่อแม่หิ้วถุงกลับบ้าน ผ่านแผงเดิม ๆ | Walk them home past the same stalls with your parents |
| CFSN | ทำสมูทตี้สูตรเดิมกับพี่น้อง แต่เยอะกว่าเดิมหลายเท่า | The same weekend smoothies with your sibling, just far more |
| CFSH | พ่อแม่รู้อยู่แล้ว ข้าวต้มกินไปอีกหลายวัน เหมือนทุกครั้ง | Your parents know the drill: khao tom for days, like always |

#### 🥭 It's mango season and three different people gave you a bag of mangoes. You…

หน้ามะม่วงมาแล้ว มีคนให้มะม่วงมาสามถุงจากสามคน คุณ…  
`funny-mango-season-overload` · context: coworkers

| Type | ไทย | English |
|---|---|---|
| BDMN | เปิดป๊อปอัปสมูทตี้มะม่วงให้ทั้งออฟฟิศ | Run a mango smoothie pop-up for the whole office |
| BDMH | แจกมะม่วงไปตลอดทาง ในทริปเดินซอยบ้านครัวครั้งแรกของทีม | Hand them out on a first team walk through Ban Khrua's lanes |
| BDSN | จัดบรันช์ให้ทีม ทุกจานเป็นสูตรมะม่วงไวรัล | Host a team brunch where every dish is a viral mango recipe |
| BDSH | หัดทำข้าวเหนียวมะม่วงครั้งแรก เลี้ยงทั้งชั้น | Make khao niao mamuang for the whole floor, a first attempt |
| BFMN | ทีมฟุตซอลได้กินมะม่วงช่วงพักครึ่งอีกแล้ว | The futsal team gets mango at half-time again |
| BFMH | แจกมะม่วงระหว่างเดินสวนเสรีไทยกับทีม เหมือนทุกครั้ง | Hand them round on the team's Seri Thai Park walk, like always |
| BFSN | ม็อกเทลมะม่วงในเบรกบ่ายสามโมงเดิมของทีม คุณเลี้ยง | Mango mocktails at the team's same 3pm break, your treat |
| BFSH | ป้าแผงชั้นล่างเอามะม่วงไปตำส้มตำให้ทุกคนอีกแล้ว | The auntie at the stall downstairs feeds everyone mango som tam, again |
| CDMN | ปั่นจักรยานเอามะม่วงไปให้เพื่อนร่วมงานที่อารีย์ ลองเส้นทางที่ไม่เคยไป | Cycle one bag to a coworker in Ari, exploring a different route |
| CDMH | เดินเอามะม่วงหนึ่งถุงไปให้บ้านริมคลองที่ตั้งใจจะไปเยี่ยมมานาน | Walk one bag to the canal homes you've meant to visit |
| CDSN | ลองทำลาเต้มะม่วงสูตรไวรัลกับเพื่อนร่วมงานอีกคน | Try a viral mango latte recipe with one coworker |
| CDSH | ถามสูตรมะม่วงดองของบ้านเพื่อนร่วมงานคนหนึ่งสักที ระหว่างจิบชา | Finally ask one coworker for their family's pickled mango recipe, over tea |
| CFMN | กินวันละลูกหลังวิ่งในสวน เหมือนปีที่แล้ว | One a day after your park run, same as last year |
| CFMH | ปั่นจักรยานเอามะม่วงไปบ้านตายาย เหมือนทุกหน้ามะม่วง | Cycle a bag to your grandparent's house, like every mango season |
| CFSN | แบ่งมะม่วงกับเพื่อนโต๊ะข้าง ๆ ในเบรกคาเฟ่เดิม | Share slices with one desk neighbour at the same café break |
| CFSH | ดองมะม่วงแบบที่ตายายทำทุกปี แบ่งกินกับเพื่อนโต๊ะข้าง ๆ เป็นของว่าง | Pickle them like your grandparent always does, a snack jar for two |

#### 🥁 Your new neighbour practises the drums at 8 am every Sunday. You…

เพื่อนบ้านใหม่ซ้อมกลองตอนแปดโมงเช้าทุกวันอาทิตย์ คุณ…  
`funny-new-neighbour-drums` · context: solo

| Type | ไทย | English |
|---|---|---|
| BDMN | ออกจากบ้านแต่เช้า ไปลองรันคลับวันอาทิตย์สักที | Out the door early to try a Sunday run club, finally |
| BDMH | ไปเดินทัวร์รอบตลาดวังหลังเช้าวันอาทิตย์กับคนแปลกหน้า | Join strangers on a Sunday walking tour around Wang Lang Market |
| BDSN | ชวนแก๊งไปดูกิกอินดี้ครั้งแรกของมือกลองข้างห้อง | Get the gang to the drummer's first indie gig |
| BDSH | ชวนมือกลองกับเพื่อน ๆ ไปกินโจ๊ก ร้านที่เลือกตามดวง | Take the drummer and friends for jok, picked on a hunch |
| BFMN | ออกไปตั้งแต่เจ็ดโมงแล้ว เตะฟุตซอลกับแก๊งทุกวันอาทิตย์ | Already out: the crew's 7am futsal game, same as every Sunday |
| BFMH | ออกไปปั่นจักรยานริมคลองตลิ่งชันกับแก๊งตั้งแต่เช้า ทุกวันอาทิตย์ | Already out cycling the Taling Chan canals with the gang, every Sunday |
| BFSN | ออกจากบ้านพร้อมเสียงกลองส่ง ไปบรันช์วันอาทิตย์ร้านเดิมกับแก๊งที่พร้อมพงษ์ | Drums for the send-off, then the gang's same Phrom Phong Sunday brunch |
| BFSH | โบกมือทักทาย แล้วไปกินติ่มซำมื้อเช้าที่เยาวราชกับครอบครัวทุกวันอาทิตย์ | Wave, then dim sum breakfast in Yaowarat with family, every Sunday |
| CDMN | ตื่นเช้าแล้วก็ดี ออกไปเดินสำรวจสวนหลวง ร.9 | Up early anyway, so explore Suan Luang Rama IX on foot |
| CDMH | ถือเป็นนาฬิกาปลุก ไปเดินตลาดวังหลังครั้งแรก | An alarm clock for a first walk through Wang Lang Market |
| CDSN | ปล่อยให้มือกลองซ้อมไป แล้วไปนั่งคาเฟ่เงียบ ๆ ที่เพื่อนเชียร์ | Leave the drummer to practise; a quiet café a friend swears by |
| CDSH | เคาะประตูทักทาย ได้นั่งกินโกปี๊ด้วยกันครั้งแรก ฟังเรื่องของมือกลอง | Knock to say hi; a first kopi together and the drummer's story |
| CFMN | ออกไปวิ่งในสวนรอบแปดโมงเหมือนเดิม โบกมือให้มือกลองก่อนไป | Out on your same 8am park run, a wave to the drummer |
| CFMH | รำไทเก๊กที่มุมประจำริมคลอง มีเสียงกลองให้จังหวะ | Tai chi at your spot by the canal, drums keeping time |
| CFSN | มุมโซฟาประจำ ลาเต้เย็น เพลย์ลิสต์วันอาทิตย์เดิม มีเสียงกลองมาเล่นด้วย | Your sofa corner, iced latte, the same Sunday playlist, drums joining in |
| CFSH | เอาขนมจากตลาดไปแบ่ง ตามประสาเพื่อนบ้าน | Share your market sweets with them, the neighbourhood way |

## 7. Measuring it with real people

- **Staff page:** /admin/quiz-health (insight viewers and admins). Totals only; any group under 10 people shows "<10"; demo and tester accounts are left out.
- **On it:** "Does this feel like you?" overall, by group, by type and by language; per question the "None of these" rate, how often picks match the final type and the top answer's share, each with a 95% range and flagged only when the whole range is past the line; retakes 14 to 30 days later (same type, 3+ letters, Cohen's kappa); Thai vs English; who finishes and where people stop.
- **Sample sizes:** about 100 quiz-takers for a first read, about 400 for ±5 points, about 160 per group to compare locals, newcomers and internationals.
- **Real-people check:** native Thai review and a 5 to 8 person think-aloud test, in the bilingual doc "Bangkok Type quiz: real-people check (TH/EN)".
- **More detail:** design/reference/quiz-curated.md, quiz-review.md, quiz-balance.md, and the skill .claude/skills/jurrgun-quiz-measurement.
