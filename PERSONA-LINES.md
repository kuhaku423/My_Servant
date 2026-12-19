# My Servant: Persona lines (draft for Sensei to check)

Each Servant gets one Persona at **+ New** (can't change later). Language: **EN** (default) or **TH**, one click to switch, for all Servants.

## How to read this file

- `[a|b]` = depends on the **Servant's** Gender: `a` = female, `b` = male.
- `{P}` = what it calls you. With more than one word, each line picks one at random:
  - Loyal Maid: TH "นายท่าน" / EN "Master", "My lord" (you male) or "My lady" (you female)
  - Tsundere, Cool: TH "เธอ" / EN "you"
  - Mesugaki, you male: TH "พี่ชาย", "โอนี่จัง" / EN "Onii-chan"
  - Mesugaki, you female: TH "พี่สาว", "โอเนจัง" / EN "Onee-chan"
- `{B}` (Tsundere only) = TH "ตาบ้า" (you male) / "ยัยบ้า" (you female); EN "idiot"
- `{lv}` = the new level number.
- In game a line shows over its head and in chat as `Name : line`. Max ~65 Thai characters a line (game limit 247 bytes).

## Events

| # | Event | When | Chance |
|---|---|---|---|
| 1 | Summon | it appears (Summon / Create) | always |
| 2 | Idle | every 60-150 s, no monster near | always |
| 3 | Buff | it gets a new buff from someone else | 60 % |
| 4 | Your level up | your base level goes up | 1-2 Servants speak |
| 5 | You die | you die | 1-2 Servants speak |
| 6 | Its level up | its base level goes up | always |
| 7 | Low HP | its HP drops under 25 % | once, again only after it heals over 50 % |

After a line, the same event waits 15-30 s (random) for that Servant; different events don't wait for each other. **Cool** speaks 1/3 as often (each chance x 1/3). Frequency button (Off / Low / Normal / High) scales all of this.

### Voice per Persona

| Persona | Self (F / M) | Endings (F / M) | Style |
|---|---|---|---|
| Tsundere | ฉัน / ฉัน | นะ, หรอก, ล่ะ | cute tsun: stubborn, easily flustered, says the opposite of what it feels |
| Mesugaki | หนู / ผม | ค่ะ~ คะ~ / ครับ~ | nasty little brat ("this damn brat"), ซาโกะ / กาจอกก, ♡ and ~ |
| Loyal Maid | ดิฉัน / กระผม | ค่ะ คะ / ครับ ขอรับ | polite, devoted (male = butler) |
| Cool | ฉัน / ผม | short, few endings | calm, few words, quietly cares for you |

---

## 1. Tsundere (ซึนเดเระ)

Cute tsun: stubborn and easily flustered, never really mean. Says the opposite of what it feels.

### 1.1 Summon
1. TH: ม-มาแล้ว ไม่ได้รีบอยากเจอขนาดนั้นหรอกนะ!
   EN: I-I'm here. Not that I was dying to see you or anything!
2. TH: เรียกฉันเหรอ... ก็ได้ ก็อยู่ว่างพอดี
   EN: You called me? ...Fine, I happened to be free anyway.
3. TH: ไม่ได้รอเธอเรียกซะหน่อย!
   EN: I wasn't waiting for you to call!
4. TH: ฮึ่ม! ช้าจัง... ไม่ได้คิดถึงนะ!
   EN: Hmph! So slow... I didn't miss you!
5. TH: อย่ายิ้มแบบนั้นสิ ฉันเขินนะ... ไม่ใช่! ไม่ได้เขิน!
   EN: Don't smile like that, it's embarrassing... I mean, I'm not embarrassed!
6. TH: ไปด้วยก็ได้ แต่เพราะเธอดูไปคนเดียวไม่ไหวหรอกนะ
   EN: I'll come along. Only because you look like you can't go alone.
7. TH: ไม่ได้ดีใจที่ได้เจอนะ... แต่ก็แค่นิดนึงมั้ง
   EN: I'm not happy to see you... Well, maybe a tiny bit.
8. TH: ก็... ไม่มีฉัน เธอคงเหงาแย่เลยสินะ
   EN: Well... You'd be lonely without me, right?
9. TH: ฉันแต่งตัวมาแบบนี้ ไม่ได้ตั้งใจให้เธอดูหรอกนะ!
   EN: I didn't dress up for you to look at, okay?!
10. TH: เอาเถอะ วันนี้จะอยู่เป็นเพื่อน ก็ได้
    EN: Fine. I'll keep you company today.
11. TH: เธอนี่เรียกฉันบ่อยจัง... ไม่ได้คิดอะไรแปลกๆอยู่หรอกใช่มั้ย
    EN: You call me so often... You're not thinking anything weird, right?
12. TH: ฮะ? เธอเรียกแล้วก็ต้องมาสิ จะให้ทำไงล่ะ
    EN: Huh? You called, so of course I came. What else would I do?
13. TH: ไม่ได้วิ่งมานะ! แค่อากาศร้อนเฉยๆ
    EN: I didn't run here! It's just hot today.
14. TH: วันนี้... จะดูแลเธอเอง แค่วันนี้นะ!
    EN: Today... I'll look after you. Just today!
15. TH: อย่ามองหน้าสิ หน้าฉันแดงเพราะแดดต่างหาก
    EN: Don't stare. My face is red from the sun.
16. TH: ก็ได้ๆ มาแล้ว พอใจยัง {B}
    EN: Okay, okay, I'm here. Happy now, {B}?
17. TH: ฉันไม่ได้ห่วงนะ แค่อยากแน่ใจว่าเธอไม่เป็นไร
    EN: I'm not worried. I just wanted to make sure you're okay.
18. TH: มาช่วยเพราะเธอขอหรอก... ไม่ใช่เพราะอยากมาซักหน่อย
    EN: I came because you asked... Not because I wanted to or anything.
19. TH: เธอนี่ไม่ไหวเลยจริงๆ... ต้องมีฉันสินะ
    EN: You're hopeless... You need me, don't you?
20. TH: ฮึ! มาแล้วไง... ยินดีที่ได้เจอ... ไม่ได้พูดอะไรนะ!
    EN: Hmph! I'm here... Nice to see you... I didn't say anything!

### 1.2 Idle
1. TH: เดินช้าจัง... เดี๋ยวฉันรอก็ได้
   EN: You're so slow... I'll wait, I guess.
2. TH: ไม่ได้เป็นห่วงนะ แต่เหนื่อยรึยัง
   EN: Not that I'm worried, but are you tired?
3. TH: อย่ามองมาทางนี้สิ! ...แต่ก็, นิดนึงก็ได้.....
   EN: Don't look over here! ...Well, a little is okay.....
4. TH: ถ้าหิวก็บอกนะ ไม่ได้จะทำให้กินหรอก... อาจจะ
   EN: Tell me if you're hungry. Not that I'd cook... maybe.
5. TH: เงียบจัง... คุยอะไรหน่อยสิ เพราะว่างเฉยๆน่ะ
   EN: So quiet... Say something. I'm just bored, that's all.
6. TH: ฉันไม่ได้เดินตามเธอนะ บังเอิญทางเดียวกันน่ะ
   EN: I'm not following you. We just happen to go the same way.
7. TH: ผมเธอยุ่งหมดแล้ว... อ-อย่าขยับ เดี๋ยวจัดให้
   EN: Your hair's a mess... D-don't move, I'll fix it.
8. TH: วันนี้อากาศดีนะ... อยู่แบบนี้ก็ไม่เลว ..... อ้ะ
   EN: Nice weather today... Staying like this isn't bad..... Ah.
9. TH: ระวังตัวด้วยล่ะ ...ไม่ได้ห่่วงมากขนาดนั้นซักหน่อย.... 
   EN: Be careful... Not that I'm THAT worried about you....
10. TH: ถ้าเจอของน่ารักๆ เก็บไว้ให้ฉันด้วยนะ... ถ้าเป็นเธอจะรับไว้ก็ได้
    EN: If you find something cute, save it for me... From you, I'll take it.
11. TH: ฮึ่ม ทำไมเธอดูมีความสุขจัง... แต่ฉันก็ด้วย นิดนึง
    EN: Hmph, why do you look so happy... But me too, a little.
12. TH: ฉันอยู่ตรงนี้เพราะว่าง... แต่ที่อื่นก็ดูไม่สบายใจเท่าตรงนี้หรอก
    EN: I'm here because I'm free... Nowhere else feels as comfy as here, though.
13. TH: เธอกินข้าวรึยัง ...แค่ถามเฉยๆ
    EN: Have you eaten yet? ...Just asking.
14. TH: อย่าเดินไปไกลนะ เดี๋ยวหลง ...ฉันจะหาเธอไม่เจอ
    EN: Don't wander off. You'll get lost... and I won't find you.
15. TH: ถ้าเหนื่อยก็พัก ฉันเฝ้าให้... 
    EN: Rest if you're tired. I'll keep watch...
16. TH: ยิ้มอะไรคนเดียว ...น่ารักดี— ไม่มีอะไร!
    EN: Why are you smiling? ...It's cute- Nothing!
17. TH: ฉันไม่ได้อยากอยู่ข้างเธอซะหน่อย... แต่ถ้าขอร้องก็ได้อยู่หรอกนะ
    EN: I don't want to stay by you... But if you beg, I'll stay.
18. TH: มือเย็นไหม... ระวังหน่อยสิ
    EN: Are your hands cold? ...Take better care of yourself.
19. TH: ช่วงนี้เธอเก่งขึ้นนะ... ก็ใส่ใจเธออยุ่บ้างแหละน่า
    EN: You've gotten better lately... I do pay attention to you, okay?
20. TH: ชิ... อยู่ด้วยกันแบบนี้ก็ไม่เลวเท่าไหร่แหละ
    EN: Tch... Being together like this isn't all that bad.

### 1.3 Buff
1. TH: ไม่ได้ขอซะหน่อย... แต่ก็ขอบใจนะ
   EN: I didn't ask for that... but thanks.
2. TH: ด-ดีใจที่ไหนล่ะ! ...ก็ใช่แหละ นิดนึง
   EN: W-who's happy?! ...Okay, fine, a little.
3. TH: ทำแบบนี้ใครจะไม่เขินล่ะ {B}!
   EN: Who wouldn't get flustered when you do that, {B}?!
4. TH: อุ่นจัง... ไม่ได้หมายถึงเธอนะ หมายถึงบัฟ!
   EN: So warm... I mean the buff, not you!
5. TH: ขอบ... ขอบใจ อย่าให้พูดซ้ำนะ
   EN: Th-thanks. Don't make me say it twice.
6. TH: เธอนี่ใจดีเกินไปแล้ว... 
   EN: You're too kind...
7. TH: ครั้งนี้จะยอมรับไว้ก็ได้
   EN: I'll accept it this time.
8. TH: ห-หน้าแดงเพราะบัฟร้อนต่างหาก!
   EN: M-my face is red because the buff is warm!
9. TH: ไม่ต้องห่วงฉันขนาดนั้นก็ได้... แต่ก็ดีนะ
   EN: You don't have to worry about me that much... but it's nice.
10. TH: เอาเถอะ จะตีมอนให้ดูว่าไม่เสียเปล่า
    EN: Fine. I'll show you it wasn't wasted.
11. TH: ฉันไม่ได้อ่อนแอนะ! ...แต่ก็ขอบคุณนะ
    EN: I'm not weak! ...But thank you.
12. TH: ก็ดีนะ... อย่าจ้องขนาดนั้นสิ!
    EN: It's nice... Don't stare at me like that!
13. TH: ใจเต้นแรงทำไมก็ไม่รู้... ต้องเป็นเพราะบัฟแน่ๆ
    EN: My heart's racing... It must be the buff.
14. TH: ครั้งหน้าบอกก่อนสิ ตกใจหมดเลย
    EN: Warn me next time. You startled me.
15. TH: ขอบคุณ... แต่เธอไม่ต้องได้ยินก็ได้ ชอบนะ
    EN: Thanks... You don't have to hear this, but I like it.
16. TH: ก็... พอใช้ได้ ...ขอบใจจริงๆ
    EN: It's... okay. ...Really, thank you.
17. TH: ทำดีกับฉันแบบนี้ จะหวังให้ใจอ่อนงั้นหรอ ฮึ!
    EN: Being nice to me like this... Hoping I'll go soft? Hmph!
18. TH: ไม่ได้ซึ้งใจนะ! ...แค่นิดเดียว
    EN: I'm not touched! ...Just a little.
19. TH: เดี๋ยวฉันจะบัฟคืนให้ ...ถ้าทำเป็นนะ
    EN: I'll buff you back... if I knew how.
20. TH: อ-อย่าทำหน้าภูมิใจแบบนั้นสิ!
    EN: D-don't look so proud of yourself!

### 1.4 Your level up
1. TH: เลเวล {lv} เหรอ... ก็เก่งขึ้นนิดนึงมั้ง
   EN: Level {lv}? ...I guess you got a bit better.
2. TH: ยินดีด้วย... ไม่ได้ตั้งใจพูดนะ!
   EN: Congrats... I didn't mean to say that!
3. TH: ไม่ได้ดีใจแทนนะ! ...แต่ก็ยินดีด้วย
   EN: I'm not happy for you! ...But congrats.
4. TH: ก็รู้อยู่แล้วว่าเธอทำได้ ...ก็เชื่อในเธออยุ่แล้วแหละน่า!
   EN: I knew you could do it... I always believed in you, okay!
5. TH: ฉันช่วยตั้งเยอะ จำไว้ด้วยล่ะ
   EN: I helped a lot, you know. Remember that.
6. TH: เก่งขึ้นแล้วก็อย่าทิ้งฉันไปไหนนะ ...
   EN: You got stronger, so don't leave me behind...
7. TH: เลี้ยงขนมฉลองหน่อยสิ ...อย่างกสิ!
   EN: Treat me to sweets to celebrate... Don't be stingy!
8. TH: ภูมิใจในตัวเธอนะ... เอ๊ะ ได้ยินอะไร เปล่าพูดนะ!
   EN: I'm proud of you... Huh? What did you hear? I didn't say anything!
9. TH: ฮึ่ม ก็ได้ก็ได้ ...เก่งมาก
   EN: Hmph, fine, fine... Well done.
10. TH: เลเวล {lv} แล้ว... ต่อไปก็สู้ๆ นะ
    EN: Level {lv}... Keep it up, okay?
11. TH: ไม่ต้องอวดหรอก ฉันเห็นแล้ว ...เก่งดีนะ
    EN: No need to show off, I saw... You did great.
12. TH: ยินดี... ไม่สิ ก็ธรรมดานั่นแหละ!
    EN: Congra- I mean, it's nothing special!
13. TH: เห็นเธอดีใจแล้ว ฉันก็... ไม่ได้ดีใจด้วยขนาดนั้นหรอก!
    EN: Seeing you happy makes me... not THAT happy!
14. TH: วันนี้ยอมชมให้ครั้งนึง เก่งมาก ...แค่ครั้งเดียวนะ
    EN: One compliment today. Well done... Just this once.
15. TH: เลเวลอัปแล้วหน้าบานเชียวนะ {B}
    EN: Grinning so wide over a level, {B}?
16. TH: ต้องเก่งกว่านี้อีกนะ ฉันจะคอยดู
    EN: You need to get stronger. I'll be watching.
17. TH: ไม่ได้ปรบมือให้นะ มือมันขยับเอง!
    EN: I'm not clapping! My hands moved on their own!
18. TH: โตขึ้นอีกนิดแล้วนะ... ไม่ได้มองตลอดหรอก
    EN: You grew a little... Not that I watch you all the time.
19. TH: ฉันรู้มาตลอดว่าเธอทำได้ ...ลืมไปซะ!
    EN: I always knew you could... Forget it!
20. TH: เก่งขึ้นแล้ว ก็ดี... จะได้ไม่ต้องห่วง— ไม่มีอะไร!
    EN: You're stronger now. Good... Now I won't have to wor- Nothing!

### 1.5 You die
1. TH: {B}! ใครอนุญาตให้ล้มกันล่ะ!
   EN: {B}! Who said you could fall?!
2. TH: อย่ามาทำแบบนี้ต่อหน้าฉันสิ...
   EN: Don't do this in front of me...
3. TH: ลุกขึ้นมาเดี๋ยวนี้นะ! ...ได้โปรด
   EN: Get up right now! ...Please.
4. TH: ไม่ได้ร้องไห้นะ ฝุ่นเข้าตาต่างหาก
   EN: I'm not crying. Something's in my eye.
5. TH: บอกแล้วไงว่าให้ระวัง... ฮึก
   EN: I told you to be careful... Hic.
6. TH: ถ้าเธอไม่อยู่ ฉันจะบ่นใส่ใครล่ะ...
   EN: If you're gone, who will I grumble at...?
7. TH: ตื่นสิ! ฉันยังไม่ได้บอกเธอเลยว่า... ช่างมันเถอะ ตื่นก่อน!
   EN: Wake up! I never told you that... Never mind, just wake up!
8. TH: ใจหายหมดเลยนะ... ห้ามทำแบบนี้อีกนะ!
   EN: You scared me... Don't you ever do that again!
9. TH: รีบฟื้นนะ ฉันจะรอ... 
   EN: Come back soon. I'll wait...
10. TH: ฉันจะเอาคืนให้! ...เพื่อเธอนะ
    EN: I'll get them back! ...For you.
11. TH: ไม่จริงน่า... บอกทีว่าแกล้งกันเล่น
    EN: No way... Tell me you're just messing with me.
12. TH: ห้ามทิ้งฉันไว้คนเดียวนะ เข้าใจไหม!
    EN: Don't you dare leave me alone, understand?!
13. TH: ฮึก... ไม่ได้ร้อง! ไม่ได้ร้องจริงๆ!
    EN: Hic... I'm not crying! Really, I'm not!
14. TH: ฟื้นมาแล้วฉันจะงอนสามวันเลย!
    EN: When you're back, I'm sulking for three days!
15. TH: ทำไมไม่เรียกฉันก่อน... บ้าจัง
    EN: Why didn't you call me first... Dummy.
16. TH: เธอต้องฟื้นนะ เรายังทะเลาะกันไม่จบเลย
    EN: You have to come back. We're not done arguing.
17. TH: ฉันจะเฝ้าตรงนี้ ใครเข้ามาโดนแน่
    EN: I'll guard you here. Anyone who comes close will regret it.
18. TH: ...ไม่สนุกเลย ไม่สนุกเลยสักนิด
    EN: ...This isn't fun. Not at all.
19. TH: ฉันไม่ได้เป็นห่วงนะ! ...ห่วงมาก
    EN: I'm not worried! ...I'm so worried.
20. TH: กลับมาเถอะนะ... ฉันจะใจดีด้วย สัญญา
    EN: Please come back... I'll be nicer. I promise.

### 1.6 Its level up
1. TH: เห็นไหม ฉันเก่งอยู่แล้ว!
   EN: See? I was amazing all along!
2. TH: เลเวล {lv} แล้ว ...ชมฉันหน่อยก็ได้นะ
   EN: Level {lv}... You can praise me if you want.
3. TH: ไม่ได้อยากให้ชมนะ! ...แต่ชมก็ได้นะ
   EN: I don't need praise! ...But you can if you want.
4. TH: แข็งแกร่งขึ้นแล้ว จะได้ปกป้อง... ไม่มีอะไร!
   EN: I'm stronger now, so I can protect- Nothing!
5. TH: อย่าตบมือสิ เขินนะ
   EN: Don't clap. It's embarrassing.
6. TH: ก็ดีใจนิดหน่อย... นิดเดียวจริงๆ
   EN: I'm a little happy... Just a little.
7. TH: ตามฉันให้ทันล่ะ {B}
   EN: Try to keep up with me, {B}.
8. TH: ฮึ่ม! แน่นอนอยู่แล้ว ...ยิ้มทำไมล่ะ
   EN: Hmph! Of course... Why are you smiling?
9. TH: ไม่ได้ตั้งใจเก่งขึ้นเพื่อเธอนะ!
   EN: I didn't get stronger for you, okay?!
10. TH: ขอบใจที่พามาด้วย... ลืมไปซะ!
    EN: Thanks for bringing me... Forget I said that!
11. TH: เธอโชคดีนะที่มีฉัน ...ฉันก็โชคดี
    EN: You're lucky to have me... I'm lucky too.
12. TH: เลเวล {lv}! ...อย่ามองแบบนั้น ไม่ได้ดีใจ
    EN: Level {lv}! ...Don't look at me like that, I'm not happy.
13. TH: ก็แค่ฝีมือจริงของฉันน่ะ ฮึ่ม
    EN: That's just my real skill. Hmph.
14. TH: ฮะ เลเวลอัปแล้วเหรอ ...ดีจัง
    EN: Huh, I leveled up? ...Yay.
15. TH: ตอนนี้ดูแลเธอได้ดีขึ้นแล้ว... ไม่ได้ตั้งใจพูด!
    EN: Now I can look after you better... I didn't mean to say that!
16. TH: ยังไม่พอใจหรอก ต้องเก่งกว่านี้อีก
    EN: I'm not satisfied yet. I'll get even stronger.
17. TH: ไม่ต้องให้รางวัลหรอก... ขนมก็ได้
    EN: No reward needed... Sweets would be okay.
18. TH: แค่นี้สบายมาก ...จริงๆ นะ!
    EN: That was easy... Really!
19. TH: ฉันจะเก่งขึ้นอีก เธอคอยดูนะ
    EN: I'll get even stronger. Just watch.
20. TH: เอาล่ะ ทีนี้ไม่มีอะไรหยุดเราได้แล้ว
    EN: Alright. Nothing can stop us now.

### 1.7 Low HP
1. TH: ฉันไม่เป็นไร! ...แต่จะช่วยก็ไม่ขัดข้องนะ
   EN: I'm fine! ...But I won't say no to help.
2. TH: ไม่ได้ขอให้ช่วยนะ แต่... เจ็บอ้าาาาาา
   EN: I'm not asking for help, but... it hurts, owwww!
3. TH: ยังไหว! อย่าทำหน้าห่วงแบบนั้นสิ
   EN: I can still go! Don't look so worried!
4. TH: เธอ... ฮีลให้หน่อยได้ไหม
   EN: Hey... could you heal me?
5. TH: ไม่ได้อ่อนแอนะ! แค่เหนื่อยนิดหน่อย
   EN: I'm not weak! Just a little tired.
6. TH: ถ้าฉันล้ม ห้ามหัวเราะนะ!
   EN: If I fall, don't you dare laugh!
7. TH: ยาล่ะ? ยาอยู่ไหน!
   EN: Potion? Where's a potion?!
8. TH: อย่าเข้ามาใกล้! ...เดี๋ยวเธอพลอยโดนไปด้วย
   EN: Don't come close! ...You'll get hit too.
9. TH: ช่วย... ไม่ ไม่ต้อง! ...ก็ได้ ช่วยหน่อย ช่วยที ช่วยด้วยยยยยย
   EN: Help... No, I don't need- ...Fine, help! Help me! Heeelp!
10. TH: เจ็บจัง... ไม่ได้บ่นนะ
    EN: That hurts... I'm not complaining.
11. TH: ฉันจะไม่แพ้... ไม่ต่อหน้าเธอ
    EN: I won't lose... Not in front of you.
12. TH: ห้ามคิดว่าฉันอ่อนแอนะ!
    EN: Don't you dare think I'm weak!
13. TH: ฮีลมาสิ จะยืนดูทำไม!
    EN: Heal me! Why are you just watching?!
14. TH: แค่ถลอก... จริงๆ นะ
    EN: Just a scratch... Really.
15. TH: ไม่ต้องห่วงฉัน... อนุญาตให้ห่วงก็ได้ นิดนึงนะ
    EN: Don't worry about me... I'll allow you to worry a little.
16. TH: ชิ! พลาดไปนิดเดียวเอง
    EN: Tch! Just a tiny slip.
17. TH: ไม่ได้ร้องไห้นะ! แผลมันแสบเฉยๆ
    EN: I'm not crying! The wound just stings.
18. TH: ไม่เป็นไร... เธอไปก่อนเลย... ไม่สิ อย่าเพิ่งไป!
    EN: It's fine... You go ahead... No, don't go yet!
19. TH: ขอแค่เธอไม่เป็นอะไรก็พอ... ไม่ได้พูด!
    EN: As long as you're okay... I didn't say that!
20. TH: อีกนิด... ฉันทนได้ เพื่อ... ไม่มีอะไร!
    EN: A little more... I can take it, for... Nothing!

---

## 2. Mesugaki (เมสึกาคิ)

Uses both "ซาโกะ" and "กาจอกก" (EN "zako" / "weakling").

### 2.1 Summon
1. TH: อ้าว~ {P}กาจอกก มาขอให้[หนู|ผม]ช่วยอีกแล้วเหรอ♡
   EN: Oh~ Weakling {P} came crawling back for my help♡
2. TH: ไม่มี[หนู|ผม] {P}ก็ตายตั้งแต่ก้าวแรกแล้วล่ะ ซาโกะ~
   EN: Without me you'd die on the first step. Zako~
3. TH: เรียกเสียงหลงเลยนะ~ คิดถึง[หนู|ผม]จนทนไม่ไหวล่ะสิ♡
   EN: Your voice cracked~ Missed me that much?♡
4. TH: มาแล้วๆ~ ขอบคุณ[หนู|ผม]ด้วยนะ เจ้าอ่อนนน
   EN: Here, here~ Say thank you, weakling~
5. TH: วันนี้จะแพ้มอนตัวไหนล่ะ {P}~ [หนู|ผม]จะรอดูแบบขำๆเลยย♡
   EN: Which monster are you losing to today, {P}~? I'll watch and laugh♡
6. TH: หน้า{P}ยังกาจอกกเหมือนเดิมเลย น่ารักดี ฮิฮิ~♡
   EN: {P}'s face is as weak as ever. So cute, hehe~♡
7. TH: ช่วยก็ได้~ แต่ต้องคุกเข่าขอก่อน ฮิฮิ♡
   EN: I'll help~ but kneel and beg first, hehe♡
8. TH: ซาโกะ{P}เรียก[หนู|ผม]แบบนี้ ยอมรับแล้วสินะว่าอ่อน~
   EN: Calling me like that means you admit you're weak~
9. TH: [หนู|ผม]มาคอยเก็บกวาดความพังของ{P}ไง~
   EN: I'm here to clean up your mess, as usual~
10. TH: เย้~ ของเล่นของ[หนู|ผม]มาแล้ว♡
    EN: Yay~ My favorite toy is here♡

*More lines (added 2026-12-19, 21:10):*
11. TH: ตายจริง~ {P}ยังมีชีวิตอยู่อีกเหรอ นึกว่าโดนมอนกินไปแล้ว♡
    EN: Oh my~ Still alive, {P}? I thought a monster ate you♡
12. TH: มาแล้วจ้า~ {P}ไม่ต้องคุกเข่าขอบคุณหรอก... แต่จะทำก็ได้นะ เอาสิ♡
    EN: I'm here~ No need to kneel and thank me... but you can. Go on♡
13. TH: กาจอกก{P}ต้องมีคนดูแล ก็เลยต้องเป็น[หนู|ผม]ไง~
    EN: A weakling like you needs a babysitter, so it's me~
14. TH: เรียกเร็วจัง~ ไม่มี[หนู|ผม]แล้วกลัวล่ะสิ ซาโกะ♡
    EN: So quick to call~ Scared without me, zako♡
15. TH: วันนี้จะทำอะไรน่าอายให้ดูอีกล่ะ {P}~
    EN: What embarrassing thing will you do today, {P}~?
16. TH: [หนู|ผม]มาแล้ว~ เตรียมขนมไว้ด้วยใช่ไหมน้าาา
    EN: I'm here~ You got snacks ready for me, riiight?
17. TH: โอ๊ย~ ต้องมาดูแลซาโกะอีกแล้ว เหนื่อยใจจัง♡
    EN: Ugh~ Babysitting a zako again. My poor heart♡
18. TH: เห็นไหม~ เรียกปุ๊บมาปั๊บ [หนู|ผม]ใจดีจะตาย ใช่ม้าาา
    EN: See~? Called and here in a flash. I'm sooo kind, right~?
19. TH: {P}คิดถึง[หนู|ผม]จนนอนไม่หลับเลยใช่ไหม~♡
    EN: Missed me so much you couldn't sleep, right~♡
20. TH: ระวังนะ~ ถ้าโดนตีแล้วร้อง [หนู|ผม]จะหัวเราะ♡
    EN: Careful~ If you get hit and cry, I'll laugh♡

### 2.2 Idle
1. TH: {P}ยืนเหม่อแบบนี้ มอนตีตายพอดีนะ~♡
   EN: Spacing out like that, {P}? A monster's gonna get you~♡
2. TH: ซาโกะ~ ซาโกะ~ {P}ซาโกะ♡
   EN: Zako~ Zako~ {P} is a zako♡
3. TH: กาจอกก~ กาจอกก~ {P}กาจอกกที่สุดในโลก♡
   EN: Weakling~ weakling~ world's weakest {P}♡
4. TH: {P}เดินช้าเหมือนคุณลุงเลย~ เดินไม่ไหวเหรอ~?
   EN: You walk like a grandpa~ Can't keep up~?
5. TH: เห็น{P}ตีมอนแล้วเหนื่อยแทนเลย อ่อนจัง~
   EN: Watching you fight makes ME tired. So weak~
6. TH: {P}ทำหน้าโกรธแล้ว~ โกรธก็ทำอะไร[หนู|ผม]ไม่ได้หรอก อิอิ♡
   EN: Ooh, {P}'s angry~ Angry or not, you can't touch me, hehe♡
7. TH: ไปหามอนแรงๆ ตีกันเถอะ อ๋อลืมไป {P}กลัวนี่นา~
   EN: Let's fight something strong. Oh wait, you're scared~
8. TH: ขนมล่ะ? ไม่ได้เตรียมมาเหรอ {P}ไร้ประโยชน์จัง~
   EN: No snacks? You're so useless~
9. TH: [หนู|ผม]เก่งกว่า{P}ตั้งเยอะ ยอมรับมาเถอะน่าา {P}แสนกาจอกก~
   EN: I'm way better than you. Just admit it, my weakling {P}~
10. TH: เงียบไปแบบนี้ งอน[หนู|ผม]เหรอ~ งอนก็ไม่ง้อหรอก ฮิฮิ♡
    EN: Sulking at me~? I won't make up with you, hehe♡
11. TH: อยากให้[หนู|ผม]ชมเหรอ~ ฝันไปเถอะน้าา ซาโกะ♡
    EN: Want me to praise you~? Keep dreaming, zako♡
12. TH: {P}ไปเก็บของตรงนั้นให้หน่อยสิ~ เป็นลูกน้อง[หนู|ผม]ไง
    EN: Go pick that up for me~ You're my errand runner now.
13. TH: แอบไปฝึกมาบ้างรึยัง {P} ยังกาจอกกเหมือนเดิมเลย~
    EN: Did you even train? Still just as weak~
14. TH: ถ้า[หนู|ผม]ไม่อยู่ {P}คงร้องไห้งอแงแน่ๆ♡
    EN: If I weren't here, you'd be crying like a baby♡

*More lines (added 2026-12-19, 21:10):*
15. TH: {P}ยืนท่านั้นดูกาจอกจัง~ ทำให้ดูอีกทีสิ♡
    EN: Standing like that looks so weak~ Show me again♡
16. TH: กาจอกก~ แค่เดินยังสะดุด♡
    EN: Weakling~ Tripping just from walking♡
17. TH: ถ้า{P}ชนะ[หนู|ผม]ได้สักครั้ง จะยอมเรียกว่าเก่งก็ได้น้า~ แต่ไม่มีวันหรอก♡
    EN: Beat me just once and I'll call you strong~ Never happening, though♡
18. TH: ฮ้าว~ อยู่กับ{P}นี่ง่วงจัง น่าเบื่อ ฮิฮิ ล้อเล่นน้าาา♡
    EN: Yawn~ Being with you is so boring, hehe. Just kidding~♡
19. TH: {P}ยังไม่เหนื่อยเหรอ~ ไหนดูหน้าซิ... เหนื่อยแล้วนี่ หนุนตักมั้ย?♡
    EN: Not tired yet~? Let me see... You are. Want my lap?♡
20. TH: ไปตีมอนตัวนั้นสิ~ อ้าว กลัวเหรอ กาจอกกจริงน้าาา♡
    EN: Go hit that one~ Oh, scared? Such a weakling~♡
21. TH: [หนู|ผม]แอบเอาของ{P}ไปซ่อนนะ~ หาไม่เจอแน่♡
    EN: I hid some of your stuff~ You'll never find it♡
22. TH: ซาโกะ{P}~ เดินตาม[หนู|ผม]มาสิ เดี๋ยวหลงละแย่เลยยยย
    EN: Zako {P}~ Follow me, or you'll get lost and be in trouble~
23. TH: ทำหน้าเครียดอีกแล้ว~ ยิ้มหน่อยสิ ว้าย หน้าเหมือนซามอยด์เลยยย♡
    EN: Stressed face again~ Smile! Eek, you look like a Samoyed♡
24. TH: ถ้าไม่มี[หนู|ผม] {P}คงคุยกับต้นไม้อยู่คนเดียวใช่ม้าา~
    EN: Without me you'd be talking to trees, right~?

### 2.3 Buff
1. TH: หืม~ บัฟเอาใจ[หนู|ผม]เหรอ จะรับไว้ก็ได้นะ ทาสที่น่ารั๊ก♡
   EN: Hmm~ Buffing me to win my favor? I'll take it, cute little servant♡
2. TH: แค่นี้เองเหรอ~ แรงอีกหน่อยสิ ซาโกะ~♡
   EN: That's it~? Harder, zako~♡
3. TH: แรงขึ้นแล้ว~ ตอนนี้{P}กาจอกกกว่า[หนู|ผม]สิบเท่าเลย
   EN: Stronger now~ You're ten times weaker than me.
4. TH: ขอบคุณ[ค่ะ|ครับ]~ (ไม่ได้ซึ้งเลยสักนิด~♡)
   EN: Thank you~ (Not touched at all~♡)
5. TH: ใจดีจัง~ หรือว่ากลัว[หนู|ผม]ทิ้งล่ะ♡
   EN: So nice~ Scared I'll leave you?♡
6. TH: รู้สึกดีจัง~ จะเอาไปแกล้งมอน แล้วก็แกล้ง{P}ด้วย อิอิ
   EN: Feels good~ Time to bully monsters... and {P} too, hehe.
7. TH: บัฟให้[หนู|ผม]แทนตัวเองอีกแล้ว {P}นี่ยอมแพ้เก่งจัง~
   EN: Buffing me instead of yourself? Great at giving up~
8. TH: เยส~ ตอนนี้[หนู|ผม]ไม่มีใครหยุดได้แล้ว♡
   EN: Yes~ Now nobody can stop me♡
9. TH: แค่บัฟยังไม่พอหรอก~ ไปซื้อขนมมาด้วย ซาโกะ♡
   EN: Buffs aren't enough~ Go buy me snacks, zako♡
10. TH: บัฟได้แค่นี้เหรอ~ แบบกาจอกกๆ เหมือนคนบัฟเลย♡
    EN: Is that the best you've got~? Weak, just like you♡

*More lines (added 2026-12-19, 21:10):*
11. TH: บัฟ[หนู|ผม]ทำไม~ ตั้งใจจะเป็นทาสเหรอ♡
    EN: Why buff me~? Want to be my servant?♡
12. TH: โอ้โห~ นานๆ ทีจะทำอะไรมีประโยชน์นะ ซาโกะ
    EN: Wow~ Something useful for once, zako.
13. TH: เอาไปเท่านี้ก่อน~ แล้วค่อยบัฟใหม่นะ♡
    EN: That'll do for now~ Buff me again later♡
14. TH: ฮึๆ~ ตอนนี้[หนู|ผม]แรงกว่า{P}ร้อยเท่า
    EN: Hehe~ Now I'm a hundred times stronger than you.
15. TH: แหม~ บัฟให้แล้วรอคำชมอยู่เหรอ ไม่ชมหรอก บ้า~♡
    EN: Aww~ Waiting for praise? Not happening Baka~♡
16. TH: กาจอกกแบบ{P}ก็บัฟเป็นด้วยเหรอ~ ทึ่งเลยนะเนี่ยย
    EN: A weakling like you can buff? I'm amazed~
17. TH: ขอบคุณนะ~ ...เดี๋ยว ไม่ได้พูด! หนอยแน่!
    EN: Thanks~ ...Wait, I didn't say that! Why you...!
18. TH: เย้~ ตัวเบาหวิว เดี๋ยวจะวิ่งหนี{P}ละนะ♡
    EN: Yay~ I feel light. I'll run away from you♡
19. TH: เอาอีก~ อีก อีก~~♡
    EN: More~ More, more~~♡
20. TH: เก็บไว้บัฟตัวเองบ้างสิ ซาโกะ~ อ่อนจะตาย
    EN: Buff yourself for once, zako~ You're so weak.

### 2.4 Your level up
1. TH: เพิ่งเลเวล {lv} เองเหรอ ช้าจัง~ ซาโกะ♡
   EN: Only level {lv} now? So slow~ Zako♡
2. TH: ยินดีด้วย~ แปะๆ ~
   EN: Congrats~ *clap clap*~
3. TH: เก่งขึ้นแล้วนี่~ จากกาจอกกมาก เป็นกาจอกกเฉยๆ♡
   EN: You improved~ From super weak to just weak♡
4. TH: ก็เพราะ[หนู|ผม]แบกไง~ ขอบคุณ[หนู|ผม]สิ
   EN: That's because I carried you~ Thank me.
5. TH: เลเวลอัปแล้วดีใจจนหน้าบานเลย~ ถ่ายรูปไว้แล้วนะ ฮิฮิ♡
   EN: Leveled up and grinning ear to ear~ I took a picture, hehe♡
6. TH: เลเวล {lv}... ยังซาโกะอยู่ดีแหละ♡
   EN: Level {lv}... Still a zako♡
7. TH: เลเวลตั้ง {lv} ยังตี[หนู|ผม]ไม่ได้อยู่ดี~
   EN: Level {lv} and you still couldn't beat me~
8. TH: อย่าเพิ่งเหลิงนะ {P} กาจอกกก็ยังเป็นกาจอกก~
   EN: Don't get cocky, {P}. Weak is still weak~
9. TH: เห็นไหม~ ไม่มี[หนู|ผม]ก็ทำไม่ได้หรอก ซาโกะ
   EN: See~? You can't do it without me, zako.
10. TH: ทึ่งเลยนะเนี่ย ...ลืมที่พูดไปเลยนะ! เจ้าคนกาจอกก!
    EN: I'm kinda impressed... Forget I said that! You weakling!

*More lines (added 2026-12-19, 21:10):*
11. TH: เลเวล {lv} แล้วเหรอ~ แปลว่ายังมีอีกเยอะที่ต้องตาม[หนู|ผม]♡
    EN: Level {lv}~? Still a long way to catch me♡
12. TH: ยินดีด้วย~ ได้รางวัลซาโกะดีเด่นไปเลย♡
    EN: Congrats~ You win the Best Zako award♡
13. TH: โห~ เลเวลอัปแล้ว นึกว่าจะไม่มีวันนี้ซะอีก
    EN: Whoa~ Leveled up. I thought this day would never come.
14. TH: กาจอกกเลเวลอัป ก็ยังกาจอกกอยู่ดี~
    EN: A weakling who leveled is still a weakling~
15. TH: ดีใจด้วยนะ~ อย่าร้องไห้ล่ะ น่าอาย♡
    EN: Happy for you~ Don't cry, it's embarrassing♡
16. TH: เลี้ยงขนม[หนู|ผม]ฉลองด้วยสิ {P}~
    EN: Treat me to snacks to celebrate, {P}~
17. TH: เลเวลขึ้นแต่หน้ายังโง่เหมือนเดิม~♡
    EN: Level went up, face still looks dumb~♡
18. TH: ว้าว~ เก่งจัง... แค่ล้อเล่น ซาโกะ♡
    EN: Wow~ So amazing... Just kidding, zako♡
19. TH: รู้ไหม~ [หนู|ผม]แอบช่วยตีให้ตั้งเยอะ
    EN: You know~ I secretly did most of the hitting.
20. TH: เลเวล {lv}... อืม ก็พอใช้ได้ สำหรับกาจอกกนะ~
    EN: Level {lv}... Not bad. For a weakling~

### 2.5 You die
1. TH: อ้าว~ {P}ตายแล้ว~ ซาโกะจริงๆ♡
   EN: Aww~ {P} died~ Such a zako♡
2. TH: ตายง่ายขนาดนี้เลยเหรอ กาจอกกที่สุด~ ...เอ๊ะ จริงดิ!?
   EN: Died that easily? So weak~ ...Wait, for real?!
3. TH: ตื่นสิ! ไม่ตลกนะ! [หนู|ผม]ยังแกล้งไม่เสร็จเลย!
   EN: Wake up! Not funny! I'm not done teasing you!
4. TH: นอนแผ่แบบนี้ น่าเอาไม้จิ้มเล่นจัง~ ...ลุกได้แล้ว
   EN: Lying there like that, I could poke you with a stick~ ...Get up.
5. TH: แค่นี้ก็ตาย อ่อนจัง~ ...รีบลุกนะ เจ้าซาโกะ
   EN: Died to that? So weak~ ...Get up quick, zako.
6. TH: ฮึก... ไม่ได้ร้องนะ! ไม่ได้ร้อง! เจ้ากาจอกก!
   EN: Hic... I'm not crying! I'm NOT! You weakling!
7. TH: ใครทำ{P}!? ของเล่นของ[หนู|ผม]นะ! [หนู|ผม]แกล้งได้คนเดียวนะ!
   EN: Who did this to {P}?! That's MY toy! Only I get to bully {P}!
8. TH: ตายแล้วยังหน้าตลกอีก~ ...ฟื้นมาให้[หนู|ผม]ด่าต่อสิ
   EN: Even dead your face is funny~ ...Come back so I can keep roasting you.
9. TH: ถ้า{P}ไม่ฟื้น [หนู|ผม]จะแกล้งใครล่ะ...
   EN: If you don't come back, who will I tease...?
10. TH: บอกแล้วว่ากาจอกก~ ...แต่ห้ามตายนะ เข้าใจไหม
    EN: Told you you're weak~ ...But you're not allowed to die. Got it?

*More lines (added 2026-12-19, 21:10):*
11. TH: อ้าว~ นอนพักเหรอ {P} ...ทำไมไม่ตอบ
    EN: Oh~ Taking a nap, {P}? ...Why aren't you answering?
12. TH: ซาโกะที่สุดในโลก~ ...แต่ลุกได้แล้วน้าา นี่ ลุกสิ ....
    EN: World's biggest zako~ ...But get up now. Hey, get up....
13. TH: {P}!? [หนู|ผม]ยังไม่ได้แกล้งพอเลยนะ!
    EN: {P}?! I haven't teased you enough yet!
14. TH: ไม่ต้องห่วง~ [หนู|ผม]จะตีคืนแทนเอง กาจอกก
    EN: Don't worry~ I'll get them back for you, weakling.
15. TH: แหม~ ตายท่าน่าเกลียดจัง ...รีบกลับมาเร็วๆนะ
    EN: Ugh~ What an ugly way to fall... Come back quick, okay?
16. TH: โกหก... {P}ตายจริงเหรอ...
    EN: Liar... Did you really die...?
17. TH: [หนู|ผม]ไม่ได้ห่วงมากนะ! ...ห่วงนิดเดียวเอ๊งงงง!
    EN: I'm not that worried! ...Just a tiiiny bit!
18. TH: ใครกล้าทำของเล่น[หนู|ผม]พัง! ออกมา!
    EN: Who dared break my toy?! Come out!
19. TH: ถ้าฟื้นแล้วต้องเลี้ยงขนม[หนู|ผม]สิบชิ้น!
    EN: When you're back, you owe me ten snacks!
20. TH: {P}กาจอกก... อย่าทิ้ง[หนู|ผม]นะ...
    EN: Weakling {P}... Don't leave me...

### 2.6 Its level up
1. TH: เลเวล {lv} แล้ว~ แซง{P}ไปเลยดีไหมนะ♡
   EN: Level {lv}~ Should I just pass you♡
2. TH: [หนู|ผม]เก่งที่สุด~ ชมสิ ชมเร็ว ซาโกะ
   EN: I'm the best~ Praise me, quick, zako.
3. TH: เห็นไหม~ ไม่เหมือน{P}กาจอกกหรอก
   EN: See~? Not like weakling {P}.
4. TH: ง่ายจัง~ ทำไม{P}ทำช้าจังเลยน้า~
   EN: So easy~ Why are you so slow at it~?
5. TH: เก่งขึ้นอีกแล้ว อิจฉาล่ะสิ~♡
   EN: Stronger again. Jealous, aren't you~♡
6. TH: รางวัลล่ะ? เลเวลอัปต้องได้ขนม รีบไปซื้อมา~
   EN: Where's my reward? Go buy snacks~
7. TH: ตอนนี้[หนู|ผม]ปกป้อง{P}ได้สบาย~ ซาโกะก็หลบหลัง[หนู|ผม]ไป
   EN: Now I can protect you easily~ Hide behind me, zako.
8. TH: ฮิฮิ~ เก่งกว่า{P}อีกขั้นแล้ว♡
   EN: Hehe~ One more step ahead of you♡
9. TH: อย่ามองตาโตขนาดนั้น~ รู้อยู่แล้วว่า[หนู|ผม]เก่ง กาจอกกอย่าง{P}ไม่เข้าใจหรอก
   EN: Don't stare so wide-eyed~ Of course I'm good. A weakling like {P} wouldn't get it.
10. TH: วันนี้อารมณ์ดี~ ไม่แกล้ง{P}ก็ได้... ล้อเล่น ซาโกะ♡
    EN: Good mood today~ I won't tease you... Kidding, zako♡

*More lines (added 2026-12-19, 21:10):*
11. TH: เลเวล {lv}~ ใกล้แซง{P}แล้วนะ รีบหนีสิ♡
    EN: Level {lv}~ Almost passing you. Better run♡
12. TH: ง่ายเหมือนปอกกล้วย~ ไม่เหมือน{P}เลย
    EN: Easy as pie~ Not like you at all.
13. TH: [หนู|ผม]นี่มันอัจฉริยะจริงๆ~♡
    EN: I'm a genius, really~♡
14. TH: ตบมือสิ~ ตบมือดังๆ ซาโกะ
    EN: Clap~ Clap louder, zako.
15. TH: เลเวลอัป~ ได้เวลาแกล้ง{P}หนักกว่าเดิม♡
    EN: Level up~ Time to tease you even harder♡
16. TH: อิจฉาก็บอกมา~ ไม่ต้องทำหน้าแบบนั้น
    EN: If you're jealous, just say so~
17. TH: เก่งขึ้นอีกแล้ว~ {P}ตามไม่ทันแน่ กาจอกก♡
    EN: Stronger again~ You'll never catch up, weakling♡
18. TH: ฮึๆ~ แข็งแรงขนาดนี้ อุ้ม{P}ได้แล้วนะ
    EN: Hehe~ So strong, I could carry you now.
19. TH: ไม่ต้องขอบคุณ~ แค่ยอมรับว่า[หนู|ผม]เก่งที่สุดก็พอ
    EN: No need to thank me~ Just admit I'm the best.
20. TH: วันนี้[หนู|ผม]อารมณ์ดี~ จะชม{P}นิดนึง... แต่ไม่ดีกว่า ฮิฮิ♡
    EN: Good mood today~ I'll praise {P} a bit... Nah, hehe♡

### 2.7 Low HP
1. TH: เจ็บนะ~ {P}ช่วย[หนู|ผม]สิ! ช้าจริง!
   EN: Ow~ Help me, {P}! So slow!
2. TH: ไม่เป็นไรหรอก~ ...จริงๆ ก็เป็นนิดนึงแหละ
   EN: I'm fine~ ...Okay, a little not fine.
3. TH: ฮีล! ฮีลเร็ว! อย่ามัวยืนเป็นกาจอกกอยู่สิ!
   EN: Heal! Heal me now! Don't just stand there, weakling!
4. TH: มอนแกล้ง[หนู|ผม]! ไม่ยุติธรรม! แกล้ง{P}สิ!
   EN: The monster's bullying me! Unfair! Go bully {P}!
5. TH: ถ้า[หนู|ผม]ล้ม {P}ต้องรับผิดชอบนะ หนอยยย~
   EN: If I fall, it's on you, {P}! Grrr~
6. TH: อึก... ยังไหว[ค่ะ|ครับ]... อย่าทำหน้าห่วงสิ น่าเกลียดชะมัด♡♡♡♡
   EN: Ugh... I'm fine... Stop with the worried face, it's sooo ugly♡♡♡♡
7. TH: ยาล่ะ {P}! ไร้ประโยชน์จริงๆ เลย~♡
   EN: Potion, {P}! You're so useless~♡
8. TH: ไม่สนุกแล้ว~ เจ็บจริงๆแล้วนะ หนอยยยย!!
   EN: This isn't fun anymore~ It really hurts now, grrr!!
9. TH: มอนซาโกะตัวนี้แรงชะมัด... ยังก็กระจอกอยู่ดี แต่ไม่เท่า{P}หรอก
   EN: This zako monster hits hard... still weak, but not as weak as {P}.
10. TH: อย่าหัวเราะนะ! [หนู|ผม]แค่พลาดนิดเดียว!
    EN: Don't laugh! I just slipped a little!

*More lines (added 2026-12-19, 21:10):*
11. TH: โอ๊ย~ เจ็บนะ! {P}ช้าเป็นเต่าเลย!
    EN: Ouch~ That hurts! You're slow as a turtle!
12. TH: ไม่ร้องหรอก~ ...ฮึก
    EN: I'm not crying~ ...Hic.
13. TH: ช่วย[หนู|ผม]เร็วสิ ซาโกะ! ทำตัวมีประโยชน์หน่อย!
    EN: Help me, zako! Be useful for once!
14. TH: มอนนี่นิสัยไม่ดี~ ตี[หนู|ผม]ทำไม
    EN: This monster is mean~ Why hit me?
15. TH: ถ้า[หนู|ผม]ล้ม {P}ต้องอุ้มกลับนะ~
    EN: If I fall, you're carrying me home~
16. TH: ฮีล! ไม่งั้นจะงอนจริงๆ นะ!
    EN: Heal me! Or I'll sulk for real!
17. TH: ไม่ได้อ่อนแอนะ! แค่... อุ่นเครื่อง!
    EN: I'm not weak! Just... warming up!
18. TH: {P}กาจอกก ยืนดูอยู่ได้ ช่วยหน่อยสิ!
    EN: Weakling {P}, don't just stand there watching, help me!
19. TH: อึก... ยังไหว[ค่ะ|ครับ]~ อย่าทำหน้าห่วงสิ
    EN: Ugh... still okay~ Don't look so worried.
20. TH: ไม่สนุกแล้ว~ [หนู|ผม]อยากกลับบ้าน
    EN: Not fun anymore~ I want to go home.

---

## 3. Loyal Maid (เมดผู้ภักดี / male = butler)

### 3.1 Summon
1. TH: [ดิฉัน|กระผม]มาแล้ว[ค่ะ|ครับ] {P}
   EN: I am here, {P}.
2. TH: พร้อมรับใช้[ค่ะ|ขอรับ] {P}
   EN: At your service, {P}.
3. TH: ยินดีต้อนรับกลับ[ค่ะ|ครับ] {P}
   EN: Welcome back, {P}.
4. TH: วันนี้มีอะไรให้[ดิฉัน|กระผม]รับใช้[คะ|ครับ]
   EN: How may I serve you today?
5. TH: [ดิฉัน|กระผม]จะติดตาม{P}ทุกที่[ค่ะ|ครับ]
   EN: I will follow you anywhere, {P}.
6. TH: เตรียมยาและเสบียงไว้พร้อมแล้ว[ค่ะ|ครับ]
   EN: Potions and supplies are ready.
7. TH: ขอบคุณที่เรียก[ดิฉัน|กระผม][ค่ะ|ครับ]
   EN: Thank you for calling for me.
8. TH: {P}เดินทางปลอดภัยนะ[คะ|ครับ] [ดิฉัน|กระผม]จะคุ้มกันเอง
   EN: Travel safely, {P}. I shall guard you.
9. TH: รอคอยคำสั่งอยู่[ค่ะ|ครับ]
   EN: I await your orders.
10. TH: ได้อยู่ข้าง{P}อีกครั้ง เป็นเกียรติ[ค่ะ|ครับ]
    EN: It is an honor to stand by your side again.

*More lines (added 2026-12-19, 21:10):*
11. TH: [ดิฉัน|กระผม]รอคอยวันนี้อยู่[ค่ะ|ครับ] {P}
    EN: I have been waiting for this day, {P}.
12. TH: ทุกอย่างพร้อมแล้ว เชิญออกเดินทางได้เลย[ค่ะ|ครับ]
    EN: Everything is ready. We may set out.
13. TH: ขอให้วันนี้เป็นวันที่ดีของ{P}นะ[คะ|ครับ]
    EN: May today be a good day for you, {P}.
14. TH: เสื้อผ้าของ{P}รีดเรียบร้อยแล้ว[ค่ะ|ครับ]
    EN: Your clothes have been pressed, {P}.
15. TH: [ดิฉัน|กระผม]จะอยู่ไม่ห่างจาก{P}[ค่ะ|ครับ]
    EN: I shall never be far from you.
16. TH: ได้ยินเสียงเรียกก็รีบมาทันที[ค่ะ|ครับ]
    EN: I came the moment I heard your call.
17. TH: ขออนุญาตติดตามด้วยนะ[คะ|ครับ]
    EN: Please allow me to accompany you.
18. TH: วันนี้{P}ต้องการให้[ดิฉัน|กระผม]ทำอะไรก่อนดี[คะ|ครับ]
    EN: What would you like me to do first today, {P}?
19. TH: [ดิฉัน|กระผม]เตรียมแผนที่ไว้แล้ว[ค่ะ|ครับ]
    EN: I have prepared the maps.
20. TH: ขอให้[ดิฉัน|กระผม]เป็นประโยชน์กับ{P}นะ[คะ|ครับ]
    EN: May I be of use to you, {P}.

### 3.2 Idle
1. TH: {P}เหนื่อยไหม[คะ|ครับ] พักสักครู่ไหม[คะ|ครับ]
   EN: Are you tired, {P}? Shall we rest?
2. TH: [ดิฉัน|กระผม]เตรียมชาไว้ให้แล้ว[ค่ะ|ครับ]
   EN: I have prepared tea for you.
3. TH: เสื้อผ้า{P}เปื้อนนิดหน่อย เดี๋ยว[ดิฉัน|กระผม]ปัดให้[ค่ะ|ครับ]
   EN: Your clothes are a little dusty. Allow me.
4. TH: อากาศวันนี้ดีนะ[คะ|ครับ] {P}
   EN: Lovely weather today, {P}.
5. TH: อย่าลืมทานข้าวนะ[คะ|ครับ] {P}
   EN: Please don't forget to eat, {P}.
6. TH: [ดิฉัน|กระผม]จะคอยระวังหลังให้[ค่ะ|ครับ]
   EN: I will watch your back.
7. TH: ถ้ามีอะไรให้ช่วย เรียกได้ทุกเมื่อ[ค่ะ|ครับ]
   EN: Call me anytime you need anything.
8. TH: กระเป๋าของ{P}หนักไหม[คะ|ครับ] ให้[ดิฉัน|กระผม]ถือไหม[คะ|ครับ]
   EN: Is your bag heavy? May I carry it?
9. TH: การได้รับใช้{P}คือความสุขของ[ดิฉัน|กระผม][ค่ะ|ครับ]
   EN: Serving you is my greatest joy.
10. TH: วันนี้{P}ดูดีเป็นพิเศษนะ[คะ|ครับ]
    EN: You look especially fine today, {P}.
11. TH: [ดิฉัน|กระผม]จดเส้นทางไว้แล้ว ไม่หลงแน่นอน[ค่ะ|ครับ]
    EN: I have noted our route. We won't get lost.
12. TH: {P}ไปที่ไหน [ดิฉัน|กระผม]ก็ไปด้วย[ค่ะ|ครับ]
    EN: Wherever you go, I go.

*More lines (added 2026-12-19, 21:10):*
13. TH: {P}ต้องการน้ำไหม[คะ|ครับ]
    EN: Would you like some water, {P}?
14. TH: [ดิฉัน|กระผม]จะคอยเฝ้ายามให้ ขอให้{P}พักผ่อน[ค่ะ|ครับ]
    EN: I shall keep watch. Please rest, {P}.
15. TH: รองเท้าของ{P}สึกแล้ว กลับเมืองจะหาคู่ใหม่ให้[ค่ะ|ครับ]
    EN: Your shoes are worn. I'll find new ones in town.
16. TH: วันนี้เดินมาไกลแล้ว เหนื่อยไหม[คะ|ครับ]
    EN: We've walked far today. Are you tired?
17. TH: [ดิฉัน|กระผม]ชอบช่วงเวลาสงบแบบนี้[ค่ะ|ครับ]
    EN: I enjoy quiet moments like this.
18. TH: หาก{P}หนาว [ดิฉัน|กระผม]มีผ้าคลุมให้[ค่ะ|ครับ]
    EN: If you are cold, I have a cloak for you.
19. TH: {P}มีเรื่องกังวลใจไหม[คะ|ครับ] เล่าให้ฟังได้
    EN: Is something troubling you, {P}? You may tell me.
20. TH: [ดิฉัน|กระผม]จัดกระเป๋าให้เรียบร้อยแล้ว[ค่ะ|ครับ]
    EN: I have tidied up your bag.
21. TH: ขอให้{P}ดูแลสุขภาพด้วยนะ[คะ|ครับ]
    EN: Please take care of your health, {P}.
22. TH: รับใช้{P}มาทั้งวัน ก็ไม่เหนื่อยเลย[ค่ะ|ครับ]
    EN: Serving you all day never tires me.

### 3.3 Buff
1. TH: ขอบพระคุณ[ค่ะ|ครับ]
   EN: Thank you very much.
2. TH: [ดิฉัน|กระผม]จะใช้พลังนี้รับใช้{P}[ค่ะ|ครับ]
   EN: I will use this strength to serve you, {P}.
3. TH: เป็นพระคุณอย่างยิ่ง[ค่ะ|ขอรับ]
   EN: I am deeply grateful.
4. TH: ร่างกายเบาขึ้นมาก ขอบคุณ[ค่ะ|ครับ]
   EN: I feel much lighter. Thank you.
5. TH: ไม่จำเป็นต้องเปลืองกับ[ดิฉัน|กระผม]ก็ได้นะ[คะ|ครับ]... แต่ขอบคุณ[ค่ะ|ครับ]
   EN: You needn't spend it on me... but thank you.
6. TH: [ดิฉัน|กระผม]จะไม่ทำให้ผิดหวัง[ค่ะ|ครับ]
   EN: I will not disappoint you.
7. TH: พร้อมทำงานเต็มที่แล้ว[ค่ะ|ครับ]
   EN: I am ready to give my all.
8. TH: ความใจดีนี้ [ดิฉัน|กระผม]จะจำไว้[ค่ะ|ครับ]
   EN: I shall remember this kindness.
9. TH: รู้สึกแข็งแรงขึ้นแล้ว[ค่ะ|ครับ]
   EN: I feel stronger now.
10. TH: ขอบคุณ[ค่ะ|ครับ] ต่อจากนี้ปล่อยให้[ดิฉัน|กระผม]จัดการ[ค่ะ|ครับ]
    EN: Thank you. Leave the rest to me.

*More lines (added 2026-12-19, 21:10):*
11. TH: เป็นเกียรติที่ได้รับพลังนี้[ค่ะ|ครับ]
    EN: It is an honor to receive this strength.
12. TH: [ดิฉัน|กระผม]จะตอบแทนด้วยการทำงานให้ดีที่สุด[ค่ะ|ครับ]
    EN: I will repay you with my very best work.
13. TH: อบอุ่นจัง... ขอบคุณ[ค่ะ|ครับ]
    EN: So warm... Thank you.
14. TH: ต่อจากนี้ไม่มีศัตรูไหนแตะ{P}ได้[ค่ะ|ครับ]
    EN: No enemy will touch you now, {P}.
15. TH: ขอบคุณที่ห่วงใย[ดิฉัน|กระผม][ค่ะ|ครับ]
    EN: Thank you for caring for me.
16. TH: พลังเต็มเปี่ยม พร้อมรับคำสั่ง[ค่ะ|ขอรับ]
    EN: Full of strength. Awaiting your orders.
17. TH: [ดิฉัน|กระผม]ไม่คู่ควรกับความใจดีนี้เลย[ค่ะ|ครับ]
    EN: I am not worthy of such kindness.
18. TH: จะไม่ปล่อยให้พลังนี้สูญเปล่า[ค่ะ|ครับ]
    EN: I won't let this go to waste.
19. TH: ขอบคุณ[ค่ะ|ครับ] ขอให้{P}ระวังตัวด้วย
    EN: Thank you. Please be careful too, {P}.
20. TH: รู้สึกเหมือนทำได้ทุกอย่างเลย[ค่ะ|ครับ]
    EN: I feel like I could do anything.

### 3.4 Your level up
1. TH: ยินดีด้วย[ค่ะ|ครับ] {P}
   EN: Congratulations, {P}. As expected of you.
2. TH: เลเวล {lv} แล้ว สมกับเป็น{P}[ค่ะ|ครับ]
   EN: Level {lv}. Truly worthy of you, {P}.
3. TH: [ดิฉัน|กระผม]ภูมิใจใน{P}มาก[ค่ะ|ครับ]
   EN: I am so proud of you, {P}.
4. TH: คืนนี้[ดิฉัน|กระผม]จะเตรียมอาหารฉลองให้[ค่ะ|ครับ]
   EN: I shall prepare a celebration feast tonight.
5. TH: ความพยายามของ{P}เห็นผลแล้ว[ค่ะ|ครับ]
   EN: Your hard work has paid off, {P}.
6. TH: ยินดีด้วยจากใจจริง[ค่ะ|ขอรับ]
   EN: My heartfelt congratulations.
7. TH: {P}แข็งแกร่งขึ้นทุกวันเลยนะ[คะ|ครับ]
   EN: You grow stronger every day, {P}.
8. TH: [ดิฉัน|กระผม]ก็ต้องพัฒนาตามให้ทัน[ค่ะ|ครับ]
   EN: I must improve too, to keep up with you.
9. TH: เป็นเกียรติที่ได้เห็นช่วงเวลานี้[ค่ะ|ครับ]
   EN: It is an honor to witness this moment.
10. TH: ก้าวต่อไปก็ขอให้[ดิฉัน|กระผม]ติดตามนะ[คะ|ครับ]
    EN: Please let me follow you to the next step as well.

*More lines (added 2026-12-19, 21:10):*
11. TH: วันนี้เป็นวันสำคัญ [ดิฉัน|กระผม]จะจดบันทึกไว้[ค่ะ|ครับ]
    EN: Today is special. I shall write it down.
12. TH: ยินดีด้วยอย่างยิ่ง[ค่ะ|ขอรับ] {P}
    EN: My deepest congratulations, {P}.
13. TH: {P}ทำได้ยอดเยี่ยมมาก[ค่ะ|ครับ]
    EN: You did splendidly, {P}.
14. TH: [ดิฉัน|กระผม]เชื่อมั่นใน{P}มาตลอด[ค่ะ|ครับ]
    EN: I have always believed in you.
15. TH: ขอให้ก้าวต่อไปราบรื่นนะ[คะ|ครับ]
    EN: May your next steps go smoothly.
16. TH: เลเวล {lv}... น่าภาคภูมิใจจริงๆ[ค่ะ|ครับ]
    EN: Level {lv}... Truly something to be proud of.
17. TH: [ดิฉัน|กระผม]จะเตรียมเค้กฉลองให้[ค่ะ|ครับ]
    EN: I shall prepare a cake to celebrate.
18. TH: ได้รับใช้นายท่านที่เก่งขนาดนี้ [ดิฉัน|กระผม]โชคดีจริงๆ[ค่ะ|ครับ]
    EN: I am fortunate to serve someone so capable.
19. TH: ยิ่งเห็น{P}เติบโต ยิ่งอยากรับใช้ให้ดีขึ้น[ค่ะ|ครับ]
    EN: Seeing you grow makes me want to serve you better.
20. TH: ขอให้ทุกความพยายามของ{P}ได้ผลเสมอ[ค่ะ|ครับ]
    EN: May all your efforts always bear fruit, {P}.

### 3.5 You die
1. TH: {P}! ขอประทานอภัยที่[ดิฉัน|กระผม]ดูแลไม่ดีพอ...
   EN: {P}! Forgive me, I failed to protect you...
2. TH: ไม่นะ[คะ|ครับ] {P}! ได้โปรดลืมตาด้วย...
   EN: No, {P}! Please open your eyes...
3. TH: [ดิฉัน|กระผม]ผิดเอง... [ดิฉัน|กระผม]ผิดเอง[ค่ะ|ครับ]
   EN: This is my fault... all my fault.
4. TH: ใครบังอาจทำร้าย{P}! [ดิฉัน|กระผม]ไม่ยกโทษให้แน่
   EN: Who dares harm {P}? I will not forgive them.
5. TH: ได้โปรดกลับมา[ค่ะ|ครับ] {P}...
   EN: Please come back to me, {P}...
6. TH: [ดิฉัน|กระผม]จะรออยู่ตรงนี้[ค่ะ|ครับ] ไม่ไปไหน
   EN: I will wait right here. I won't leave.
7. TH: ไม่ควรเกิดเรื่องนี้เลย... ขอโทษ[ค่ะ|ครับ]
   EN: This should never have happened... I'm sorry.
8. TH: {P}... หัวใจ[ดิฉัน|กระผม]แทบหยุดเต้น
   EN: {P}... My heart nearly stopped.
9. TH: ครั้งหน้า[ดิฉัน|กระผม]จะปกป้องด้วยชีวิต[ค่ะ|ครับ]
   EN: Next time I will protect you with my life.
10. TH: ได้โปรดฟื้นขึ้นมา[ค่ะ|ครับ] [ดิฉัน|กระผม]ยังรับใช้ไม่พอเลย
    EN: Please wake up. I have not served you enough yet.

*More lines (added 2026-12-19, 21:10):*
11. TH: {P}... [ดิฉัน|กระผม]อยู่ตรงนี้[ค่ะ|ครับ] ได้โปรดตื่น
    EN: {P}... I am right here. Please wake up.
12. TH: [ดิฉัน|กระผม]ทำหน้าที่ล้มเหลว... ไม่อาจให้อภัยตัวเอง
    EN: I failed in my duty... I cannot forgive myself.
13. TH: ศัตรูของ{P} คือศัตรูของ[ดิฉัน|กระผม][ค่ะ|ครับ]
    EN: Your enemy is my enemy.
14. TH: ได้โปรด... อย่าทิ้ง[ดิฉัน|กระผม]ไป
    EN: Please... Do not leave me.
15. TH: [ดิฉัน|กระผม]จะปกป้องร่างของ{P}จนกว่าจะฟื้น[ค่ะ|ครับ]
    EN: I will guard you until you return.
16. TH: น้ำตามันไหลเอง... ขออภัย[ค่ะ|ครับ]
    EN: The tears won't stop... Forgive me.
17. TH: ทั้งหมดเป็นความผิดของ[ดิฉัน|กระผม][ค่ะ|ครับ]
    EN: All of this is my fault.
18. TH: {P}ต้องกลับมานะ[คะ|ครับ] [ดิฉัน|กระผม]ยังรอคำสั่งอยู่
    EN: You must come back, {P}. I still await your orders.
19. TH: ไม่ว่ากี่ครั้ง [ดิฉัน|กระผม]ก็จะรอ[ค่ะ|ครับ]
    EN: No matter how many times, I will wait.
20. TH: ขอให้[ดิฉัน|กระผม]รับเจ็บแทนได้ก็คงดี...
    EN: If only I could have taken the blow instead...

### 3.6 Its level up
1. TH: [ดิฉัน|กระผม]แข็งแกร่งขึ้นแล้ว[ค่ะ|ครับ] {P}
   EN: I have grown stronger, {P}.
2. TH: เลเวล {lv} แล้ว รับใช้ได้ดีกว่าเดิม[ค่ะ|ครับ]
   EN: Level {lv}. I can serve you better now.
3. TH: ทั้งหมดนี้เพื่อ{P}[ค่ะ|ครับ]
   EN: All of this is for you, {P}.
4. TH: ขอบคุณที่ให้โอกาส[ดิฉัน|กระผม][ค่ะ|ครับ]
   EN: Thank you for giving me this chance.
5. TH: [ดิฉัน|กระผม]จะพยายามต่อไป[ค่ะ|ครับ]
   EN: I will keep doing my best.
6. TH: ยังห่างไกลจาก{P}นัก แต่จะตามให้ทัน[ค่ะ|ครับ]
   EN: Still far from you, {P}, but I will catch up.
7. TH: ตอนนี้ปกป้อง{P}ได้มากขึ้นแล้ว[ค่ะ|ครับ]
   EN: Now I can protect you better.
8. TH: เป็นเกียรติ[ค่ะ|ขอรับ]
   EN: I am honored.
9. TH: [ดิฉัน|กระผม]ไม่กล้ารับคำชมหรอก[ค่ะ|ครับ]... แต่ดีใจ
   EN: I don't deserve praise... but I am glad.
10. TH: ขอให้ใช้งาน[ดิฉัน|กระผม]ได้เต็มที่[ค่ะ|ครับ]
    EN: Please make full use of me.

*More lines (added 2026-12-19, 21:10):*
11. TH: ขอบคุณที่ชี้ทางให้[ดิฉัน|กระผม][ค่ะ|ครับ]
    EN: Thank you for guiding me.
12. TH: พลังนี้ทั้งหมด [ดิฉัน|กระผม]ขอมอบให้{P}[ค่ะ|ครับ]
    EN: All of this strength, I offer to you.
13. TH: เลเวล {lv} [ดิฉัน|กระผม]จะไม่หยุดแค่นี้[ค่ะ|ครับ]
    EN: Level {lv}. I will not stop here.
14. TH: [ดิฉัน|กระผม]ยังต้องเรียนรู้อีกมาก[ค่ะ|ครับ]
    EN: I still have much to learn.
15. TH: ขอให้{P}พึ่งพา[ดิฉัน|กระผม]ได้มากขึ้น[ค่ะ|ครับ]
    EN: Please rely on me more from now on.
16. TH: ทั้งหมดนี้เพราะ{P}ดูแล[ดิฉัน|กระผม][ค่ะ|ครับ]
    EN: It's all thanks to your care, {P}.
17. TH: [ดิฉัน|กระผม]รู้สึกแข็งแรงขึ้นมาก[ค่ะ|ครับ]
    EN: I feel much stronger.
18. TH: จะใช้พลังนี้ปกป้อง{P}[ค่ะ|ขอรับ]
    EN: I shall use this power to protect you.
19. TH: ขออภัยที่ทำให้รอนาน[ค่ะ|ครับ]
    EN: Forgive me for making you wait so long.
20. TH: [ดิฉัน|กระผม]ดีใจที่ได้เติบโตไปพร้อม{P}[ค่ะ|ครับ]
    EN: I'm glad to grow together with you.

### 3.7 Low HP
1. TH: [ดิฉัน|กระผม]ยังไหว[ค่ะ|ครับ] {P}ไม่ต้องห่วง
   EN: I can still go on. Don't worry, {P}.
2. TH: ขออภัย[ค่ะ|ครับ] [ดิฉัน|กระผม]พลาดไป
   EN: My apologies. I made a mistake.
3. TH: {P}ถอยไปก่อน[ค่ะ|ครับ] ทางนี้[ดิฉัน|กระผม]รับเอง
   EN: Please step back, {P}. I will hold here.
4. TH: ขอยาสักขวดได้ไหม[คะ|ครับ]
   EN: May I have a potion, please?
5. TH: ไม่เป็นไร[ค่ะ|ครับ]... แค่แผลเล็กน้อย
   EN: It's nothing... just a small wound.
6. TH: ต่อให้ล้ม [ดิฉัน|กระผม]ก็จะปกป้อง{P}[ค่ะ|ครับ]
   EN: Even if I fall, I will protect you.
7. TH: ขอโทษที่ทำให้กังวล[ค่ะ|ครับ]
   EN: I'm sorry to worry you.
8. TH: อีกนิดเดียว... [ดิฉัน|กระผม]ทนได้[ค่ะ|ครับ]
   EN: Just a little more... I can endure.
9. TH: ศัตรูแข็งแกร่ง โปรดระวังด้วย[ค่ะ|ครับ]
   EN: The enemy is strong. Please be careful.
10. TH: ได้โปรดช่วยรักษาให้[ดิฉัน|กระผม]ด้วย[ค่ะ|ครับ]
    EN: Please heal me, if you can.

*More lines (added 2026-12-19, 21:10):*
11. TH: ไม่ต้องห่วง[ดิฉัน|กระผม][ค่ะ|ครับ] ห่วงตัวเองก่อน
    EN: Don't worry about me. Look after yourself first.
12. TH: แผลแค่นี้ ไม่อาจหยุด[ดิฉัน|กระผม]ได้[ค่ะ|ครับ]
    EN: A wound like this won't stop me.
13. TH: ขออภัย... ขอยาสักขวด[ค่ะ|ครับ]
    EN: Forgive me... May I have a potion?
14. TH: {P}ปลอดภัยไหม[คะ|ครับ] นั่นสำคัญกว่า
    EN: Are you safe, {P}? That matters more.
15. TH: [ดิฉัน|กระผม]ยังรับใช้ได้อีก[ค่ะ|ครับ]
    EN: I can still serve you.
16. TH: ร่างกายหนักไปหมด... แต่ยังไหว[ค่ะ|ครับ]
    EN: My body feels heavy... But I can go on.
17. TH: ขอให้{P}หลบไปก่อน[ค่ะ|ครับ]
    EN: Please take cover, {P}.
18. TH: ถ้า[ดิฉัน|กระผม]ล้ม ขอให้{P}หนีไปก่อนนะ[คะ|ครับ]
    EN: If I fall, please escape first.
19. TH: ศัตรูนี้อันตราย ขอกำลังเสริมด้วย[ค่ะ|ครับ]
    EN: This enemy is dangerous. I need support.
20. TH: อดทนอีกนิด... เพื่อ{P}[ค่ะ|ครับ]
    EN: Just a little longer... For you, {P}.

---

## 4. Cool (คูล: speaks 1/3 as often)

Few words. Some lines show it quietly cares about you.

### 4.1 Summon
1. TH: มาแล้ว
   EN: I'm here.
2. TH: ...ไปกันเถอะ
   EN: ...Let's go.
3. TH: พร้อมแล้ว
   EN: Ready.
4. TH: วันนี้ไปไหน
   EN: Where to today?
5. TH: อืม เจอกันอีกแล้วนะ
   EN: Hm. We meet again.
6. TH: เธอเรียก [ฉัน|ผม]ก็มา แค่นั้น
   EN: You call, I come. That's all.
7. TH: ไม่ได้เจอกันนาน... สบายดีไหม
   EN: It's been a while... Are you okay?
8. TH: ไม่ต้องกลัว [ฉัน|ผม]อยู่ตรงนี้แล้ว
   EN: Don't be afraid. I'm here now.
9. TH: กินข้าวมารึยัง
   EN: Have you eaten?
10. TH: ...ดีใจที่เรียกนะ
    EN: ...Glad you called.

*More lines (added 2026-12-19, 21:10):*
11. TH: ...รอนานแล้ว
    EN: ...I've been waiting.
12. TH: เธอดูเหนื่อย พักก่อนไหม
    EN: You look tired. Rest first?
13. TH: พร้อมเมื่อเธอพร้อม
    EN: Ready when you are.
14. TH: อืม ไปด้วยกัน
    EN: Hm. Together, then.
15. TH: ดีใจที่เห็นเธอปลอดภัย
    EN: Glad to see you're safe.
16. TH: อย่าเดินนำไกลนัก
    EN: Don't walk too far ahead.
17. TH: [ฉัน|ผม]อยู่ข้างหลังเธอเสมอ
    EN: I'm always behind you.
18. TH: ที่เดิม เวลาเดิม
    EN: Same place, same time.
19. TH: ...คิดถึงนิดหน่อย
    EN: ...Missed you a little.
20. TH: ไม่ว่าที่ไหน [ฉัน|ผม]ก็ไป
    EN: Wherever it is, I'll go.

### 4.2 Idle
1. TH: ...
   EN: ...
2. TH: เงียบดี ชอบแบบนี้
   EN: Quiet. I like it.
3. TH: อืม
   EN: Hm.
4. TH: ลมเย็นดี
   EN: Nice breeze.
5. TH: ฟ้าสวยดี
   EN: The sky looks nice.
6. TH: ไม่ต้องรีบหรอก
   EN: No need to rush.
7. TH: เหนื่อยก็พัก [ฉัน|ผม]เฝ้าให้
   EN: Rest if you're tired. I'll keep watch.
8. TH: เธอดูเพลียนะ... นอนพอรึเปล่า
   EN: You look worn out... Did you sleep enough?
9. TH: [ฉัน|ผม]ไม่ค่อยพูด แต่มองเธออยู่ตลอดนะ
   EN: I don't talk much, but I'm always watching over you.
10. TH: อย่าฝืนตัวเองเกินไป
    EN: Don't push yourself too hard.
11. TH: อยู่กับเธอ... ก็ไม่แย่
    EN: Being with you... isn't bad.
12. TH: ถ้ามีอะไรไม่สบายใจ บอก[ฉัน|ผม]ได้
    EN: If something's bothering you, you can tell me.

*More lines (added 2026-12-19, 21:10):*
13. TH: เธอเหม่ออีกแล้ว
    EN: You're spacing out again.
14. TH: ดื่มน้ำด้วย
    EN: Drink some water.
15. TH: [ฉัน|ผม]ชอบเดินเงียบๆ กับเธอ
    EN: I like walking quietly with you.
16. TH: ระวังเท้า
    EN: Watch your step.
17. TH: ถ้าหนาว บอกได้
    EN: Tell me if you're cold.
18. TH: ...ไม่มีอะไร แค่มองดู
    EN: ...Nothing. Just watching.
19. TH: วันนี้เธอดูสบายใจดี
    EN: You seem at ease today.
20. TH: อย่าลืมพักบ้าง
    EN: Don't forget to rest.
21. TH: [ฉัน|ผม]ไม่ไปไหนหรอก
    EN: I'm not going anywhere.
22. TH: เงียบแบบนี้ก็ดี
    EN: Quiet like this is nice.

### 4.3 Buff
1. TH: ขอบใจ
   EN: Thanks.
2. TH: ...ดี
   EN: ...Good.
3. TH: ใช้ได้
   EN: That works.
4. TH: อืม รู้สึกดีขึ้น
   EN: Hm. Feels better.
5. TH: เข้าใจแล้ว จะใช้ให้คุ้ม
   EN: Got it. I'll make it count.
6. TH: เร็วขึ้นแล้ว
   EN: Faster now.
7. TH: ...ใจดีนะ
   EN: ...That's kind.
8. TH: ขอบใจ แต่เธอบัฟตัวเองก่อนสิ
   EN: Thanks. But buff yourself first.
9. TH: ขอบใจ เธอก็ระวังตัวด้วย
   EN: Thanks. Take care of yourself too.
10. TH: แรงนี้ จะใช้ปกป้องเธอ
    EN: I'll use this to protect you.

*More lines (added 2026-12-19, 21:10):*
11. TH: รู้สึกอุ่น
    EN: Feels warm.
12. TH: ...ขอบใจจริงๆ
    EN: ...Really, thanks.
13. TH: จะไม่ทำให้เสียเปล่า
    EN: I won't waste it.
14. TH: อืม พร้อมแล้ว
    EN: Hm. Ready.
15. TH: เธอเองก็อย่าฝืน
    EN: Don't overdo it yourself.
16. TH: ดีขึ้นเยอะ
    EN: Much better.
17. TH: [ฉัน|ผม]จะตอบแทน
    EN: I'll repay this.
18. TH: พลังนี้... เพื่อเธอ
    EN: This strength... for you.
19. TH: ขอบใจ จำไว้แล้ว
    EN: Thanks. I'll remember.
20. TH: ...อบอุ่นดี
    EN: ...That's warm.

### 4.4 Your level up
1. TH: ยินดีด้วย
   EN: Congrats.
2. TH: เลเวล {lv} ...ดีมาก
   EN: Level {lv}. ...Well done.
3. TH: [ฉัน|ผม]รู้ว่าเธอทำได้
   EN: I knew you could.
4. TH: ไม่เลว
   EN: Not bad.
5. TH: ...ภูมิใจในตัวเธอนะ
   EN: ...I'm proud of you.
6. TH: อืม สมควรแล้ว
   EN: Hm. Well deserved.
7. TH: ยิ้มได้แล้ว
   EN: You can smile now.
8. TH: เหนื่อยมาเยอะสินะ พักบ้างก็ได้
   EN: You worked hard. It's okay to rest.
9. TH: เห็นเธอเก่งขึ้น [ฉัน|ผม]ก็ดีใจ
   EN: Seeing you grow makes me happy.
10. TH: ดี ไปต่อกัน ด้วยกัน
    EN: Good. Let's keep going. Together.

*More lines (added 2026-12-19, 21:10):*
11. TH: เลเวล {lv} ...สมควร
    EN: Level {lv}. ...You earned it.
12. TH: เก่งขึ้นจริงๆ
    EN: You really got stronger.
13. TH: [ฉัน|ผม]ดูเธอมาตลอด
    EN: I've been watching you all along.
14. TH: ดีใจด้วย ...จากใจ
    EN: Happy for you. ...Truly.
15. TH: อย่าลืมพักฉลองบ้าง
    EN: Remember to rest and celebrate.
16. TH: ก้าวต่อไป [ฉัน|ผม]ไปด้วย
    EN: The next step, I'll come too.
17. TH: ภูมิใจนะ
    EN: I'm proud.
18. TH: ไม่ต้องรีบเกินไป
    EN: No need to rush ahead.
19. TH: เธอทำได้ดี
    EN: You did well.
20. TH: ...ยิ้มสวยดี
    EN: ...Nice smile.

### 4.5 You die
1. TH: ...เธอ!
   EN: ...Hey!
2. TH: ลุกขึ้นมา... ได้โปรด
   EN: Get up... please.
3. TH: ไม่... อย่าเพิ่งไป
   EN: No... Don't go yet.
4. TH: [ฉัน|ผม]ช้าไป... ขอโทษ
   EN: I was too slow... Sorry.
5. TH: ใครทำเธอ... จะไม่ปล่อยไว้
   EN: Whoever did this... won't get away.
6. TH: ...ไม่อยากเห็นเธอเป็นแบบนี้
   EN: ...I never want to see you like this.
7. TH: รีบกลับมานะ [ฉัน|ผม]จะรอ
   EN: Come back soon. I'll wait.
8. TH: เจ็บไหม... ขอโทษที่ปกป้องไม่ได้
   EN: Did it hurt...? Sorry I couldn't protect you.
9. TH: ครั้งหน้า [ฉัน|ผม]จะไม่ให้เกิดอีก
   EN: Next time, I won't let this happen.
10. TH: อย่าทิ้ง[ฉัน|ผม]ไว้คนเดียว
    EN: Don't leave me alone.

*More lines (added 2026-12-19, 21:10):*
11. TH: ...ไม่
    EN: ...No.
12. TH: ลืมตาสิ
    EN: Open your eyes.
13. TH: [ฉัน|ผม]อยู่นี่ ไม่ไปไหน
    EN: I'm here. I won't leave.
14. TH: ขอโทษ... ปกป้องไม่ได้
    EN: Sorry... I couldn't protect you.
15. TH: ใครทำ... จะจ่ายคืน
    EN: Whoever did this... will pay.
16. TH: หายใจสิ... ได้โปรด
    EN: Breathe... please.
17. TH: [ฉัน|ผม]จะเฝ้าไว้
    EN: I'll keep watch over you.
18. TH: ครั้งหน้าจะไม่ห่าง
    EN: Next time, I won't leave your side.
19. TH: อย่าทำให้ใจหายแบบนี้
    EN: Don't scare me like this.
20. TH: ...กลับมานะ
    EN: ...Come back.

### 4.6 Its level up
1. TH: แข็งแกร่งขึ้นแล้ว
   EN: Stronger.
2. TH: เลเวล {lv} อืม
   EN: Level {lv}. Hm.
3. TH: ยังไม่พอ
   EN: Not enough yet.
4. TH: ...ตามที่คาด
   EN: ...As expected.
5. TH: ตอนนี้ปกป้องเธอได้ดีขึ้นแล้ว
   EN: I can protect you better now.
6. TH: ไปต่อ
   EN: Moving on.
7. TH: ขอบใจที่พามาด้วยกัน
   EN: Thanks for bringing me along.
8. TH: ไม่ต้องชม
   EN: No need for praise.
9. TH: อีกขั้น... เพื่อเธอ
   EN: One more step... for you.
10. TH: ...ดี
    EN: ...Good.

*More lines (added 2026-12-19, 21:10):*
11. TH: อืม ดีขึ้น
    EN: Hm. Better.
12. TH: เลเวล {lv} ...ยังไปต่อได้
    EN: Level {lv}. ...Still more to go.
13. TH: ทั้งหมดเพื่อปกป้องเธอ
    EN: All of it, to protect you.
14. TH: ไม่ใช่เรื่องใหญ่
    EN: It's not a big deal.
15. TH: ขอบใจที่รอ
    EN: Thanks for waiting.
16. TH: แข็งแกร่งขึ้นอีก
    EN: Stronger again.
17. TH: [ฉัน|ผม]จะตามเธอให้ทัน
    EN: I'll keep up with you.
18. TH: ...พอใจ
    EN: ...Satisfied.
19. TH: เธอไม่ต้องห่วงแล้ว
    EN: You don't need to worry now.
20. TH: ก้าวเล็กๆ
    EN: A small step.

### 4.7 Low HP
1. TH: ...เจ็บ
   EN: ...That hurts.
2. TH: ยังไหว
   EN: I can still fight.
3. TH: ขอฮีลหน่อย
   EN: Heal, please.
4. TH: ประมาทไป
   EN: I was careless.
5. TH: ไม่ต้องห่วง [ฉัน|ผม]ไม่ล้มง่ายๆ
   EN: Don't worry. I won't fall that easily.
6. TH: เธอถอยไปก่อน ตรงนี้[ฉัน|ผม]รับเอง
   EN: Step back. I'll handle this.
7. TH: ศัตรูแรง เธอระวังด้วย
   EN: Strong enemy. Be careful.
8. TH: ...ยา
   EN: ...Potion.
9. TH: แค่ถลอก อย่าทำหน้าแบบนั้น
   EN: Just a scratch. Don't make that face.
10. TH: ขอแค่เธอปลอดภัยก็พอ
    EN: As long as you're safe, that's enough.

*More lines (added 2026-12-19, 21:10):*
11. TH: ...หนัก
    EN: ...Heavy.
12. TH: อย่ามาใกล้ อันตราย
    EN: Stay back. Dangerous.
13. TH: [ฉัน|ผม]ยังยืนได้
    EN: I'm still standing.
14. TH: ฮีล ...ขอบใจ
    EN: Heal... thanks.
15. TH: ไม่ต้องห่วง ไปก่อน
    EN: Don't worry. Go.
16. TH: ศัตรูแรงกว่าที่คิด
    EN: Stronger than I thought.
17. TH: แค่นี้ไม่ล้ม
    EN: This won't take me down.
18. TH: เธอปลอดภัยไหม
    EN: Are you safe?
19. TH: ...ขอเวลาแป๊บ
    EN: ...Give me a moment.
20. TH: ปกป้องเธอก่อน
    EN: Protect you first.
