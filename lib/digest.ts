/**
 * Daily Digest: mental models for leaders.
 * One concept per entry, from Chan Leong's daily digest. Carousel cards live in /public/digest/<slug>/<slug>-01.jpg ... -06.jpg
 * (the 4:5 LinkedIn carousel, rendered from the PDF). Card alt text carries the card's words so the carousel is readable
 * by screen readers, search engines and AI crawlers.
 *
 * Ground rules (same as the carousels): no invented personal stories; quotes in quote marks must be exact and correctly
 * attributed; shaky stories are labelled as parables.
 */
import type { Article } from "./insights";

const cards = (slug: string, alts: string[]) =>
  alts.map((alt, i) => ({ src: `/digest/${slug}/${slug}-${String(i + 1).padStart(2, "0")}.jpg`, alt }));

export const digestArticles: Article[] = [
  {
    slug: "dichotomy-of-control",
    title: "The Dichotomy of Control: You Can Do Everything Right and Still Lose",
    seoTitle: "Dichotomy of Control: Doing Everything Right and Losing",
    description:
      "The dichotomy of control explains why you can do everything right and still lose. Epictetus, Cicero's archer, the Super Bowl XLIX call, and how leaders should judge results.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-31",
    digestDate: "2026-12-31",
    summary:
      "The dichotomy of control is the Stoic idea that some things are up to you and some are not. Your effort, preparation, spending and conduct are inputs you choose; the result also depends on other people, timing and luck. That is why you can do everything right and still lose. Epictetus opened his handbook with the idea, Cicero illustrated it with an archer who controls his aim but not the wind, and modern research backs it: people who focus on what they can control cope better, and process goals beat outcome goals. For leaders, the practice is simple: judge the inputs, learn from the outcome, and don't let one result define you.",
    takeaways: [
      "Money and effort are inputs. Neither one buys a guaranteed outcome.",
      "Epictetus: \"Some things are in our control and others not.\" Cicero's archer controls the aim, not the wind.",
      "Judging a decision only by its result is what poker player Annie Duke calls resulting.",
      "Research links a sense of control to better coping, and process goals to far better performance than outcome goals.",
      "After a loss, ask whether you did your best work with what you knew. Fix the process, not the mood.",
    ],
    carousel: cards("dichotomy-of-control", [
      "Card 1 of 6. Photo of Chan Leong talking to camera. Mental models for leaders: you can do everything right and still lose. Own the effort. Hold the outcome loosely.",
      "Card 2 of 6. You choose the inputs, not the outcome. Yours: your effort, your preparation, how you spend, how you treat people. Not yours: the client's decision, the scale, other people's choices, the wind.",
      "Card 3 of 6. The origin, 45 BC. Cicero's Stoic archer does everything in his power to aim straight. The bow and the aim are his. The wind is not. \"Some things are in our control and others not.\" Epictetus, Enchiridion 1, translated by Elizabeth Carter.",
      "Card 4 of 6. The case, Super Bowl XLIX, 2015. Worst call ever? Seattle, one yard from winning, 26 seconds left. They passed. Intercepted. The odds: 109 passes from the 1-yard line that NFL season; Wilson's was the first to be picked off. Resulting: Annie Duke's word for judging a decision only by how it turned out.",
      "Card 5 of 6. What the research says: control is learned. 1966, Julian Rotter: people who believe their actions matter (internal locus of control) cope better. 2016, Maier and Seligman: giving up is the default; seeing that you have control is what's learned. 2022, 27 studies: process goals lifted sports performance far more than outcome goals.",
      "Card 6 of 6. Own the effort fully. Hold the outcome loosely. After Epictetus, Cicero and Annie Duke. When did you do everything right and still lose?",
    ]),
    body: [
      { type: "p", text: "You spend three weeks on a pitch. Late nights, the best deck your team has made all year. The client goes with the cheaper agency." },
      { type: "p", text: "Or you serve a client well for four years, a new head of marketing walks in, and one email ends it. Most of us respond the same way: we blame ourselves, work even harder, and take the loss home. Do that long enough and something starts to break." },

      { type: "h2", text: "What is the dichotomy of control?" },
      { type: "p", text: "It is the rule nobody teaches you: **money and effort are inputs, and neither one buys the outcome**. You choose what goes in. You don't choose what comes out." },
      { type: "ul", items: [
        "You can buy a house, but not your neighbours.",
        "You can buy supplements and insurance, but not your health or peace of mind.",
        "You can train every day, but you don't control the scale on race day.",
        "You can be a good parent, but your children make their own choices.",
      ] },
      { type: "p", text: "None of this means the inputs don't matter. They change the odds. They just don't guarantee the result." },

      { type: "h2", text: "Where does the idea come from?" },
      { type: "p", text: "It is more than 2,000 years old. The Greek Stoic philosopher Epictetus opened his handbook, the Enchiridion, with it. In Elizabeth Carter's translation: \"Some things are in our control and others not.\" Our opinions, desires and actions are ours; our body, property and reputation depend partly on others." },
      { type: "p", text: "Cicero gave the Stoics' favourite picture of it in De Finibus (45 BC): an archer does everything in his power to aim straight. He controls the bow, the training and the aim. Once the arrow leaves, a gust of wind can still carry it wide. **Hitting the target is not fully up to him; aiming well is.**" },

      { type: "h2", text: "Was Super Bowl XLIX the worst call ever?" },
      { type: "p", text: "On 1 February 2015, the Seattle Seahawks were one yard from winning the Super Bowl, with 26 seconds left. Instead of running the ball, they passed. Malcolm Butler intercepted it, New England won, and the call was labelled one of the worst in history." },
      { type: "p", text: "Look at the input instead of the outcome. According to ESPN Stats & Information, Russell Wilson's throw was the **109th pass from the 1-yard line that NFL season, and the first to be intercepted**. A rare bad result does not prove a bad decision. The former poker player Annie Duke calls the habit of judging decisions only by their outcomes **resulting**, in her book Thinking in Bets (2018)." },

      { type: "h2", text: "Does money follow the same rule?" },
      { type: "p", text: "Mostly, yes. In a 2023 study in PNAS, Matthew Killingsworth, Daniel Kahneman and Barbara Mellers found that for most people, higher income goes with more day-to-day happiness. But for the unhappiest 20%, happiness rose with income only up to about **$100,000 a year** and then flattened. Money can't fix what money didn't break." },
      { type: "p", text: "The Harvard Study of Adult Development, which has followed its participants since 1938, points the same way. Its director, Robert Waldinger, has said it wasn't cholesterol at 50 that predicted health at 80, but relationship satisfaction: \"The people who were the most satisfied in their relationships at age 50 were the healthiest at age 80.\"" },

      { type: "h2", text: "So should you stop caring about results?" },
      { type: "p", text: "No. The point is to put your energy where it works. In 1966 the psychologist Julian Rotter described **locus of control**: whether people believe their own actions shape what happens to them. An internal locus of control has since been linked to lower stress and better coping at work." },
      { type: "p", text: "For 50 years, psychologists believed helplessness was learned. In 2016, Steven Maier and Martin Seligman, who coined the term, reviewed the neuroscience and concluded the original theory \"got it backward\": passivity is the brain's default under prolonged stress, and **noticing that you have control is what is learned**. Control is a skill." },
      { type: "p", text: "And in sport, a 2022 meta-analysis of 27 studies by Ollie Williamson and colleagues found that **process goals improved performance far more than outcome goals** (effect sizes of 1.36 versus 0.09)." },

      { type: "h2", text: "How does it apply in agencies?" },
      { type: "ul", items: [
        "**The lost pitch.** Ask one question: did we do our best work with what we knew? If yes, keep the process. If no, fix the process, not the mood.",
        "**The lost client.** A new decision-maker, a budget cut or a merger are outside your control. The quality of the work and the relationship are inside it.",
        "**Reviewing people.** Judge the decisions and the work, not only whether the campaign happened to land.",
        "**Planning.** Set process goals your team controls, such as outreach, quality checks and response times, next to the outcome targets.",
      ] },
      { type: "p", text: "It pairs with [regression to the mean](/insights/regression-to-the-mean), which reminds you how much luck sits in any single result, and with [high agency](/insights/high-agency), which is about acting fully on the part that is yours." },

      { type: "h2", text: "How do you practise it this week?" },
      { type: "ol", items: [
        "Pick one result that is weighing on you.",
        "Split it into two lists: what you controlled and what you didn't.",
        "Grade only the first list. Write down one change to the process.",
        "Let the second list go. Learn from it, but don't let it define you.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "ul", items: [
        "Using it as an excuse. Outside factors explain some losses, not all of them.",
        "Not caring about results. The aim is to care fully about the effort and hold the outcome loosely.",
        "Resulting: praising lucky wins and punishing unlucky losses.",
        "Taking the loss home. One outcome is information, not a verdict on you.",
      ] },

      { type: "h2", text: "When did you do everything right and still lose?" },
      { type: "p", text: "Judge the inputs. Learn from the outcome. Own the effort fully, and hold the outcome loosely." },
    ],
    faq: [
      { q: "What is the dichotomy of control?", a: "The Stoic idea that some things are in your control, such as your effort, choices and conduct, and others are not, such as other people's decisions and luck. You focus your energy on the first and accept the second." },
      { q: "Who came up with the dichotomy of control?", a: "It comes from Stoic philosophy. Epictetus opens his Enchiridion with it, and Cicero illustrated it in De Finibus (45 BC) with an archer who controls his aim but not the wind." },
      { q: "What is resulting?", a: "Annie Duke's term, from Thinking in Bets (2018), for judging the quality of a decision only by its outcome, such as calling Seattle's Super Bowl XLIX pass the worst call ever because it was intercepted." },
      { q: "Is the dichotomy of control the same as not caring about results?", a: "No. You still want the result and work hard for it. You judge yourself on the inputs you controlled, learn from the outcome, and don't let one result define you." },
    ],
    sources: [
      { label: "Epictetus, Enchiridion, chapter 1 (tr. Elizabeth Carter)", href: "https://olli.gmu.edu/docstore/600docs/0903-602-Epictetus.pdf" },
      { label: "Cicero, De Finibus Bonorum et Malorum, Book III (Loeb, tr. H. Rackham, 1931)", href: "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cicero/de_Finibus/3*.html" },
      { label: "ESPN Stats & Information, \"Inside Seattle's decision to pass from the 1\" (2015)", href: "https://africa.espn.com/blog/statsinfo/post/_/id/102175/inside-seattles-decision-to-pass-from-the-1" },
      { label: "Annie Duke, Thinking in Bets (2018)" },
      { label: "Killingsworth, Kahneman and Mellers, \"Income and emotional well-being: A conflict resolved\", PNAS (2023)", href: "https://ui.adsabs.harvard.edu/abs/2023PNAS..12008661K" },
      { label: "Harvard Gazette, \"Good genes are nice, but joy is better\" (2017), on the Harvard Study of Adult Development", href: "https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/" },
      { label: "Julian B. Rotter, \"Generalized expectancies for internal versus external control of reinforcement\", Psychological Monographs (1966)" },
      { label: "Steven F. Maier and Martin E. P. Seligman, \"Learned helplessness at fifty: Insights from neuroscience\", Psychological Review (2016)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4920136" },
      { label: "Williamson et al., \"The performance and psychological effects of goal setting in sport: A systematic review and meta-analysis\", International Review of Sport and Exercise Psychology (2022)", href: "https://doi.org/10.1080/1750984X.2022.2116723" },
    ],
    keywords: ["dichotomy of control", "you can do everything right and still lose", "Epictetus", "Stoic archer", "resulting", "Annie Duke", "locus of control", "process goals", "mental models", "agency leadership"],
  },
  {
    slug: "regression-to-the-mean",
    title: "Regression to the Mean: Judge the Average, Not the Extreme",
    seoTitle: "Regression to the Mean: Why Extremes Rarely Repeat",
    description:
      "Regression to the mean explains why a record month is often followed by a dip. Galton's 1886 discovery, Kahneman's flight instructors, and what leaders should do.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-29",
    digestDate: "2026-12-29",
    summary:
      "Regression to the mean is the tendency for an unusually good or bad result to be followed by a more ordinary one. Every result mixes skill and luck, and an extreme result usually needed extreme luck, which doesn't repeat on demand. Francis Galton found it in 1886 in the heights of parents and children; Daniel Kahneman saw flight instructors mistake it for proof that yelling works; and in 1933 an economist wrote a whole book mistaking it for an economic law. For leaders, the lesson is to judge people, campaigns and clients on the average over several periods, not on the latest extreme.",
    takeaways: [
      "Every result is part skill and part luck; extreme results usually needed extreme luck.",
      "After an extreme result, the next one is likely to be closer to normal even if nothing changed.",
      "Galton (1886) found children of very tall parents were tall, but only about two-thirds as far above average.",
      "Kahneman's flight instructors credited yelling for improvements that were just regression to the mean.",
      "Judge on several periods, expect extremes to move back, and compare with a baseline before crediting a fix.",
    ],
    carousel: cards("regression-to-the-mean", [
      "Card 1 of 6. Photo of Chan Leong, arms crossed, mid-conversation. Mental models for leaders: regression to the mean. Extremes rarely repeat.",
      "Card 2 of 6. After the peak, the middle. Why: every result is part skill, part luck. An extreme result usually needed extreme luck. So: luck doesn't repeat on demand. The next result drifts back toward normal, even if nothing changed.",
      "Card 3 of 6. The origin, 1886. Francis Galton compared 928 adult children with their 205 sets of parents. Tall parents, less tall children: children of very tall parents were tall, but only about two-thirds as far above average.",
      "Card 4 of 6. The case, Israeli Air Force. Praise or punishment? \"On many occasions I have praised flight cadets for clean execution of some aerobatic maneuver, and in general when they try it again, they do worse.\" Praise followed the best flights, yelling the worst. The next flight moved back to normal either way. (Daniel Kahneman, Nobel autobiography, 2002)",
      "Card 5 of 6. In agencies, don't over-read one result. The record month: then a dip, not always complacency. The flop campaign: then a rebound, not proof the panic meeting worked. The star pitch: one great deck doesn't make a great hire.",
      "Card 6 of 6. Judge the average, not the extreme. After Francis Galton (1886) and Daniel Kahneman. Which result are you over-reading right now?",
    ]),
    body: [
      { type: "p", text: "Your team just had its best month ever. Next month, the numbers drop. Did they get lazy?" },
      { type: "p", text: "Probably not. What you are seeing has a name, and it fools experienced managers every week." },

      { type: "h2", text: "What is regression to the mean?" },
      { type: "p", text: "When a result is unusually good or unusually bad, **the next result is likely to be closer to normal**. Not because anything changed, but because every result is part skill and part luck, and luck doesn't repeat on demand." },
      { type: "p", text: "It sounds obvious written down. In practice, when the next result moves back to normal we look for a reason, and we usually find one: the praise, the scolding, the new manager, the change of agency." },

      { type: "h2", text: "Why does it happen?" },
      { type: "ul", items: [
        "**Every result mixes skill and luck.** Skill is steady; luck swings both ways.",
        "**Extreme results need extreme luck.** A record month usually had good skill and good luck at the same time.",
        "**Luck resets.** Next time it is more likely to be ordinary, so the result drifts back toward the real level.",
        "**The more luck in a result, the stronger the pull back.** One campaign or one pitch carries a lot of luck; a five-year track record carries much less.",
      ] },

      { type: "h2", text: "Where does the idea come from?" },
      { type: "p", text: "Francis Galton found it while studying heredity. In his 1886 paper \"Regression towards mediocrity in hereditary stature\", he compared the heights of **928 adult children with their 205 sets of parents**. Very tall parents had tall children, but on average the children were only about **two-thirds as far above average** as their parents. Very short parents had children who were short, but less so. The word regression in statistics comes from this study." },

      { type: "h2", text: "What happened with Kahneman's flight instructors?" },
      { type: "p", text: "In the 1960s, the young psychologist Daniel Kahneman was teaching Israeli Air Force flight instructors that praise works better than punishment for learning skills. A senior instructor disagreed. Kahneman recorded his words in his 2002 Nobel autobiography: \"On many occasions I have praised flight cadets for clean execution of some aerobatic maneuver, and in general when they try it again, they do worse.\" When he yelled after a bad manoeuvre, the instructor said, the next one was usually better." },
      { type: "p", text: "His observation was right; his explanation was wrong. **Praise came after a cadet's best flights**, which were likely to be followed by more ordinary ones anyway. **Yelling came after the worst flights**, which were likely to be followed by better ones anyway. Kahneman called it one of the most satisfying eureka moments of his career." },

      { type: "h2", text: "Can it fool whole industries?" },
      { type: "p", text: "Yes. In 1933, the Northwestern University economist Horace Secrist published The Triumph of Mediocrity in Business after about ten years of work. In over 200 charts and tables he showed that the most profitable firms tended to do worse in later years, while the least profitable tended to improve. He concluded that competition was dragging business toward mediocrity." },
      { type: "p", text: "The statistician Harold Hotelling reviewed the book the same year and showed that the pattern proved nothing of the kind: group firms by one extreme year and their later results will drift toward the average simply because of regression to the mean." },

      { type: "h2", text: "How does regression to the mean show up in agencies?" },
      { type: "ul", items: [
        "**The record month, then a dip.** Not always complacency. Check the average before calling a meeting.",
        "**The flop campaign, then a rebound.** Not proof that the emergency meeting or the scolding worked.",
        "**The star pitch.** One brilliant deck or portfolio piece is a weak signal about a hire; look at the body of work.",
        "**New agency, new results.** Clients often switch after an unusually bad stretch, so the next stretch tends to look better whoever runs it. Worth remembering when you win an account, and when you lose one.",
        "**Test winners.** The best ad in a small test often disappoints when it scales, because some of its win was luck.",
      ] },
      { type: "p", text: "It pairs with [confirmation bias](/insights/confirmation-bias), which makes us keep the story that the scolding worked, and with [survivorship bias](/insights/survivorship-bias), which hides the many lucky streaks that ended quietly." },

      { type: "h2", text: "How do you use it this week?" },
      { type: "ol", items: [
        "Pick last month's best and worst result in your team or business.",
        "Put each next to its 6- to 12-month average.",
        "Before praising or fixing, ask how much of the result was luck.",
        "Before crediting any change, compare with a baseline or a group you didn't change.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "ul", items: [
        "Crediting the intervention for the bounce back.",
        "Thinking everyone ends up average. Real skill persists; regression only removes the luck.",
        "Feeling owed a comeback after a bad run. Luck has no memory; that is the gambler's fallacy, a different error.",
        "Hiring, firing or promoting on one result.",
      ] },

      { type: "h2", text: "Which result are you over-reading right now?" },
      { type: "p", text: "Look at the last result that made you celebrate or panic. Then look at the average behind it. Judge the average, not the extreme." },
    ],
    faq: [
      { q: "What is regression to the mean in simple terms?", a: "When a result is unusually good or bad, the next one tends to be closer to normal, because part of the first result was luck and luck doesn't repeat on demand." },
      { q: "Who discovered regression to the mean?", a: "Francis Galton, in his 1886 paper \"Regression towards mediocrity in hereditary stature\", which compared the heights of 928 adult children with their parents." },
      { q: "What is the flight instructor example?", a: "Israeli Air Force instructors told Daniel Kahneman that praise was followed by worse flights and yelling by better ones. Kahneman showed it was regression to the mean: praise followed the best flights and yelling the worst, so the next flight moved toward normal either way." },
      { q: "How should managers use regression to the mean?", a: "Judge people and campaigns on several periods, expect extreme results to move back toward the average, and compare with a baseline before crediting any fix or change." },
    ],
    sources: [
      { label: "Francis Galton, \"Regression towards mediocrity in hereditary stature\", Journal of the Anthropological Institute 15 (1886), pp. 246-263", href: "https://www.york.ac.uk/depts/maths/histstat/galton_reg.htm" },
      { label: "Daniel Kahneman, Nobel Prize autobiography (2002)", href: "https://www.nobelprize.org/prizes/economics/2002/kahneman/auto-biography/" },
      { label: "Daniel Kahneman, Thinking, Fast and Slow (2011)" },
      { label: "Horace Secrist, The Triumph of Mediocrity in Business (1933), and Harold Hotelling's review in the Journal of the American Statistical Association (1933)", href: "https://en.wikipedia.org/wiki/Horace_Secrist" },
    ],
    keywords: ["regression to the mean", "regression toward the mean", "Francis Galton", "Kahneman flight instructors", "Horace Secrist", "mental models", "performance management", "agency leadership"],
  },
  {
    slug: "lindy-effect",
    title: "The Lindy Effect: Bet on What Time Has Tested",
    seoTitle: "The Lindy Effect: Why Old Ideas Outlast New Ones",
    description:
      "The Lindy effect says the longer an idea, book or tool has lasted, the longer it is likely to last. Its origin, the evidence, and how agencies can use it.",
    topics: ["mental-models", "marketing"],
    published: "2026-12-25",
    digestDate: "2026-12-25",
    summary:
      "The Lindy effect says that for things which don't wear out, such as ideas, books, technologies and habits, the longer something has already survived, the longer it can be expected to keep going. People are the opposite: the older we get, the less time we have left. The name comes from Lindy's, a New York deli where comedians gathered, written up by Albert Goldman in 1964; Benoit Mandelbrot gave it maths in 1982 and Nassim Taleb made it famous in Antifragile (2012). For leaders, it is a way to size bets: put the core on what time has tested, and give new things a small test budget.",
    takeaways: [
      "For non-perishable things, age is a track record: the longer it has lasted, the longer it is likely to last.",
      "It does not apply to perishable things such as people, devices or a single campaign.",
      "The idea started as a comedians' rule of thumb at Lindy's deli in New York (Albert Goldman, 1964) and was formalised by Mandelbrot (1982) and Taleb (2012).",
      "J. Richard Gott used age alone to forecast the Berlin Wall and 44 Broadway shows, and his predictions held.",
      "Bet your core strategy on what has lasted, and test new platforms and tools with small, capped budgets.",
    ],
    carousel: cards("lindy-effect", [
      "Card 1 of 6. Photo of Chan Leong speaking on stage. Mental models for leaders: the Lindy effect. What has lasted tends to last.",
      "Card 2 of 6. Age is a track record. Perishable things (people, phones, food): older means less time left. Non-perishable things (ideas, books, tools): older means more time left. A book in print for 40 years can expect about 40 more.",
      "Card 3 of 6. The origin, 1964. Albert Goldman, \"Lindy's Law\", The New Republic: comedians at Lindy's deli in New York believed the more TV you did, the shorter your career. \"Every year that passes without extinction doubles the additional life expectancy.\" Nassim Taleb, Antifragile (2012).",
      "Card 4 of 6. Age as a forecast. Berlin Wall: 8 years old in 1969. J. Richard Gott gave it a 50% chance of 2 2/3 to 24 more years. It fell 20 years later. 44 Broadway shows: predicted from age alone in 1993. By 1999, 36 had closed, all within his predictions.",
      "Card 5 of 6. In agencies: bet the core, test the new. The core: customer insight, a clear offer, a distinctive brand, trust. The test: this year's platform or AI tool, on a small budget. The people: writing, presenting, listening outlast any software.",
      "Card 6 of 6. Bet on what time has tested. After Goldman (1964), Mandelbrot (1982) and Taleb (2012). Which old skill still wins you work?",
    ]),
    body: [
      { type: "p", text: "Some ideas have lasted for centuries. This year's hottest trend will probably be gone by next year. That gap has a name." },
      { type: "p", text: "It is called the Lindy effect, and once you see it, it changes where you put your time and money." },

      { type: "h2", text: "What is the Lindy effect?" },
      { type: "p", text: "For things that don't wear out the way living things do, such as ideas, books, technologies, habits and institutions, **the longer something has already survived, the longer it can be expected to keep going.** Age stops being a countdown and becomes a track record." },
      { type: "p", text: "Nassim Taleb's example is a book. If it has been in print for forty years, you can expect it to stay in print for about forty more. If it is still in print ten years later, the expectation rises to about fifty more years." },

      { type: "h2", text: "Why doesn't it apply to people?" },
      { type: "p", text: "Because people are perishable. A seventy-year-old has fewer expected years ahead than a ten-year-old. The same goes for phones, machines, food and a particular campaign: they wear out, so every extra year means less time left." },
      { type: "ul", items: [
        "**Perishable** (people, devices, hardware, a single campaign): older means less time left.",
        "**Non-perishable** (ideas, books, recipes, tools, professions, brands that keep renewing themselves): older means more time left, because surviving is itself evidence of robustness.",
      ] },

      { type: "h2", text: "Where does the name come from?" },
      { type: "p", text: "From Lindy's, a delicatessen in New York where comedians gathered to talk shop. On 13 June 1964, the writer Albert Goldman described their folk belief in an article called \"Lindy's Law\" in The New Republic: a comedian has a fixed amount of material, so the more he appears on television, the faster his career burns out. A weekly show rarely survived its first season, while a comedian who stuck to specials and guest spots could last for decades." },
      { type: "p", text: "The mathematician Benoit Mandelbrot reused the name in The Fractal Geometry of Nature (1982) and gave it a mathematical form. Nassim Taleb took the last step in Antifragile (2012), where he first called it the Lindy effect and applied it to anything without a natural expiry date. His summary: \"Every year that passes without extinction doubles the additional life expectancy.\"" },

      { type: "h2", text: "Does it actually work?" },
      { type: "p", text: "The astrophysicist J. Richard Gott tested a close cousin of the idea. In 1969, as a young tourist, he stood at the Berlin Wall and reasoned that there was nothing special about the moment of his visit. The wall was **8 years old**, so he gave it a 50% chance of lasting another 2⅔ to 24 years. It came down in November 1989, **20 years later**, inside his range. He published the method in Nature in 1993." },
      { type: "p", text: "On 27 May 1993 he tried it on the **44 Broadway and Off-Broadway shows** then playing, predicting how long each would run using only how long it had run so far. When The New Yorker reported on it in 1999, **36 had closed, all within his predictions.** Long-running hits kept running; new shows mostly closed quickly." },

      { type: "h2", text: "Why does time work as a filter?" },
      { type: "ul", items: [
        "**Survival is evidence.** Anything that has lasted decades has already been through recessions, fashions, rivals and technology shifts.",
        "**Long life signals a real need.** If people keep using something, it is solving a problem that hasn't gone away.",
        "**Most new things fail.** A new idea, platform or tool hasn't been tested by time yet, and most won't make it.",
        "**Lifetimes follow a long tail.** Statisticians link the effect to power laws: a few things last a very long time, most vanish early.",
      ] },

      { type: "h2", text: "How does the Lindy effect apply in marketing and agencies?" },
      { type: "ul", items: [
        "**Bet the strategy on what has lasted:** customer insight, a clear offer, a distinctive brand, trust, word of mouth and good writing. These worked before social media and will work after it.",
        "**Treat the new as experiments:** this year's platform, ad format or AI tool deserves a test budget, not the whole plan, until it has shown it will stay.",
        "**Build people on durable skills:** writing, presenting, listening, negotiating and clear thinking outlast any software a junior learns.",
        "**Read old books:** marketing classics still in print after decades have passed a test that most of this year's hot takes will fail.",
      ] },
      { type: "p", text: "This isn't an argument against new things. It is a way to decide how much to bet on each: the proven gets the core, the new gets a small, capped slice. It pairs well with [second-order thinking](/insights/second-order-thinking) when you weigh what a new channel will do over time, and with [survivorship bias](/insights/survivorship-bias), which reminds you that the things you can see lasting are not the only ones that were tried." },

      { type: "h2", text: "How do you practise it this week?" },
      { type: "ol", items: [
        "List the tools, channels, methods and ideas your work relies on.",
        "Next to each, note roughly how long it has been around.",
        "Keep your core time and budget on the proven ones. Cap the newest at a small test slice, and review them every quarter.",
        "When you choose what to read or learn next, give at least one slot to something that has lasted 20 years or more.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "ul", items: [
        "Applying it to perishable things: people, devices, hardware or a particular campaign.",
        "Treating old as good. Lasting is not the same as being right; some bad habits are very durable.",
        "Reading an average as a guarantee. Long-lived things can still end suddenly.",
        "Ignoring everything new. Every lasting thing was new once; the point is to size your bets, not to avoid them.",
      ] },

      { type: "h2", text: "Which old skill still wins you work?" },
      { type: "p", text: "Look at the work you won this year. Chances are the deciding factor wasn't the newest tool in the deck, but something old: a sharp insight, a clear story, a relationship built on trust. Bet on what time has tested." },
    ],
    faq: [
      { q: "What is the Lindy effect in simple terms?", a: "For things that don't wear out, such as ideas, books and technologies, the longer something has already lasted, the longer it is likely to keep lasting. A book in print for 40 years can be expected to last about 40 more." },
      { q: "Where does the name Lindy effect come from?", a: "From Lindy's, a New York delicatessen where comedians gathered. Albert Goldman described their rule of thumb in \"Lindy's Law\" in The New Republic on 13 June 1964. Benoit Mandelbrot (1982) and Nassim Taleb (Antifragile, 2012) later turned it into the idea used today." },
      { q: "Does the Lindy effect apply to people or companies?", a: "Not to people, devices or anything else that wears out: for those, older means less time left. It can apply to companies and brands only in so far as they keep renewing themselves; age alone does not protect a business." },
      { q: "How can marketers use the Lindy effect?", a: "Put the core of the strategy on what has lasted, such as customer insight, a clear offer, a distinctive brand and trust, and test new platforms and tools with small, capped budgets until they prove they will stay." },
    ],
    sources: [
      { label: "Albert Goldman, \"Lindy's Law\", The New Republic, 13 June 1964, pp. 34-35", href: "https://www.gwern.net/doc/statistics/probability/1964-goldman.pdf" },
      { label: "Benoit Mandelbrot, The Fractal Geometry of Nature (1982)" },
      { label: "Nassim Nicholas Taleb, Antifragile: Things That Gain from Disorder (2012)" },
      { label: "J. Richard Gott III, on the Berlin Wall prediction and his Nature paper (vol. 363, p. 315, 1993), New Scientist", href: "https://www.asc.ohio-state.edu/kagan.1/AS1138/Lectures/Gott-NewScientist.html" },
      { label: "Timothy Ferris, \"How to Predict Everything\", The New Yorker, 12 July 1999 (via Farnam Street)", href: "https://fs.blog/copernican-principle" },
      { label: "Wikipedia, Lindy effect", href: "https://en.wikipedia.org/wiki/Lindy_effect" },
    ],
    keywords: ["Lindy effect", "Lindy's Law", "Nassim Taleb Antifragile", "Copernican principle", "J. Richard Gott", "mental models", "marketing strategy", "agency leadership"],
  },
  {
    slug: "eisenhower-matrix",
    title: "The Eisenhower Matrix: Urgent Is Loud, Important Is Quiet",
    seoTitle: "Eisenhower Matrix: Urgent vs Important for Leaders",
    description:
      "The Eisenhower matrix sorts work by urgent and important. Where it comes from (Eisenhower, 1954; Covey, 1989), why urgent work wins, and how leaders use it.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-22",
    digestDate: "2026-12-21",
    summary:
      "The Eisenhower matrix sorts every task with two questions: is it urgent, and is it important? Urgent and important work gets done now, important but not urgent work gets scheduled, urgent but unimportant work gets delegated or limited, and the rest gets dropped. The idea comes from a line Eisenhower quoted in 1954; Stephen Covey turned it into four boxes in 1989. Research on the \"mere urgency effect\" shows why it matters: people keep choosing urgent tasks even when important ones pay more.",
    takeaways: [
      "Ask two separate questions of every task: is it urgent, and is it important?",
      "Do urgent and important work now, schedule important work, delegate or limit urgent noise, and drop the rest.",
      "Eisenhower quoted the idea in 1954; Stephen Covey drew the four-box matrix in 1989.",
      "A 2018 study found people pick urgent tasks even when important tasks pay more, especially when they feel busy.",
      "Block time for important, not urgent work before urgent work fills the week.",
    ],
    carousel: cards("eisenhower-matrix", [
      "Card 1 of 6. Photo of Chan Leong on stage. Mental models for leaders: the Eisenhower matrix. Urgent is loud. Important is quiet.",
      "Card 2 of 6. Two questions, four moves. Urgent and important: do now (crises, real deadlines). Important, not urgent: schedule (planning, people, prevention). Urgent, not important: delegate or limit (interruptions, most pings). Neither: drop (busywork, habits).",
      "Card 3 of 6. The origin, 1954. Dwight D. Eisenhower, quoting a former college president in Evanston, Illinois: \"I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent.\" Stephen Covey drew the four boxes in 1989.",
      "Card 4 of 6. In agencies, urgent work shouts. The client email: the whole team drops the pitch deck. The status call: could it be a written update? The growth work: pipeline, training, process. Schedule it.",
      "Card 5 of 6. Try it this week: sort, then protect. One, list everything on your plate today. Two, put each item in one of the four boxes. Three, block two hours for one Schedule item and guard them.",
      "Card 6 of 6. Remember: do what matters before it's urgent. After Eisenhower (1954) and Covey (1989). What important work keeps losing to urgent work? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "You answered every email today. You sat through every meeting. And the work that would actually grow your business? Still not started." },
      { type: "p", text: "That is the trap the Eisenhower matrix is built to catch." },

      { type: "h2", text: "What is the Eisenhower matrix?" },
      { type: "p", text: "It is a way to sort your work by asking **two separate questions** about every task. Is it urgent: does it need attention now? Is it important: does it move your goals, your team or your clients forward? Put the two together and you get four boxes, each with its own move." },
      { type: "ul", items: [
        "**Urgent and important: do it now.** Real crises and real deadlines.",
        "**Important, not urgent: schedule it.** Planning, prevention, building people and relationships.",
        "**Urgent, not important: delegate it or limit it.** Interruptions, most messages, many meetings.",
        "**Neither: drop it.** Busywork and habits that fill time.",
      ] },

      { type: "h2", text: "Where does it come from?" },
      { type: "p", text: "On 19 August 1954, President Dwight D. Eisenhower spoke to the Second Assembly of the World Council of Churches in Evanston, Illinois. He quoted \"a former college president\": \"I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent.\"" },
      { type: "p", text: "Two details are worth knowing. Eisenhower credited the line to someone else, and he never drew a grid. The four boxes came from **Stephen Covey**, who laid out the time management matrix in The 7 Habits of Highly Effective People (1989) and argued that effective people spend more of their time on important but not urgent work." },

      { type: "h2", text: "Why does urgent work keep winning?" },
      { type: "p", text: "Researchers have measured it. In 2018, Meng Zhu, Yang Yang and Christopher Hsee published \"The Mere Urgency Effect\" in the Journal of Consumer Research. Across five experiments, people chose urgent tasks with objectively lower payoffs over important tasks with better ones." },
      { type: "p", text: "The effect was stronger in people who felt busy, and it shrank when the payoffs were made visible at the moment of choosing. In other words, making the value of important work visible is one of the best defences. A deadline feels like a reason, clearing small things feels like progress, and important work has no clock until it turns into a crisis." },

      { type: "h2", text: "How does it show up in marketing and agencies?" },
      { type: "ul", items: [
        "**Do now:** a live campaign with a broken link, a client crisis, a pitch due tomorrow.",
        "**Schedule:** the new-business pipeline, training the team, fixing the process that keeps causing late nights.",
        "**Delegate or limit:** status calls that could be a written update, routine approvals, most chat pings.",
        "**Drop:** reports nobody reads, decks rebuilt from scratch every month.",
      ] },
      { type: "p", text: "In many agencies, the Schedule box is exactly what gets cancelled when a client calls. That is how a busy year ends with the same problems it started with. It is the same logic as [opportunity cost](/insights/opportunity-cost): every hour on urgent noise is an hour taken from the work that compounds. And as [Parkinson's law](/insights/parkinsons-law) warns, urgent work will happily expand to fill whatever time you leave open." },

      { type: "h2", text: "How do you practise it?" },
      { type: "ol", items: [
        "List everything on your plate today, big and small.",
        "Put each item in one of the four boxes. Be strict: urgent means something goes wrong soon if you wait; important means it moves a real goal.",
        "Block two hours this week for one Schedule item and treat it like a client meeting.",
        "At the end of the week, look back at how much time went to each box.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "ul", items: [
        "Treating every client email as urgent because it came from a client.",
        "Calling something important because the person asking is senior.",
        "Leaving the Schedule box empty until its items turn into crises.",
        "Sorting once and never again. The boxes change as the week changes.",
      ] },

      { type: "h2", text: "What important work keeps losing to urgent work?" },
      { type: "p", text: "Name it, put it in the Schedule box, and give it two protected hours this week." },
    ],
    faq: [
      { q: "What is the Eisenhower matrix in simple terms?", a: "A four-box way to sort tasks by two questions: is it urgent, and is it important? Do urgent and important work now, schedule important work, delegate or limit urgent but unimportant work, and drop the rest." },
      { q: "Did Eisenhower invent the Eisenhower matrix?", a: "Not exactly. In a 1954 speech he quoted a former college president on urgent and important problems. Stephen Covey turned the idea into the four-quadrant matrix in The 7 Habits of Highly Effective People (1989)." },
      { q: "Why do people choose urgent tasks over important ones?", a: "Research on the mere urgency effect (Zhu, Yang and Hsee, 2018) found people pick urgent tasks even when important tasks pay more. The pull is stronger when people feel busy and weaker when the payoffs are made visible." },
      { q: "Which quadrant matters most?", a: "Important but not urgent work, such as planning, training and prevention. Nothing forces it onto the calendar, so it has to be scheduled and protected." },
    ],
    sources: [
      { label: "Dwight D. Eisenhower, Address at the Second Assembly of the World Council of Churches, Evanston, Illinois, 19 August 1954 (The American Presidency Project)", href: "https://www.presidency.ucsb.edu/documents/address-the-second-assembly-the-world-council-churches-evanston-illinois" },
      { label: "Quote Investigator, \"What Is Important Is Seldom Urgent and What Is Urgent Is Seldom Important\"", href: "https://quoteinvestigator.com/2014/05/09/urgent/" },
      { label: "Stephen R. Covey, The 7 Habits of Highly Effective People (1989)", href: "https://www.franklincovey.com/the-7-habits/" },
      { label: "Meng Zhu, Yang Yang and Christopher K. Hsee, \"The Mere Urgency Effect\", Journal of Consumer Research (2018), via Johns Hopkins University", href: "https://hub.jhu.edu/2018/05/31/meeting-deadlines-time-management-behaviors" },
    ],
    keywords: ["Eisenhower matrix", "urgent vs important", "Eisenhower box", "Covey time management matrix", "mere urgency effect", "prioritisation", "mental models", "agency leadership"],
  },
  {
    slug: "map-is-not-the-territory",
    title: "The Map Is Not the Territory: Trust the Map, Check the Ground",
    seoTitle: "The Map Is Not the Territory: A Mental Model for Leaders",
    description:
      "The map is not the territory: every report, dashboard and model simplifies reality. Where the idea comes from (Korzybski, 1931), New Coke, and how leaders use it.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-22",
    digestDate: "2026-12-20",
    summary:
      "\"The map is not the territory\" means your model of reality is not reality. Every dashboard, report, persona or plan is a simplified map: useful because it leaves things out, risky for the same reason. Alfred Korzybski introduced the phrase in 1931. New Coke shows the cost of forgetting it: Coca-Cola changed its formula after taste tests with nearly 200,000 consumers, then brought the original back 79 days later.",
    takeaways: [
      "Every report, dashboard and plan is a simplified map of reality, not reality itself.",
      "Alfred Korzybski introduced the phrase in a 1931 paper, reprinted in Science and Sanity (1933).",
      "A good map is useful because it has a similar structure to the territory, not because it is complete.",
      "New Coke won taste tests with nearly 200,000 consumers but measured taste, not the bond people felt with the brand.",
      "Trust the map, then go and check the ground.",
    ],
    carousel: cards("map-is-not-the-territory", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: the map is not the territory. Your model of reality is not reality.",
      "Card 2 of 6. The idea: check the ground. The trap: \"The dashboard says we're fine.\" The fix: treat every report as a simplified map, then go and look.",
      "Card 3 of 6. The origin, 1931. Alfred Korzybski introduced the phrase in a 1931 paper and wrote it up in Science and Sanity (1933): \"A map is not the territory it represents, but, if correct, it has a similar structure to the territory, which accounts for its usefulness.\"",
      "Card 4 of 6. The case, 1985: New Coke won the taste test. Coca-Cola changed its formula after taste tests with nearly 200,000 consumers preferred the new one. 79 days later the original was back as Coca-Cola Classic. The tests measured taste, not the bond people felt with the brand.",
      "Card 5 of 6. In agencies, reports are maps. The media plan: real audiences behave differently. The persona deck: real customers are messier. The status report: talk to the team doing the work.",
      "Card 6 of 6. Remember: trust the map, check the ground. After Alfred Korzybski (1931). Which dashboard have you stopped questioning? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "The dashboard is green. The report says the campaign is on track. The persona deck says the customer wants exactly what you built." },
      { type: "p", text: "All three can be true on paper and wrong in real life. That gap has a name: **the map is not the territory**." },

      { type: "h2", text: "What does \"the map is not the territory\" mean?" },
      { type: "p", text: "Every description of reality is a simplification. A map leaves out most of the land so you can find your way; a dashboard leaves out most of the business so you can see a few numbers. That is what makes them useful. The danger starts when we forget the simplification and treat the map as the thing itself." },

      { type: "h2", text: "Where does it come from?" },
      { type: "p", text: "Alfred Korzybski, a Polish-American engineer and philosopher, introduced the phrase in a paper presented in New Orleans, Louisiana, on 28 December 1931, later reprinted in his book Science and Sanity (1933). His full line: \"A map is not the territory it represents, but, if correct, it has a similar structure to the territory, which accounts for its usefulness.\"" },
      { type: "p", text: "Notice the second half. Korzybski was not saying maps are useless. He was saying a map is valuable only as far as its structure matches the ground, and you have to keep checking that it still does." },

      { type: "h2", text: "What happens when you forget it? The New Coke story" },
      { type: "p", text: "In 1985, Coca-Cola's lead was slipping. The company changed its formula, adopting a version preferred in taste tests with **nearly 200,000 consumers**, and launched it on 23 April 1985." },
      { type: "p", text: "The map said people preferred the new taste. The territory said something else: people felt a bond with the original that no taste test measured. Calls and protests poured in, and on 11 July 1985 the original returned as Coca-Cola Classic, **79 days** after the change. The research was not wrong about taste. It was a map of taste, and the decision needed a map of loyalty too." },

      { type: "h2", text: "How does it show up in marketing and agencies?" },
      { type: "ul", items: [
        "**The media plan** is a map of reach. Real audiences skip, scroll and behave differently from the model.",
        "**The persona deck** is a map of the customer. Real customers are messier, and the useful insight is often in what the persona left out.",
        "**The status report** is a map of the project. The territory is the team doing the work, so talk to them.",
        "**The dashboard** is a map of performance. A green number can hide a red experience.",
      ] },
      { type: "p", text: "It pairs naturally with [confirmation bias](/insights/confirmation-bias): once we like a map, we look for evidence that agrees with it instead of going to see the ground." },

      { type: "h2", text: "How do you practise it?" },
      { type: "ol", items: [
        "Pick one report or dashboard you rely on every week.",
        "Write down what it leaves out: which customers, which behaviours, which costs.",
        "Go and see the real thing this week: sit in on a sales call, read raw customer comments, or talk to the person doing the work.",
      ] },

      { type: "h2", text: "Common mistakes" },
      { type: "ul", items: [
        "Throwing maps away. The point is not to distrust every report but to know what each one leaves out.",
        "Trusting a map because it is detailed. More detail is not the same as a closer match to the ground.",
        "Updating the territory to fit the map, such as pushing customers to behave like the persona.",
      ] },

      { type: "h2", text: "Which dashboard have you stopped questioning?" },
      { type: "p", text: "Pick it, and go and check the ground behind it this week." },
    ],
    faq: [
      { q: "What does \"the map is not the territory\" mean?", a: "That any description of reality, such as a report, dashboard, model or plan, is a simplification and not reality itself. Maps are useful, but only as far as they still match the ground." },
      { q: "Who said \"the map is not the territory\"?", a: "Alfred Korzybski introduced the phrase in a 1931 paper, reprinted in Science and Sanity (1933). He credited mathematician Eric Temple Bell for the related phrase \"the map is not the thing mapped\"." },
      { q: "What is a business example of the map not being the territory?", a: "New Coke. In 1985 Coca-Cola changed its formula after taste tests with nearly 200,000 consumers, then brought the original back as Coca-Cola Classic 79 days later. The tests measured taste, not the attachment people felt to the brand." },
      { q: "How can leaders apply it?", a: "Treat every report as a simplified map, list what it leaves out, and regularly go and see the real thing: customers, the team doing the work, and raw data." },
    ],
    sources: [
      { label: "Map–territory relation (Wikipedia), on Alfred Korzybski's 1931 paper and Science and Sanity (1933)", href: "https://en.wikipedia.org/wiki/Map%E2%80%93territory_relation" },
      { label: "Alfred Korzybski, Science and Sanity (1933) (Wikipedia)", href: "https://en.wikipedia.org/wiki/Science_and_Sanity" },
      { label: "The Coca-Cola Company, \"New Coke: The Most Memorable Marketing Blunder Ever?\"", href: "https://www.coca-colacompany.com/about-us/history/new-coke-the-most-memorable-marketing-blunder-ever" },
    ],
    keywords: ["the map is not the territory", "Alfred Korzybski", "map territory relation", "New Coke", "mental models", "agency leadership", "decision making", "dashboards"],
  },
  {
    slug: "confirmation-bias",
    title: "Confirmation Bias: Look for What Proves You Wrong",
    seoTitle: "Confirmation Bias: A Mental Model for Leaders",
    description:
      "Confirmation bias is looking for proof we're right, not proof we're wrong. Where it comes from (Wason's 2-4-6 task) and how agency leaders can test their beliefs.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-13",
    digestDate: "2026-12-13",
    summary:
      "Confirmation bias is the habit of looking for evidence that we're right instead of evidence that we're wrong. In 1960, psychologist Peter Wason asked people to find the rule behind the numbers 2, 4, 6. Most only tested numbers that fit their own guess, and only 6 of 29 named the right rule (any three rising numbers) on their first try. The fix is to ask what would prove you wrong, then go and look for it.",
    takeaways: [
      "Confirmation bias is seeking or reading evidence in ways that favour what we already believe.",
      "In Peter Wason's 1960 2-4-6 task, most people only tested examples that fit their guess.",
      "Only 6 of 29 people named the right rule, any three rising numbers, without a wrong guess first.",
      "In agencies it hides in the concept we love, friendly research questions and reports that only show what worked.",
      "The fix: ask what evidence would prove you wrong, then go and look for it.",
    ],
    carousel: cards("confirmation-bias", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: confirmation bias. We look for proof that we're right, not proof that we're wrong.",
      "Card 2 of 6. The idea: seek what proves you wrong. The trap: \"See? The data agrees with me.\" The fix: look for the evidence that would change your mind.",
      "Card 3 of 6. The origin: 1960. Psychologist Peter Wason asked people to find the rule behind the numbers 2, 4, 6. Most tested only examples that fit their guess. Few tried numbers that could prove their idea wrong, so many confidently named the wrong rule.",
      "Card 4 of 6. In agencies: proof you went looking for. The concept you love: ask the team why it might fail. Client research: write questions that could disprove you. Campaign reports: show what didn't work, too.",
      "Card 5 of 6. Try it this week: argue the other side. One, pick one belief you hold about your work. Two, ask what evidence would prove it wrong. Three, go and look for that evidence.",
      "Card 6 of 6. Remember: look for what proves you wrong. After Peter Wason (1960). What belief at work have you never tested? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "You love a new idea. So you show it to people who'll agree. Every sign says yes. Then the market says no." },
      { type: "p", text: "Nobody lied to you. You just went looking for the answer you wanted, and you found it. That habit has a name: confirmation bias." },

      { type: "h2", text: "What is confirmation bias?" },
      { type: "p", text: "Confirmation bias is the tendency to **look for proof that we're right, not proof that we're wrong**. Psychologist Raymond Nickerson defined it as \"the seeking or interpreting of evidence in ways that are partial to existing beliefs, expectations, or a hypothesis in hand.\"" },
      { type: "p", text: "It shows up in what we look for, in which evidence we notice, and in how we read evidence that could go either way. Once we believe something, agreement feels like data and disagreement feels like noise." },

      { type: "h2", text: "Where does the idea come from?" },
      { type: "p", text: "The classic experiment is **Peter Wason's 2-4-6 task**, published in 1960 in the Quarterly Journal of Experimental Psychology. Wason told people that the numbers 2, 4, 6 followed a rule he had in mind. Their job was to find the rule by suggesting new sets of three numbers. After each set, he told them whether it fitted." },
      { type: "p", text: "Most people quickly formed a guess, such as \"add two each time\", and then tested sets that fitted it, like 8, 10, 12. Every answer came back yes, so they grew more confident. Very few tried a set that could prove their guess wrong." },
      { type: "p", text: "The real rule was simply **any three rising numbers**. In Wason's study, only 6 of 29 people named the correct rule without first announcing a wrong one. The rest had plenty of evidence. It was just the wrong kind." },

      { type: "h2", text: "Why do smart people fall for it?" },
      { type: "p", text: "Testing to confirm feels productive. Each yes feels like progress, and looking for a no feels like working against yourself. Being proved right is also more pleasant than being proved wrong, especially when you've put your name, time or budget behind an idea." },
      { type: "p", text: "Experience doesn't remove the bias. It can make it stronger, because the more you've invested in a belief, the more you want it to survive." },

      { type: "h2", text: "How does confirmation bias show up in marketing and agencies?" },
      { type: "ul", items: [
        "**The concept you fall in love with.** The team presents the reasons it will work and never asks why it might fail.",
        "**Friendly research.** Questions written so the client's favourite idea wins, or groups made up of people who already like the brand.",
        "**Rosy reports.** Campaign reports that show only what worked, so nobody learns from what didn't.",
        "**The pitch post-mortem.** \"We lost on price\" is easier to believe than \"our idea wasn't strong enough\".",
      ] },
      { type: "p", text: "It works against good decisions in the same way as [opportunity cost](/insights/opportunity-cost) does: what you don't look at still affects the result." },

      { type: "h2", text: "How do you practise it?" },
      { type: "ol", items: [
        "Pick one belief you hold about your work, a client or your market.",
        "Ask what evidence would prove it wrong. Be specific.",
        "Go and look for that evidence this week, and invite someone to argue the other side.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "Asking for opinions instead of tests. \"Do you like it?\" invites agreement. \"What would make this fail?\" invites evidence." },
      { type: "p", text: "Treating disagreement as disloyalty. If the people who challenge an idea get punished, everyone learns to bring only good news." },

      { type: "h2", text: "What belief at work have you never tested?" },
      { type: "p", text: "Pick the one you're most sure of. Then go and look for what proves you wrong." },
    ],
    faq: [
      { q: "What is confirmation bias in simple terms?", a: "It is the habit of looking for evidence that supports what we already believe, and overlooking evidence that could prove us wrong." },
      { q: "What was Wason's 2-4-6 task?", a: "In 1960, Peter Wason told people that 2, 4, 6 followed a rule and asked them to find it by testing new sets of three numbers. Most only tested sets that fitted their guess. The rule was simply any three rising numbers, and only 6 of 29 people named it correctly without a wrong guess first." },
      { q: "How can you reduce confirmation bias?", a: "Ask what evidence would prove your belief wrong, then go and look for it. Invite someone to argue the other side, and write research questions that could disprove your idea." },
      { q: "How does confirmation bias affect agencies?", a: "It shows up when teams defend a concept they love, write research that favours the client's preferred idea, or report only what worked. Each one hides the evidence that would improve the work." },
    ],
    sources: [
      { label: "P. C. Wason (1960), \"On the failure to eliminate hypotheses in a conceptual task\", Quarterly Journal of Experimental Psychology 12(3), 129-140", href: "https://doi.org/10.1080/17470216008416717" },
      { label: "Raymond S. Nickerson (1998), \"Confirmation Bias: A Ubiquitous Phenomenon in Many Guises\", Review of General Psychology 2(2), 175-220", href: "https://pages.ucsd.edu/~cmckenzie/nickersonConfirmationBias.pdf" },
      { label: "Wikipedia, \"Confirmation bias\"", href: "https://en.wikipedia.org/wiki/Confirmation_bias" },
    ],
    keywords: ["confirmation bias", "Peter Wason", "2-4-6 task", "Wason rule discovery", "mental models", "agency leadership", "decision making", "cognitive bias"],
  },
  {
    slug: "opportunity-cost",
    title: "Opportunity Cost: Every Yes Is a No to Something Else",
    seoTitle: "Opportunity Cost: A Mental Model for Leaders",
    description:
      "Opportunity cost is the value of the best option you give up. Where it comes from (Bastiat's broken window), and how agency leaders can price the unseen.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-09",
    digestDate: "2026-12-09",
    summary:
      "Opportunity cost is the value of the best alternative you give up when you make a choice. Frédéric Bastiat's 1850 essay \"That Which Is Seen, and That Which Is Not Seen\" made the point with a broken shop window: everyone sees the glazier get paid, but no one sees the new shoes the shopkeeper would have bought instead. Good decisions weigh what is not seen.",
    takeaways: [
      "Opportunity cost is the value of the best option you give up when you choose.",
      "It is easy to miss because the option you gave up never happens, so you never see it.",
      "Frédéric Bastiat's 1850 broken-window parable is the classic illustration of seen and unseen effects.",
      "\"Free\" work, extra pitches and small quick projects all carry costs in time, focus and energy.",
      "Before saying yes, name the best thing you would give up, and only say yes if it still wins.",
    ],
    carousel: cards("opportunity-cost", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: opportunity cost. Every yes is a no to something else.",
      "Card 2 of 6. The idea: every yes has a price. The trap: \"It's free, so why not take it on?\" The fix: ask what the same time and money could do elsewhere.",
      "Card 3 of 6. The origin: 1850. In his essay \"That Which Is Seen, and That Which Is Not Seen\", Frédéric Bastiat urged readers to weigh the unseen effects of a choice. The cost of a choice includes the best option you gave up, even if you never see it.",
      "Card 4 of 6. In agencies: the hidden price of yes. The small \"quick\" client ties up your best team for months. The extra pitch pulls focus from clients you already have. The free favour costs time you could bill or rest.",
      "Card 5 of 6. Try it this week: price the unseen. One, pick one yes you are about to give. Two, write the best thing you would give up for it. Three, only say yes if it still wins.",
      "Card 6 of 6. Remember: what you don't see still costs you. After Frédéric Bastiat (1850). What did your last yes quietly cost you? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "A client offers a small, quick project. Easy money, right? Then your best team is tied up for three months." },
      { type: "p", text: "The project paid. But something else didn't happen: the bigger pitch you couldn't staff, the client you couldn't give attention to, the week of thinking time that disappeared. That invisible price has a name: opportunity cost." },

      { type: "h2", text: "What is opportunity cost?" },
      { type: "p", text: "Opportunity cost is the value of the **best alternative you give up** when you make a choice. Time, money, attention and people are limited, so every yes is also a no to something else." },
      { type: "p", text: "It's easy to miss because the alternative never happens. You see the result of the choice you made. You never see the result of the one you passed on." },

      { type: "h2", text: "Where does the idea come from?" },
      { type: "p", text: "The clearest early statement is **Frédéric Bastiat's** 1850 essay \"That Which Is Seen, and That Which Is Not Seen\" (\"Ce qu'on voit et ce qu'on ne voit pas\"). Its opening parable is the broken window." },
      { type: "p", text: "A shopkeeper's son breaks a pane of glass. Onlookers console him: at least the glazier gets work. Bastiat agrees the glazier's six francs are real, and that is what is seen. What is not seen is how the shopkeeper would otherwise have spent those six francs, for example on new shoes. The town hasn't gained anything. The shopkeeper simply has a window instead of a window and a pair of shoes." },
      { type: "p", text: "The phrase \"opportunity cost\" came later, but the lesson is Bastiat's: a good decision weighs the effects you can't see as well as the ones you can." },

      { type: "h2", text: "Why do we ignore it?" },
      { type: "p", text: "Visible costs feel real; invisible ones don't. A price tag gets debated. An hour of your best designer's time, a weekend, or a month of leadership attention rarely does. \"Free\" makes it worse, because a zero price hides everything else the choice consumes." },

      { type: "h2", text: "How does opportunity cost show up in marketing and agencies?" },
      { type: "ul", items: [
        "**The small \"quick\" client.** It looks like easy revenue, then ties up your best team for months.",
        "**The extra pitch.** Every speculative pitch pulls focus from clients you already have.",
        "**The free favour.** It costs time you could bill, or time you needed to rest.",
        "**The new service line.** Building it means not deepening what you're already known for.",
      ] },
      { type: "p", text: "It pairs well with the [sunk cost fallacy](/insights/sunk-cost-fallacy): sunk costs are the past you can't recover, opportunity costs are the future you give up. Good decisions ignore the first and weigh the second." },

      { type: "h2", text: "How do you practise it?" },
      { type: "ol", items: [
        "Pick one yes you're about to give this week.",
        "Write down the best thing you would give up for it.",
        "Only say yes if it still wins against that alternative.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "Comparing against nothing. \"Is this project worth doing?\" is the wrong question. \"Is it worth more than the best other use of the same people and time?\" is the right one." },
      { type: "p", text: "Counting only money. In agencies the scarcest resources are senior attention and team energy, and they don't show up on the quote." },

      { type: "h2", text: "What did your last yes quietly cost you?" },
      { type: "p", text: "Look back at one recent yes. Name what it pushed out. Then make the next yes on purpose." },
    ],
    faq: [
      { q: "What is opportunity cost in simple terms?", a: "It is the value of the best option you give up when you choose something else. Every yes uses time, money or attention that could have gone somewhere else." },
      { q: "Who came up with opportunity cost?", a: "Frédéric Bastiat illustrated the idea in his 1850 essay \"That Which Is Seen, and That Which Is Not Seen\" with the parable of the broken window. The term itself came into use among economists later." },
      { q: "What is the difference between opportunity cost and sunk cost?", a: "A sunk cost has already been spent and can't be recovered, so it shouldn't drive future decisions. An opportunity cost is the future value you give up by choosing one option, so it should." },
      { q: "How can agencies use opportunity cost?", a: "Before taking on a small project, a free favour or an extra pitch, name the best alternative use of the same people and time, and only say yes if the new work still wins." },
    ],
    sources: [
      { label: "Frédéric Bastiat, \"That Which Is Seen, and That Which Is Not Seen\" (1850), Library of Economics and Liberty", href: "https://www.econlib.org/library/Bastiat/basEss.html?chapter_num=4" },
      { label: "Wikipedia, \"Parable of the broken window\"", href: "https://en.wikipedia.org/wiki/Parable_of_the_broken_window" },
      { label: "Foundation for Economic Education, \"How to See the Unseen through the Broken Window Parable\"", href: "https://fee.org/articles/how-to-see-the-unseen-through-the-broken-window-parable/" },
    ],
    keywords: ["opportunity cost", "Frédéric Bastiat", "broken window", "that which is seen and that which is not seen", "mental models", "agency leadership", "decision making", "saying no"],
  },
  {
    slug: "high-agency",
    title: "High Agency: Treat \"Impossible\" as the Start of a Conversation",
    seoTitle: "High Agency: A Mental Model for Leaders",
    description:
      "What agency and high agency mean, where the ideas come from (Bandura, Eric Weinstein, George Mack) and how agency teams can practise high agency every week.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-05",
    digestDate: "2026-12-05",
    summary:
      "Agency is the capacity to act on your life rather than just react to it; psychologist Albert Bandura described people as contributors to their life circumstances, not just products of them. High agency goes further: when someone says something is impossible, a high-agency person treats that as the start of a new line of thinking, not the end of the conversation.",
    takeaways: [
      "Agency is acting on your circumstances instead of waiting for them to change.",
      "Albert Bandura described people as \"contributors to their life circumstances, not just products of them.\"",
      "Eric Weinstein's test for high agency: does \"impossible\" end the conversation, or start a second dialogue in your mind?",
      "High agency is not recklessness. It is refusing to treat the first \"no\" as the final answer.",
      "In agency work it shows up as smaller first steps, new routes around blockers, and learning before being asked.",
    ],
    carousel: cards("high-agency", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: agency and high agency. Does \"impossible\" end the conversation, or start a new one?",
      "Card 2 of 6. The idea: act on life, don't wait for it. The trap: \"That's not my job. Someone should fix this.\" The fix: ask what can I do about this, starting today?",
      "Card 3 of 6. The origin: 2016. Psychologist Albert Bandura described people as contributors to their life circumstances, not just products of them. In 2016, Eric Weinstein named the test for high agency: \"When you're told that something is impossible, is that the end of the conversation, or does that start a second dialogue in your mind?\"",
      "Card 4 of 6. In agencies: owners, not passengers. \"The client has no budget\": find a smaller first step they can say yes to. A blocker on a project: find another route before you escalate. A new tool nobody knows: learn it this week, then teach the team.",
      "Card 5 of 6. Try it this week: start the second dialogue. One, write down one thing you've called impossible. Two, list three ways around it, however unlikely. Three, take the smallest one this week.",
      "Card 6 of 6. Remember: happen to life. After George Mack. What have you accepted as impossible? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Two people hear the same word: impossible. One goes home. The other starts asking how." },
      { type: "p", text: "Same facts, same constraints, different response. That difference has a name: agency. And the version that keeps asking after everyone else has stopped is what people now call high agency." },

      { type: "h2", text: "What is agency?" },
      { type: "p", text: "Agency is the capacity to act on your life rather than simply react to it. In psychology, the idea is most closely tied to **Albert Bandura**, the Stanford psychologist behind social cognitive theory. He described people as \"contributors to their life circumstances, not just products of them.\"" },
      { type: "p", text: "Bandura broke agency into a few working parts: setting intentions, thinking ahead about consequences, regulating your own behaviour, and reflecting on whether your actions are working. None of these require unusual talent. They are habits." },

      { type: "h2", text: "What is high agency?" },
      { type: "p", text: "High agency is agency turned up. The phrase was popularised after the mathematician and investor **Eric Weinstein** described it on The Tim Ferriss Show in 2016. His test is a single question: \"When you're told that something is impossible, is that the end of the conversation, or does that start a second dialogue in your mind?\"" },
      { type: "p", text: "The writer **George Mack** later turned the idea into a widely shared framework. His shortest description asks whether people are happening to life, or life is happening to them." },

      { type: "h2", text: "Why does it matter?" },
      { type: "p", text: "Most problems at work don't arrive with a clear owner. A low-agency response waits for someone with more authority, more budget or more time. A high-agency response asks what can be done now, with what is already available. Over months, that difference compounds: the high-agency person tries more things, learns faster and becomes the one others bring problems to." },
      { type: "p", text: "It pairs well with [first principles thinking](/insights/first-principles-thinking): break the \"impossible\" down to what is actually fixed, and you often find a route the obvious answer missed." },

      { type: "h2", text: "How does high agency show up in marketing and agencies?" },
      { type: "ul", items: [
        "**\"The client has no budget.\"** Low agency stops there. High agency asks what smaller first step the client could say yes to.",
        "**A project is blocked.** Before escalating, look for another route: a different supplier, a simpler version, a workaround for this week.",
        "**A new tool nobody knows.** Learn it this week, then teach the team, instead of waiting for formal training.",
        "**A pitch looks out of reach.** Ask what would have to be true to win, then go after the one thing you can change.",
      ] },

      { type: "h2", text: "How do you practise high agency?" },
      { type: "ol", items: [
        "Write down one thing at work you've called impossible.",
        "List three ways around it, however unlikely they seem.",
        "Take the smallest one this week, and see what you learn.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "High agency is not being loud, reckless or ignoring the people around you. Pushing past every \"no\" without listening is just stubbornness. The skill is treating a \"no\" as information: what exactly is blocked, and what isn't?" },
      { type: "p", text: "The other mistake is thinking agency is a fixed trait. Bandura's work frames it as something people exercise, which means it can be practised. Small wins build the belief that your actions make a difference, and that belief makes the next attempt more likely." },

      { type: "h2", text: "What have you accepted as impossible?" },
      { type: "p", text: "Pick one thing this week. Start the second dialogue, and take one small step on it." },
    ],
    faq: [
      { q: "What does high agency mean?", a: "High agency means treating \"impossible\" as the start of problem-solving rather than the end. A high-agency person looks for ways around a constraint instead of waiting for permission or for circumstances to change." },
      { q: "Who came up with the term high agency?", a: "The phrase was popularised by Eric Weinstein, who described it on The Tim Ferriss Show in 2016. Writer George Mack later developed it into a widely shared framework. The underlying idea of human agency is central to Albert Bandura's social cognitive theory." },
      { q: "Is high agency the same as being stubborn?", a: "No. Stubbornness ignores new information. High agency treats a \"no\" as information about what is blocked, then looks for another route." },
      { q: "Can you learn high agency?", a: "Yes. Bandura's research frames agency as something people exercise. Taking small actions and seeing that they work builds the belief that makes bigger attempts possible." },
    ],
    sources: [
      { label: "Albert Bandura, \"Social Cognitive Theory: An Agentic Perspective\", Annual Review of Psychology (2001)", href: "https://doi.org/10.1146/annurev.psych.52.1.1" },
      { label: "Albert Bandura, \"Toward a Psychology of Human Agency\", Perspectives on Psychological Science (2006)", href: "https://doi.org/10.1111/j.1745-6916.2006.00011.x" },
      { label: "The Portal Wiki, \"High Agency\" (Eric Weinstein on The Tim Ferriss Show, 2016)", href: "https://theportal.wiki/wiki/High_Agency" },
      { label: "George Mack, High Agency", href: "https://www.highagency.com" },
    ],
    keywords: ["high agency", "agency", "human agency", "Albert Bandura", "Eric Weinstein", "George Mack", "mental models", "agency leadership", "ownership mindset"],
  },
  {
    slug: "occams-razor",
    title: "Occam's Razor: Start With the Simplest Explanation",
    seoTitle: "Occam's Razor: A Mental Model for Leaders",
    description:
      "Occam's razor: start with the explanation that needs the fewest assumptions. Where it comes from, what Ockham actually wrote, and how agencies can use it.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-03",
    digestDate: "2026-12-03",
    summary:
      "Occam's razor says that when several explanations fit the facts, start with the one that needs the fewest assumptions. It is named after William of Ockham, a 14th-century English friar, who wrote that \"plurality should not be posited without necessity.\" The simplest explanation isn't always right, but it is the best place to start checking.",
    takeaways: [
      "Occam's razor: of the explanations that fit the facts, test the one with the fewest assumptions first.",
      "It is named after William of Ockham, a 14th-century English friar and philosopher.",
      "The famous wording \"entities must not be multiplied beyond necessity\" came from later writers, not Ockham himself.",
      "Simple doesn't mean always right. It means start there, and add assumptions only when the facts demand them.",
      "In agencies, check the basics (the offer, the link, the audience) before building a complex theory.",
    ],
    carousel: cards("occams-razor", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: Occam's razor. The simplest explanation that fits the facts usually wins.",
      "Card 2 of 6. The idea: simple beats clever. The trap: \"it must be a complex mix of factors.\" The fix: start with the explanation that needs the fewest assumptions.",
      "Card 3 of 6. The origin: 1300s. Named after William of Ockham, a 14th-century English friar who argued for explaining things without needless assumptions. The famous phrasing, \"entities should not be multiplied beyond necessity\", came from later writers, not Ockham himself.",
      "Card 4 of 6. In agencies: fewer assumptions, better calls. Sales dropped: check tracking before blaming the market. The campaign flopped: was the offer clear? Start there. The client is unhappy: ask them before guessing.",
      "Card 5 of 6. Try it this week: cut the extra story. One, list every explanation for a problem you have. Two, count the assumptions each one needs. Three, test the simplest one first.",
      "Card 6 of 6. Remember: fewest assumptions first. After William of Ockham (1300s). Which problem are you overcomplicating right now? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Sales drop overnight. Within an hour, the team has three theories: the algorithm changed, the economy is softening, a competitor launched something." },
      { type: "p", text: "Then someone clicks through the site and finds the checkout link is broken. That's a hypothetical, but most teams have lived a version of it. Occam's razor is the habit that finds the broken link first." },

      { type: "h2", text: "What is Occam's razor?" },
      { type: "p", text: "Occam's razor is a problem-solving principle: when several explanations fit the facts, start with the one that needs the **fewest assumptions**. Every extra assumption is another thing that has to be true, and another place your explanation can be wrong." },
      { type: "p", text: "It's often shortened to \"the simplest explanation is usually right\". That's a useful slogan, but the more precise version is better: don't add complexity you don't need to explain what you're seeing." },

      { type: "h2", text: "Where does Occam's razor come from?" },
      { type: "p", text: "It's named after **William of Ockham** (c. 1287–1347), an English Franciscan friar and philosopher. Ockham used the principle so often and so sharply that it became attached to his name. One way he put it, in Latin, was pluralitas non est ponenda sine necessitate: \"plurality should not be posited without necessity.\"" },
      { type: "p", text: "The best-known wording, \"entities must not be multiplied beyond necessity\", isn't Ockham's. Historians have traced it to the 17th-century Irish Franciscan John Punch, who called it a common saying of the scholastics. The name \"Occam's razor\" itself came centuries after Ockham died." },

      { type: "h2", text: "Why does it work?" },
      { type: "p", text: "Each assumption carries a chance of being wrong, and those chances stack up. An explanation that needs five things to be true is usually less likely than one that needs one. Simple explanations are also faster and cheaper to test, so starting there saves time even when they turn out to be wrong." },
      { type: "p", text: "Doctors learn a version of this: \"when you hear hoofbeats, think horses, not zebras.\" Common causes are common. Rare ones exist, but you rule out the likely ones first." },

      { type: "h2", text: "How does it apply in marketing and agencies?" },
      { type: "p", text: "Agencies are full of clever people, which makes it tempting to reach for clever explanations. When something goes wrong, check the basics before writing the ten-page theory:" },
      { type: "ul", items: [
        "**A campaign flops.** Was the offer clear? Did the link work? Did the right people actually see it?",
        "**Sales or leads drop.** Is the tracking still firing? Did a form, page or payment step break?",
        "**A client goes quiet.** Before guessing at politics or budget cuts, ask them. They may simply be busy.",
        "**A pitch is lost.** Was the price or the timing wrong before you assume the creative missed?",
      ] },
      { type: "p", text: "It pairs well with [Hanlon's razor](/insights/hanlons-razor): don't assume malice when a mistake explains it, and don't assume a complex cause when a simple one does." },

      { type: "h2", text: "How do you practise Occam's razor?" },
      { type: "ol", items: [
        "Pick one problem you're trying to explain right now.",
        "List every explanation the team has offered.",
        "Count the assumptions each one needs to be true.",
        "Test the one with the fewest assumptions first. Add more only when the facts demand it.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "The biggest is treating the razor as proof. The simplest explanation isn't always right; it's just the best place to start. If the facts rule it out, move on to the next one." },
      { type: "p", text: "The second is oversimplifying: picking an explanation that's simple because it ignores some of the facts. The razor only chooses between explanations that **fit all the facts**. A simple story that leaves out half the evidence isn't simpler, it's incomplete." },

      { type: "h2", text: "Which problem are you overcomplicating right now?" },
      { type: "p", text: "Pick one this week. List the explanations, count the assumptions, and check the simplest one first. You may find the broken link before the big theory." },
    ],
    faq: [
      { q: "What is Occam's razor?", a: "It's the principle that when several explanations fit the facts, you should start with the one that needs the fewest assumptions." },
      { q: "Who came up with Occam's razor?", a: "It's named after William of Ockham, a 14th-century English friar and philosopher who used the principle often. The popular wording \"entities must not be multiplied beyond necessity\" came from later writers." },
      { q: "Does Occam's razor mean the simplest answer is always right?", a: "No. It tells you which explanation to test first. If the facts rule out the simple explanation, you move on to more complex ones." },
      { q: "How can agencies use Occam's razor?", a: "When a campaign underperforms or a client goes quiet, check the basics first: the offer, the links and tracking, the audience, or simply ask the client, before building a complex theory." },
    ],
    sources: [
      { label: "Encyclopaedia Britannica, \"Occam's razor\"", href: "https://www.britannica.com/topic/Occams-razor" },
      { label: "Stanford Encyclopedia of Philosophy, \"Simplicity\"", href: "https://plato.stanford.edu/entries/simplicity/" },
      { label: "W. M. Thorburn, \"The Myth of Occam's Razor\", Mind (1918)", href: "https://en.wikisource.org/wiki/The_Myth_of_Occam%27s_Razor" },
    ],
    keywords: ["Occam's razor", "Ockham's razor", "William of Ockham", "law of parsimony", "simplest explanation", "mental models", "agency leadership", "problem solving"],
  },
  /* ───────────────────────── First principles thinking ───────────────────────── */
  {
    slug: "first-principles-thinking",
    title: "First Principles Thinking: Stop Copying the Answer and Rebuild It",
    seoTitle: "First Principles Thinking: A Mental Model for Leaders",
    description:
      "First principles thinking: break a problem down to what's actually true, then rebuild. Aristotle's origin, Musk's battery example and how agencies can use it.",
    topics: ["mental-models", "leadership"],
    published: "2026-12-03",
    digestDate: "2026-12-03",
    summary:
      "First principles thinking means breaking a problem down to its most basic, verifiable truths and reasoning up from there, instead of copying how things have always been done. The idea goes back to Aristotle. Elon Musk popularised it with his example of pricing a battery from its raw materials rather than its historical cost.",
    takeaways: [
      "First principles thinking: break a problem down to what's actually true, then rebuild.",
      "Its opposite is reasoning by analogy: copying what's always been done.",
      "Aristotle wrote about knowing a thing through its first principles and simplest elements.",
      "Elon Musk's battery example contrasts a historical price of about $600 per kWh with about $80 of raw materials.",
      "In agencies, question defaults like templates, standard retainers and usual timelines.",
    ],
    carousel: cards("first-principles-thinking", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: first principles. Stop copying the answer. Rebuild it from what's true.",
      "Card 2 of 6. The idea: break it down, build it back up. The trap: it's always cost this, that's just the price. The fix: ask what's actually true, then rebuild from there.",
      "Card 3 of 6. The origin: $600 to $80. In an interview with Kevin Rose, Elon Musk said battery packs had historically cost about $600 per kWh. Priced from the raw materials on the London Metal Exchange, he said, it's about $80. The gap is the opportunity.",
      "Card 4 of 6. In agencies: defaults that nobody questions. The proposal template: built for the last client, not this one. The standard retainer: priced by habit, not by the work. The usual 6-week timeline: is it the need, or just the norm?",
      "Card 5 of 6. Try it this week: strip it back, then rebuild. One, pick one \"that's how it's done\" in your work. Two, list what's actually true: facts, costs, the real need. Three, rebuild the answer from those truths only.",
      "Card 6 of 6. Remember: reason up from what's true. After Aristotle and Elon Musk. What's one default in your work worth rebuilding? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Every industry has prices, timelines and processes that everyone simply accepts. \"That's what it costs.\" \"That's how long it takes.\"" },
      { type: "p", text: "First principles thinking asks a simple, uncomfortable question: is that actually true?" },

      { type: "h2", text: "What is first principles thinking?" },
      { type: "p", text: "First principles thinking means breaking a problem down to its most basic truths, the things you can verify, and then building a solution up from those, rather than starting from what others have done. Its opposite is **reasoning by analogy**: doing something because it's similar to what's been done before." },
      { type: "p", text: "Analogy is fast and usually fine. First principles is slower, but it's how you find answers that are genuinely better rather than slightly different." },

      { type: "h2", text: "Where does it come from?" },
      { type: "p", text: "The idea is ancient. In his Physics, Aristotle wrote: \"we do not think that we know a thing until we are acquainted with its primary conditions or first principles, and have carried our analysis as far as its simplest elements.\"" },
      { type: "p", text: "In modern business, Elon Musk made the term popular. In an interview with Kevin Rose, he described it as a physics way of looking at the world: \"you boil things down to the most fundamental truths … and then reason up from there.\"" },

      { type: "h2", text: "What's the battery example?" },
      { type: "p", text: "Musk's best-known illustration is the electric car battery. People said battery packs had historically cost around $600 per kilowatt hour and wouldn't get much cheaper. Instead of accepting that, he asked what a battery is made of: cobalt, nickel, aluminium, carbon, polymers for separation and a steel can." },
      { type: "p", text: "Priced on the London Metal Exchange, he said, those materials came to about $80 per kilowatt hour. The difference between the accepted price and the cost of the materials wasn't a law of nature. It was an opportunity to find cleverer ways to put them together." },

      { type: "h2", text: "How does it apply in marketing and agencies?" },
      { type: "p", text: "Agencies run on defaults, and many were set for a different client, budget or era:" },
      { type: "ul", items: [
        "**The proposal template.** Built for the last pitch. Does this client need the same sections, or a different answer to a different problem?",
        "**The standard retainer.** Priced by habit. What does the work actually take, and what's it worth to the client?",
        "**The usual six-week timeline.** Is six weeks the need, or just the norm? Which steps truly depend on each other?",
        "**The default channel mix.** Do you recommend the same media split because it works, or because it's familiar?",
      ] },
      { type: "p", text: "You don't need to rebuild everything. Pick the defaults that cost the most or frustrate clients the most, and question those." },

      { type: "h2", text: "How do you practise first principles thinking?" },
      { type: "ol", items: [
        "Pick one \"that's how it's done\" in your work.",
        "Write down what you're assuming, and separate facts from habits.",
        "List what's actually true: the real constraints, real costs and the client's real need.",
        "Rebuild the answer from those truths only, then compare it with the default.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "The first is using it for everything. Reasoning from scratch takes energy; analogy is fine for low-stakes, well-understood decisions. The second is mistaking an opinion for a first principle. \"Clients won't pay for strategy\" is a belief, not a fact. It pairs well with [second-order thinking](/insights/second-order-thinking): once you've rebuilt an answer, ask what happens next." },

      { type: "h2", text: "What's one default in your work worth rebuilding?" },
      { type: "p", text: "Pick one this week. Strip it back to what's true, rebuild it, and see how different your answer looks." },
    ],
    faq: [
      { q: "What is first principles thinking?", a: "It's breaking a problem down to its most basic, verifiable truths and reasoning up from there, instead of copying how things have always been done." },
      { q: "Where does first principles thinking come from?", a: "The idea goes back to Aristotle, who wrote about knowing a thing through its first principles and simplest elements. Elon Musk popularised it in business." },
      { q: "What is Elon Musk's battery example?", a: "He said battery packs had historically cost about $600 per kWh, but buying the raw materials on the London Metal Exchange would cost about $80 per kWh, showing room to cut costs." },
      { q: "How can agencies use first principles thinking?", a: "Question defaults like proposal templates, standard retainers and usual timelines by listing what's actually true for the client, then rebuilding from there." },
    ],
    sources: [
      { label: "Aristotle, Physics, Book I (trans. R. P. Hardie and R. K. Gaye)", href: "https://etc.usf.edu/lit2go/98/physics/1662/book-1/" },
      { label: "Kevin Rose, Foundation interview with Elon Musk" },
    ],
    keywords: ["first principles thinking", "first principles", "reasoning by analogy", "Elon Musk battery", "Aristotle", "mental models", "agency leadership", "problem solving"],
  },
  /* ───────────────────────── Survivorship bias ───────────────────────── */
  {
    slug: "survivorship-bias",
    title: "Survivorship Bias: Why Copying Winners So Often Fails",
    seoTitle: "Survivorship Bias: A Mental Model for Leaders",
    description:
      "Survivorship bias: judging by the winners you can see and missing the failures you can't. Abraham Wald's bombers, marketing examples and how to avoid it.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-24",
    digestDate: "2026-11-24",
    summary:
      "Survivorship bias is the mistake of drawing conclusions only from the cases that survived, while the failures that dropped out stay invisible. The classic illustration is statistician Abraham Wald's work on damaged bombers in World War II. In marketing, it shows up whenever we copy viral campaigns or famous founders without asking how many people tried the same thing and failed.",
    takeaways: [
      "Survivorship bias: you only see the survivors, so the evidence is skewed.",
      "The classic example is Abraham Wald's analysis of bombers that made it home in World War II.",
      "The missing data, the failures, often holds the real lesson.",
      "In marketing it shows up as copying viral campaigns, famous founders and one-off hit ads.",
      "Before copying a success, ask what didn't make it, and why.",
    ],
    carousel: cards("survivorship-bias", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: survivorship bias. Why copying winners so often fails.",
      "Card 2 of 6. The idea: you only see the survivors. The trap: it worked for them, let's copy it. The fix: ask what didn't make it, and why.",
      "Card 3 of 6. The origin: World War II. Statistician Abraham Wald studied damage on bombers that made it home. The lesson: the planes hit in other places never came back. Armour where the survivors weren't hit.",
      "Card 4 of 6. In agencies: loud winners, quiet failures. The viral case study: you don't see the ones that flopped. The dropout founder: you don't hear from the ones who failed. The one ad that worked: same format, many quiet misses.",
      "Card 5 of 6. Try it this week: study what didn't make it. One, pick one success you want to copy. Two, find attempts that tried the same and failed. Three, copy what differs, not just what's visible.",
      "Card 6 of 6. Remember: study the failures too. After Abraham Wald, World War II. Which winning formula did you copy that didn't work? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "A campaign goes viral. Within a week, everyone is copying its format, its hook and its music. Most of the copies go nowhere." },
      { type: "p", text: "The problem isn't the copying. It's that we only studied the one that won." },

      { type: "h2", text: "What is survivorship bias?" },
      { type: "p", text: "Survivorship bias is the error of drawing conclusions from the cases that \"survived\" a selection process, while ignoring the ones that didn't. Because the failures disappear from view, the evidence we're left with makes success look more common, more repeatable and more about the visible traits than it really is." },

      { type: "h2", text: "Where does the idea come from?" },
      { type: "p", text: "The best-known illustration comes from World War II. The mathematician **Abraham Wald**, working with the Statistical Research Group at Columbia University, studied how to protect bombers given that armour adds weight. The data came from planes that made it back, marked with damage in some areas and not others." },
      { type: "p", text: "The obvious answer was to armour where the holes were. Wald's insight was the reverse: those planes survived despite being hit there. The planes hit in other places, such as the engines, were the ones that never came back, and they were missing from the data." },
      { type: "p", text: "Historians note that the popular version of the story is simplified. Wald did write technical memos on estimating aircraft vulnerability from the damage on surviving planes, but some dramatic details are hard to confirm. The lesson holds either way: **the missing data matters.**" },

      { type: "h2", text: "Why does it catch us out?" },
      { type: "p", text: "Survivors are visible by definition. They write books, give talks and get featured in case studies. Failures rarely do. So our sample of \"what works\" is filtered before we ever see it, and we mistake common traits of the winners for causes of their success." },
      { type: "p", text: "It's a cousin of [second-order thinking](/insights/second-order-thinking): both ask you to look past what's in front of you to what's happening out of view." },

      { type: "h2", text: "How does survivorship bias show up in marketing and agencies?" },
      { type: "ul", items: [
        "**The viral case study.** Award entries and LinkedIn posts show the campaigns that worked. The many that used the same format and flopped don't get written up.",
        "**The dropout founder.** A few famous founders left school and won. Many more did the same and their stories are never told.",
        "**The one ad that worked.** A brand's best-performing creative gets cloned, but the same idea may have failed in other tests that nobody looked at.",
        "**\"Best practice\" from top performers.** Tactics shared by the biggest accounts may be common to failures too; you just never see those accounts.",
      ] },

      { type: "h2", text: "How do you avoid survivorship bias?" },
      { type: "ol", items: [
        "Pick one success you're tempted to copy.",
        "Ask: how many people tried the same thing? Look for the attempts that failed, in your own data, in past tests or by asking around.",
        "Compare winners and losers. Copy what actually differs between them, not just what the winner happened to do.",
        "Keep a record of your own failed tests, so your team learns from the full picture.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "One mistake is to dismiss every success story. Winners still have lessons; the point is to check them against the failures. Another is to treat the missing data as unknowable. Often you can find it: archived campaigns, rejected concepts, A/B tests that lost. Like [inversion](/insights/inversion-mental-model), the habit is to look deliberately at the side of the picture you'd naturally ignore." },

      { type: "h2", text: "Which \"winning formula\" did you copy that didn't work?" },
      { type: "p", text: "Think of the last success you tried to repeat. What did the attempts that failed have in common? That's often where the real lesson is." },
    ],
    faq: [
      { q: "What is survivorship bias?", a: "It's the error of judging from the cases that survived a selection process, such as successful companies or campaigns, while ignoring the failures that dropped out of view." },
      { q: "What is the Abraham Wald bomber story?", a: "In World War II, statistician Abraham Wald studied damage on bombers that returned. His point was that the areas without holes on survivors, like the engines, were where hits brought planes down, so those areas needed protection." },
      { q: "Is the bomber story true?", a: "Wald did work on aircraft vulnerability using damage on surviving planes, but the popular retelling is simplified and some details are debated. The lesson about missing data stands." },
      { q: "How can marketers avoid survivorship bias?", a: "Before copying a successful campaign, look for similar attempts that failed, compare what differed, and keep records of your own failed tests." },
    ],
    sources: [
      { label: "Bill Casselman, \"The Legend of Abraham Wald\", American Mathematical Society Feature Column (2016)", href: "https://www.ams.org/samplings/feature-column/fc-2016-06" },
      { label: "Abraham Wald, A Method of Estimating Plane Vulnerability Based on Damage of Survivors (Statistical Research Group memoranda, 1943; reprinted by the Center for Naval Analyses, 1980)" },
    ],
    keywords: ["survivorship bias", "Abraham Wald", "bomber bullet holes", "selection bias", "mental models", "marketing case studies", "leadership", "decision making"],
  },
  /* ───────────────────────── Hanlon's razor ───────────────────────── */
  {
    slug: "hanlons-razor",
    title: "Hanlon's Razor: Assume a Mistake Before You Assume Malice",
    seoTitle: "Hanlon's Razor: A Mental Model for Leaders",
    description:
      "Hanlon's razor: never attribute to malice what a mistake explains. Where the saying comes from, agency examples, and how leaders can use it day to day.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-22",
    digestDate: "2026-11-22",
    summary:
      "Hanlon's razor is the rule of thumb \"Never attribute to malice that which is adequately explained by stupidity.\" It was printed under that name in Murphy's Law Book Two (1980). For leaders, it means looking for the simplest honest explanation, usually a mistake, a gap or a rush, before assuming someone acted against you.",
    takeaways: [
      "Hanlon's razor: don't assume bad intent when a mistake explains what happened.",
      "The saying was printed as \"Hanlon's razor\" in Murphy's Law Book Two (1980).",
      "Assuming malice starts a fight; assuming a mistake lets you fix the system.",
      "Most late replies, missed briefs and curt emails come from overload or unclear ownership.",
      "It's a starting assumption, not blind trust: check the facts before you react.",
    ],
    carousel: cards("hanlons-razor", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: Hanlon's razor. Mistake or malice? Bet on the mistake first.",
      "Card 2 of 6. The idea: mistake before malice. The trap: they're ignoring us on purpose. The fix: look for the simplest honest explanation first.",
      "Card 3 of 6. The origin: 1980. Murphy's Law Book Two printed a reader's line, credited as Hanlon's razor: \"Never attribute to malice that which is adequately explained by stupidity.\"",
      "Card 4 of 6. In agencies: looks like malice, usually isn't. A late reply: their inbox may simply be full. A missed brief: often nobody clearly owned it. A rude email: likely written in a rush.",
      "Card 5 of 6. Try it this week: check before you react. One, notice when you assume bad intent. Two, ask what's the simplest honest explanation. Three, check the facts, then fix the system together.",
      "Card 6 of 6. Remember: mistake before malice. After Hanlon's razor, 1980. When did a malicious move turn out to be a simple mistake? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "A client goes quiet for a week. A colleague skips your update in the meeting. A reply lands in your inbox with no greeting and one line of text." },
      { type: "p", text: "It's tempting to read intent into all of it. Hanlon's razor suggests a better first guess." },

      { type: "h2", text: "What is Hanlon's razor?" },
      { type: "p", text: "Hanlon's razor is a rule of thumb: **\"Never attribute to malice that which is adequately explained by stupidity.\"** In gentler words, when something goes wrong, assume a mistake, an oversight or a rush before you assume someone meant to hurt you." },
      { type: "p", text: "Like Occam's razor, it \"shaves away\" the less likely explanation. Deliberate bad intent takes planning and motive. Mistakes just need a busy day." },

      { type: "h2", text: "Where does Hanlon's razor come from?" },
      { type: "p", text: "The line was printed under the title \"Hanlon's razor\" in Arthur Bloch's 1980 collection Murphy's Law Book Two: More Reasons Why Things Go Wrong!, a book of reader-submitted laws in the spirit of Murphy's law. It is usually credited to Robert J. Hanlon of Scranton, Pennsylvania, although the book itself didn't say who Hanlon was." },
      { type: "p", text: "Similar ideas are much older. Writers have long noted that confusion and neglect cause more trouble in the world than cunning does. Hanlon's version stuck because it is short and easy to remember." },

      { type: "h2", text: "Why does it work?" },
      { type: "p", text: "Most of what goes wrong at work is ordinary: overloaded inboxes, unclear ownership, handovers that drop a detail, messages typed between meetings. Bad intent exists, but it is rarer than these everyday causes." },
      { type: "p", text: "Our minds tend to do the opposite. When something affects us, we explain it by the other person's character rather than their situation. Hanlon's razor is a deliberate correction to that habit." },
      { type: "p", text: "It also changes what you do next. **Assume malice, and you start a fight. Assume a mistake, and you fix the system.** The first leaves you defending yourself; the second gets you asking how the miss happened and how to stop it repeating." },

      { type: "h2", text: "How does Hanlon's razor apply in marketing and agencies?" },
      { type: "p", text: "Agency life is full of moments that look personal and usually aren't:" },
      { type: "ul", items: [
        "**The late client reply.** It can feel like you've been dropped. More often, their inbox is full, or the decision is waiting on someone above them.",
        "**The missed brief.** It looks like carelessness or a snub. Often nobody clearly owned the handover between account and creative teams.",
        "**The curt email.** It reads as rude. It was probably written on a phone, in a rush, between two other meetings.",
        "**The changed feedback.** A client reverses an approved direction. It can feel like bad faith, but it is often a new stakeholder seeing the work for the first time.",
      ] },
      { type: "p", text: "In each case, the razor buys you a calmer first move: a friendly check-in, a clearer owner, a quick call instead of an angry reply." },

      { type: "h2", text: "How do you practise Hanlon's razor?" },
      { type: "ol", items: [
        "Notice the moment you assume someone did it on purpose.",
        "Ask: what's the simplest honest explanation? List two or three ordinary causes.",
        "Check before you react. A short, neutral question usually tells you which explanation is true.",
        "Fix the system, not the person: clarify ownership, deadlines or the handover that failed.",
      ] },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "The razor is a starting assumption, not blind trust. If the same \"mistake\" keeps happening after you've fixed the system, the pattern is information too. Patterns deserve a direct conversation." },
      { type: "p", text: "It also isn't a way to excuse your own errors. Use it generously on others, and hold yourself to the fix. It pairs well with [Chesterton's fence](/insights/chestertons-fence): before you assume a rule or a person is being difficult, find out what's really going on." },

      { type: "h2", text: "When did a \"malicious\" move turn out to be a simple mistake?" },
      { type: "p", text: "Think of the last time you were sure someone did it on purpose. Was it a mistake after all? This week, try the simplest honest explanation first." },
    ],
    faq: [
      { q: "What is Hanlon's razor?", a: "It is the rule of thumb \"Never attribute to malice that which is adequately explained by stupidity\": assume a mistake before you assume bad intent." },
      { q: "Who came up with Hanlon's razor?", a: "It was printed as \"Hanlon's razor\" in Arthur Bloch's Murphy's Law Book Two (1980) and is usually credited to Robert J. Hanlon of Scranton, Pennsylvania." },
      { q: "Does Hanlon's razor mean people are never malicious?", a: "No. It's a starting assumption. If the same problem keeps happening after you've fixed the system, address the pattern directly." },
      { q: "How can leaders use Hanlon's razor?", a: "Before reacting, ask what the simplest honest explanation is, check the facts with a neutral question, then fix the process that allowed the mistake." },
    ],
    sources: [
      { label: "Arthur Bloch, Murphy's Law Book Two: More Reasons Why Things Go Wrong! (1980)" },
      { label: "Quote Investigator, \"Never Attribute to Malice That Which Is Adequately Explained by Stupidity\"", href: "https://quoteinvestigator.com/2016/12/30/not-malice/" },
    ],
    keywords: ["Hanlon's razor", "never attribute to malice", "Robert J. Hanlon", "Murphy's Law Book Two", "mental models", "leadership", "agency leadership", "assume positive intent"],
  },
  /* ───────────────────────── Chesterton's fence ───────────────────────── */
  {
    slug: "chestertons-fence",
    title: "Chesterton's Fence: Find Out Why a Rule Exists Before You Remove It",
    seoTitle: "Chesterton's Fence: A Mental Model for Leaders",
    description:
      "Chesterton's fence: don't remove a rule or process until you know why it was put there. Where the idea comes from, agency examples and how to apply it.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-21",
    digestDate: "2026-11-21",
    summary:
      "Chesterton's fence is the principle that you shouldn't remove a rule, process or tradition until you understand why it was put there. The idea comes from G.K. Chesterton's 1929 book The Thing, where a reformer wants to clear away a fence he sees no use for. Finding the original reason first lets you remove what's truly obsolete and keep, or improve, what still protects you.",
    takeaways: [
      "Chesterton's fence: understand why something exists before you remove it.",
      "It comes from G.K. Chesterton's 1929 book The Thing.",
      "Rules and processes often hide reasons nobody remembers, like a past mistake or a legal risk.",
      "The point isn't to keep everything. It's to change things knowingly.",
      "Before you scrap a rule, ask who set it up and what problem it solved.",
    ],
    carousel: cards("chestertons-fence", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: Chesterton's fence. Before you remove a rule, find out why it's there.",
      "Card 2 of 6. The idea: know why before you remove. The trap: this rule makes no sense, let's scrap it. The fix: find out why it was put up, then decide.",
      "Card 3 of 6. The origin: 1929. In The Thing, G.K. Chesterton imagines a reformer who finds a fence across a road and wants it gone. His reply: if you can't see what it's for, you're not ready to clear it away.",
      "Card 4 of 6. In agencies: old rules, hidden reasons. A slow approval step: it may be what stopped a costly mistake. An odd brand rule: it may come from a legal or market issue. A pointless report: someone upstream may rely on it.",
      "Card 5 of 6. Try it this week: ask before you scrap. One, pick one rule or process you want to cut. Two, ask who set it up and what problem it solved. Three, if the reason is gone, remove it; if it's still valid, improve it.",
      "Card 6 of 6. Remember: \"Go away and think.\" G.K. Chesterton, The Thing, 1929. Which rule at work would you scrap, and do you know why it exists? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Every team has a rule that makes no sense. A sign-off nobody reads. A form nobody likes. The urge is to scrap it." },
      { type: "p", text: "Chesterton's fence says: not yet. First, find out why it's there." },

      { type: "h2", text: "What is Chesterton's fence?" },
      { type: "p", text: "Chesterton's fence is the principle that you shouldn't remove a rule, process or tradition until you understand the reason it was put in place. If you can explain why it exists, you can judge whether that reason still applies. If you can't, you don't yet know what you'd be breaking." },
      { type: "p", text: "It isn't an argument for keeping everything. It's an argument for **changing things knowingly**." },

      { type: "h2", text: "Where does Chesterton's fence come from?" },
      { type: "p", text: "The idea comes from the English writer G.K. Chesterton, in his 1929 book The Thing, in the chapter \"The Drift from Domesticity\". He asks us to picture \"a fence or gate erected across a road\". A modern reformer walks up, sees no use for it and wants it cleared away." },
      { type: "p", text: "Chesterton's answer, given by \"the more intelligent type of reformer\", is the heart of the model: \"If you don't see the use of it, I certainly won't let you clear it away. Go away and think. Then, when you can come back and tell me that you do see the use of it, I may allow you to destroy it.\"" },
      { type: "p", text: "His point is that fences don't build themselves. Someone put it there for a reason. That reason may be out of date, but you can only know that once you've found it." },

      { type: "h2", text: "Why does it work?" },
      { type: "p", text: "Rules are often the scar tissue of past problems. Over time, people forget the problem but keep the rule. To a newcomer, the rule looks like friction with no purpose." },
      { type: "p", text: "Removing it can quietly bring the old problem back, sometimes months later, when nobody links the two. Asking \"why is this here?\" is a cheap way to avoid that. It's closely related to [second-order thinking](/insights/second-order-thinking): considering what happens next, not just the immediate win of removing friction." },

      { type: "h2", text: "How does Chesterton's fence apply in marketing and agencies?" },
      { type: "p", text: "Agencies inherit a lot of fences, from past leaders, past clients and past mistakes. A few common ones:" },
      { type: "ul", items: [
        "**A slow approval step.** An extra sign-off on artwork can feel like bureaucracy. It may exist because a wrong price or logo once went to print.",
        "**An odd brand rule.** A client insists a word never appears in their ads. It may come from a legal issue or a market where that word means something else.",
        "**A \"pointless\" report.** A weekly sheet nobody on the team reads may be feeding someone's finance forecast upstream.",
        "**A strange client habit.** A client who wants every email copied to a second person may have been burned by a missed decision before.",
      ] },
      { type: "p", text: "In each case, the reason might be gone. But a two-minute question to the right person usually tells you, and saves you from rediscovering the problem the hard way." },

      { type: "h2", text: "How do you practise Chesterton's fence?" },
      { type: "ol", items: [
        "Pick one rule, process or habit you want to cut.",
        "Ask who set it up and what problem it was meant to solve. Check old notes, tickets or the longest-serving person on the team.",
        "If the reason no longer applies, remove it with confidence and tell people why.",
        "If the reason still applies, keep the protection but improve how it works: faster, simpler, automated.",
        "Write the reason down, so the next person doesn't have to go fence-hunting.",
      ] },
      { type: "p", text: "That last step matters. Many fences become mysteries simply because nobody recorded why they went up." },

      { type: "h2", text: "What are the common mistakes?" },
      { type: "p", text: "The first mistake is treating the model as a veto on change. Chesterton's reformer is allowed to remove the fence. He just has to understand it first. Some fences really are useless, and finding that out is a good result." },
      { type: "p", text: "The second is endless investigation. For small, easily reversed changes, a quick question is enough. Save deeper digging for changes that are costly or hard to undo. [Inversion](/insights/inversion-mental-model) helps here: ask what could go wrong if this rule disappeared tomorrow." },

      { type: "h2", text: "Which rule would you scrap, and do you know why it exists?" },
      { type: "p", text: "Pick one this week. Find its reason. Then decide whether it stays, goes or gets better." },
    ],
    faq: [
      { q: "What is Chesterton's fence?", a: "It is the principle that you shouldn't remove a rule, process or tradition until you understand why it was put there in the first place." },
      { q: "Where does Chesterton's fence come from?", a: "From G.K. Chesterton's 1929 book The Thing, in the chapter \"The Drift from Domesticity\", where a reformer wants to clear away a fence across a road without knowing its purpose." },
      { q: "Does Chesterton's fence mean you should never change rules?", a: "No. It means you should find out why a rule exists before changing it. If the reason no longer applies, removing it is the right call." },
      { q: "How can leaders use Chesterton's fence?", a: "Before cutting a process, ask who set it up and what problem it solved, then remove it, keep it or improve it, and record the reason for the next person." },
    ],
    sources: [
      { label: "G.K. Chesterton, The Thing (1929), chapter \"The Drift from Domesticity\"" },
      { label: "The Society of G.K. Chesterton, \"Taking a Fence Down\"", href: "https://www.chesterton.org/taking-a-fence-down/" },
    ],
    keywords: ["Chesterton's fence", "Chesterton fence", "G.K. Chesterton", "second-order thinking", "mental models", "decision making", "change management", "agency leadership"],
  },
  /* ───────────────────────── Sunk cost fallacy ───────────────────────── */
  {
    slug: "sunk-cost-fallacy",
    title: "The Sunk Cost Fallacy: Why Leaders Keep Funding What Isn't Working",
    seoTitle: "Sunk Cost Fallacy: A Guide for Business Leaders",
    description:
      "The sunk cost fallacy: continuing something because of what you've already spent. The 1985 research behind it, agency examples and the fresh-start question.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-20",
    digestDate: "2026-11-20",
    summary:
      "The sunk cost fallacy is the habit of continuing a project, plan or relationship because of the time, money or effort already put in, rather than because of what lies ahead. Those past costs are gone whatever you decide. Better decisions compare only future costs and benefits, which is why the simplest test is: if we were starting today, would we choose this?",
    takeaways: [
      "A sunk cost is time, money or effort already spent that you can't get back.",
      "The fallacy is letting that past spend push you to keep going.",
      "Arkes and Blumer's 1985 theatre-ticket study showed people who paid more used their tickets more.",
      "It is also called the Concorde fallacy, after the supersonic jet that kept being funded.",
      "Ask the fresh-start question: if we were starting today, would we choose this?",
    ],
    carousel: cards("sunk-cost-fallacy", [
      "Card 1 of 6. Photo of Chan Leong. Mental models for leaders: The sunk cost fallacy. Why we keep going just because we've already paid.",
      "Card 2 of 6. The idea: what's spent is spent. The trap: we've already put so much in, we can't stop now. Why it's a trap: that money and time are gone whatever you decide next. The fix: decide on what's ahead, not what's behind.",
      "Card 3 of 6. The research: in 1985, psychologists Hal Arkes and Catherine Blumer sold theatre season tickets at three prices. People who paid full price went to more plays than those who got a discount. Same shows; only the money already spent was different. The Concorde fallacy: it's also named after the supersonic jet, which kept getting funded long after it was clear it wouldn't pay off.",
      "Card 4 of 6. In agencies: hard to walk away. A losing pitch: weeks of work in, but the fit was never right. A tired campaign: it's not working, but we paid for the shoot. A wrong hire: months of training already invested.",
      "Card 5 of 6. Try it this week: the fresh-start question. One, pick one project, client or tool you're quietly doubting. Two, ask: if we were starting today, would we choose this? Three, ignore what's spent and compare only what's still to come. Four, if the answer is no, stop, shrink or change it.",
      "Card 6 of 6. Remember: past costs are gone. Decide on what's ahead. What are you keeping only because you've paid for it? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "\"We've come too far to stop now.\" It sounds like grit. Often, it's a trap." },
      { type: "p", text: "The sunk cost fallacy explains why smart teams keep pouring time and money into things that stopped making sense a while ago." },

      { type: "h2", text: "What is the sunk cost fallacy?" },
      { type: "p", text: "A sunk cost is anything you have already spent and cannot get back: money, time, effort or reputation. The fallacy is letting that past spend drive your next decision." },
      { type: "p", text: "Rationally, sunk costs are gone whatever you choose next, so they shouldn't count. The only question that matters is whether the future benefits of continuing beat the future costs. In practice, the more we have put in, the harder it feels to walk away." },

      { type: "h2", text: "What does the research on sunk costs show?" },
      { type: "p", text: "In a well-known 1985 study, psychologists Hal Arkes and Catherine Blumer arranged for theatre season tickets at Ohio University to be sold at three different prices: full price and two discounts. Over the following months, people who had paid full price attended more plays than those who had paid less." },
      { type: "p", text: "The plays were the same and so were the seats. The only difference was how much each person had already spent, and that alone changed their behaviour." },
      { type: "p", text: "The same pattern is sometimes called the Concorde fallacy, a term used by biologists Richard Dawkins and Tamsin Carlisle in 1976. It refers to the supersonic airliner, which kept being funded long after it was clear it would not pay off, partly because so much had already been invested." },

      { type: "h2", text: "Why is the sunk cost fallacy so hard to resist?" },
      { type: "ul", items: [
        "**Stopping feels like admitting a mistake.** Continuing protects our pride, at least for a while.",
        "**Losses hurt more than gains please.** Walking away makes the loss feel real and final.",
        "**We don't want to look wasteful.** Abandoning something we paid for feels irresponsible, even when continuing wastes more.",
      ] },

      { type: "h2", text: "Where does the sunk cost fallacy show up in agencies?" },
      { type: "ul", items: [
        "**A losing pitch.** Weeks of strategy and creative have gone in, but it's clear the client wants something you don't do well. The work done is not a reason to keep chasing it.",
        "**A tired campaign.** The results are flat, but \"we paid for the shoot\" keeps it running. The production budget is spent either way; the media budget isn't.",
        "**A wrong hire or partner.** Months of onboarding make it tempting to give it \"one more quarter\", long after the signals are clear.",
        "**A tool or system.** A platform that never fit gets kept because of the licence fees and setup time already paid.",
      ] },
      { type: "p", text: "It is the mirror image of [the Pareto principle](/insights/pareto-principle): instead of freeing time for the vital few, sunk costs lock time into things that no longer earn it. And [second-order thinking](/insights/second-order-thinking) helps here too: ask what keeping the project going will cost next quarter, not what it cost last quarter." },

      { type: "h2", text: "How do you avoid the sunk cost fallacy?" },
      { type: "ol", items: [
        "Pick one project, client, campaign or tool you are quietly doubting.",
        "Ask the fresh-start question: if we were starting today, knowing what we know now, would we choose this?",
        "Compare only what is still to come: the remaining cost, effort and likely benefit.",
        "If the answer is no, stop it, shrink it or change it, and say so openly so the team learns it is safe to call time.",
      ] },
      { type: "p", text: "It also helps to set stop rules at the start: \"if this campaign isn't hitting X by week four, we pause and rethink.\" Deciding the exit before you are invested is much easier than deciding it after." },

      { type: "h2", text: "Is it always wrong to keep going?" },
      { type: "p", text: "No. Persistence is often exactly right. The difference is the reason. Keep going because the future looks worth it, not because the past was expensive. If the honest answer to the fresh-start question is yes, carry on with confidence." },

      { type: "h2", text: "What are you keeping only because you've paid for it?" },
      { type: "p", text: "Most teams have at least one. Name it this week, and decide on what's ahead." },
    ],
    faq: [
      { q: "What is the sunk cost fallacy?", a: "It is continuing a project or decision because of the time, money or effort already spent, instead of judging it on future costs and benefits." },
      { q: "What is an example of the sunk cost fallacy?", a: "In a 1985 study by Hal Arkes and Catherine Blumer, people who paid full price for theatre season tickets went to more plays than those who got discounts, even though the plays were the same." },
      { q: "Why is it called the Concorde fallacy?", a: "The supersonic Concorde kept receiving funding long after it was clear it would not pay off, partly because so much had already been invested. Biologists Dawkins and Carlisle used the term in 1976." },
      { q: "How can leaders avoid the sunk cost fallacy?", a: "Ask whether you would start the project today knowing what you know now, compare only future costs and benefits, and set stop rules before you are heavily invested." },
    ],
    sources: [
      { label: "Hal R. Arkes and Catherine Blumer, \"The Psychology of Sunk Cost\", Organizational Behavior and Human Decision Processes, 1985" },
      { label: "Richard Dawkins and Tamsin R. Carlisle, \"Parental investment, mate desertion and a fallacy\", Nature, 1976" },
      { label: "Hal R. Arkes and Peter Ayton, \"The Sunk Cost and Concorde Effects: Are Humans Less Rational Than Lower Animals?\", Psychological Bulletin, 1999" },
    ],
    keywords: ["sunk cost fallacy", "sunk cost", "Concorde fallacy", "escalation of commitment", "mental models", "decision making", "agency leadership"],
  },
  /* ───────────────────────── Pareto principle ───────────────────────── */
  {
    slug: "pareto-principle",
    title: "The Pareto Principle: Find the Vital Few That Drive Your Results",
    seoTitle: "Pareto Principle (80/20 Rule) for Business Leaders",
    description:
      "The Pareto principle, or 80/20 rule: a few causes usually drive most results. Where it comes from, how agencies can use it, and the mistakes to avoid.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-20",
    digestDate: "2026-11-20",
    summary:
      "The Pareto principle, also called the 80/20 rule, says that a small share of causes usually drives most of the results. It is a rule of thumb, not a law: the split might be 70/30 or 90/10. The useful habit is to rank your clients, channels, tasks or problems by impact, then give the vital few more attention and handle the rest more efficiently.",
    takeaways: [
      "A small share of causes usually drives most of the results; 80/20 is shorthand, not an exact law.",
      "Vilfredo Pareto noticed the pattern in land ownership in Italy in the 1890s.",
      "Quality pioneer Joseph Juran generalised it and called it \"the vital few and the trivial many\".",
      "Rank by results, not effort, to find your vital few.",
      "Don't ignore the rest: Juran later called them \"the useful many\".",
    ],
    carousel: cards("pareto-principle", [
      "Card 1 of 6. Photo of Chan Leong presenting. Mental models for leaders: The Pareto principle. Why a few things drive most of your results.",
      "Card 2 of 6. The idea: a few things do most of the work. A chart shows 20% of effort producing 80% of results. The vital few: a small share of causes drives most of the results. 80/20 is a rule of thumb, not a law. The split might be 70/30 or 90/10.",
      "Card 3 of 6. Where it comes from: in the 1890s, economist Vilfredo Pareto noticed about 20% of people owned about 80% of Italy's land. From land to factories: decades later, quality expert Joseph Juran saw the same pattern in manufacturing defects, and named the idea after Pareto.",
      "Card 4 of 6. In agencies: find your vital few. Clients: a few accounts often bring most of the profit, others take most of the time. Channels: one or two usually drive most of a campaign's results. Revisions: most rounds trace back to a few causes, like an unclear brief.",
      "Card 5 of 6. Try it this week: rank, then focus. One, pick one list: clients, channels, tasks or problems. Two, rank it by results: profit, leads or pain caused. Three, circle the top 20% and spot what they share. Four, give them more time, and cut, delegate or fix the rest.",
      "Card 6 of 6. Remember: the vital few and the trivial many. Joseph Juran's phrase for the Pareto principle. What's your vital few this month? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Most businesses spread their time evenly. Results almost never arrive evenly." },
      { type: "p", text: "The Pareto principle is a simple reminder of that gap, and a practical way to close it." },

      { type: "h2", text: "What is the Pareto principle?" },
      { type: "p", text: "The Pareto principle, often called the 80/20 rule, says that a small share of causes usually produces most of the effects. Roughly 20% of customers bring 80% of revenue; 20% of bugs cause 80% of crashes; 20% of tasks deliver 80% of the value." },
      { type: "p", text: "The numbers are shorthand. The real split might be 70/30, 90/10 or 95/5, and the two numbers don't have to add up to 100. What matters is the shape: results are lopsided, so effort should be too." },

      { type: "h2", text: "Where does the Pareto principle come from?" },
      { type: "p", text: "In the 1890s, the Italian economist Vilfredo Pareto observed in his work on political economy that roughly 80% of the land in Italy was owned by about 20% of the population, and found similar patterns elsewhere." },
      { type: "p", text: "Decades later, the quality pioneer Joseph M. Juran came across Pareto's work and saw the same pattern in manufacturing: a few causes produced most of the defects. He generalised the idea, named it after Pareto, and coined the phrase \"the vital few and the trivial many\". The Pareto chart, which ranks causes from biggest to smallest, became a standard quality tool." },

      { type: "h2", text: "Why does the Pareto principle matter for leaders?" },
      { type: "ul", items: [
        "**Even effort is mostly wasted effort.** If a few things drive most results, spreading time evenly means most of it goes where it matters least.",
        "**It tells you what to drop.** Ranking by impact makes it obvious which tasks, clients or channels to cut, delegate or automate.",
        "**It works on problems too.** A handful of root causes usually create most of the complaints, delays and rework. Fix those first.",
      ] },

      { type: "h2", text: "How does the Pareto principle apply in agencies and marketing?" },
      { type: "ul", items: [
        "**Clients.** A few accounts often bring most of the profit, while others take most of the team's time. Knowing which is which changes how you staff, price and renew.",
        "**Channels.** In most campaigns, one or two channels drive the bulk of results. Moving budget toward them usually beats spreading it thinly everywhere.",
        "**Revisions.** Most revision rounds trace back to a few causes: an unclear brief, a missing decision-maker, or feedback that arrives too late. Fixing the brief template can remove more rework than any amount of overtime.",
      ] },
      { type: "p", text: "It pairs well with [Parkinson's law](/insights/parkinsons-law): once you know the vital few tasks, give them tight, focused time instead of letting the trivial many expand to fill the week. And it helps define your [circle of competence](/insights/circle-of-competence): the work in your top 20% is often the work you are best at." },

      { type: "h2", text: "How do you run a quick Pareto analysis?" },
      { type: "ol", items: [
        "Pick one list: clients, channels, tasks, products or problems.",
        "Choose the result that matters: profit, leads, hours saved, or pain caused.",
        "Rank the list from biggest to smallest contributor, using real numbers where you have them.",
        "Circle the top group that drives most of the result, and look at what those items have in common.",
        "Give them more time, budget and attention. Cut, delegate, automate or fix the rest.",
      ] },

      { type: "h2", text: "What are the common mistakes with the 80/20 rule?" },
      { type: "ul", items: [
        "**Treating 80/20 as exact.** It is a pattern, not a formula. Use your own data to find your real split.",
        "**Ranking by effort instead of results.** The tasks that feel biggest are not always the ones that move the numbers.",
        "**Ignoring everything else.** Juran himself later preferred \"the useful many\" to \"the trivial many\": the rest still matters, it just needs a cheaper, simpler way of being handled.",
        "**Doing it once.** Your vital few change as clients, markets and channels change. Re-rank every quarter.",
      ] },

      { type: "h2", text: "What's your vital few this month?" },
      { type: "p", text: "Pick one list today and rank it. The answer is usually obvious within ten minutes, and it is rarely where most of your time is going." },
    ],
    faq: [
      { q: "What is the Pareto principle?", a: "It is the observation that a small share of causes usually drives most of the results, often summarised as the 80/20 rule. The exact split varies." },
      { q: "Who came up with the 80/20 rule?", a: "It is named after the economist Vilfredo Pareto, who noticed in the 1890s that about 20% of people owned about 80% of the land in Italy. Joseph Juran later generalised it as \"the vital few and the trivial many\"." },
      { q: "Is the 80/20 rule always 80 and 20?", a: "No. It is a rule of thumb. The real split might be 70/30 or 90/10, and the two numbers don't need to add up to 100." },
      { q: "How can an agency use the Pareto principle?", a: "Rank clients by profit, channels by results and revision rounds by cause, then focus time and budget on the top few and simplify, delegate or fix the rest." },
    ],
    sources: [
      { label: "Vilfredo Pareto, Cours d'économie politique, 1896" },
      { label: "Joseph M. Juran, Quality Control Handbook, 1951" },
    ],
    keywords: ["Pareto principle", "80/20 rule", "vital few", "Joseph Juran", "mental models", "prioritisation", "agency productivity"],
  },
  /* ───────────────────────── Circle of competence ───────────────────────── */
  {
    slug: "circle-of-competence",
    title: "Circle of Competence: Know Where Your Expertise Ends",
    seoTitle: "Circle of Competence for Leaders: Know Your Edges",
    description:
      "The circle of competence, Warren Buffett's idea that knowing the edge of your expertise matters more than its size. What it means and how agency leaders can use it.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-19",
    digestDate: "2026-11-19",
    summary:
      "Your circle of competence is the set of things you understand deeply enough to judge well. Warren Buffett's point is that the size of the circle matters far less than knowing exactly where it ends. Inside it, you can spot quality and problems early. Just outside it is where confident people make their most expensive mistakes.",
    takeaways: [
      "Your circle of competence is what you understand deeply enough to judge well.",
      "Warren Buffett described it in his 1996 letter to Berkshire Hathaway shareholders.",
      "Knowing the boundary matters more than the size of the circle.",
      "The costliest mistakes happen just outside the circle, where confidence runs ahead of knowledge.",
      "For every new brief, choose: decline, partner with a specialist, or invest to grow the circle.",
    ],
    carousel: cards("circle-of-competence", [
      "Card 1 of 6. Mental models for leaders: Circle of competence. The edge of what you know matters more than its size.",
      "Card 2 of 6. The idea: know where your circle ends. Inside the circle: what you understand deeply, so play here. The edge: where you think you know more than you do. Outside: say no, learn first, or bring in someone who knows.",
      "Card 3 of 6. Where it comes from: in 1996, Warren Buffett, in his letter to Berkshire Hathaway shareholders. You don't have to be an expert on every company, he wrote. You only need to judge the ones inside your circle of competence. Small circle, clear edges: the size of the circle matters far less than knowing exactly where it ends.",
      "Card 4 of 6. In agencies: tempting briefs. A brief in a new industry: win it, and you learn on the client's money. We can do that too: extra services stretch a team past what it does well. The partner route: bring in a specialist, and be honest about it.",
      "Card 5 of 6. Try it this week: draw your circle. One, list what your team does better than almost anyone. Two, list what you say yes to but do only adequately. Three, for the next brief, check which list it falls on. Four, decide: decline, partner, or grow the circle.",
      "Card 6 of 6. Remember: the size of that circle is not very important; knowing its boundaries, however, is vital. Warren Buffett, 1996 letter to shareholders. Which brief should you have said no to? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Nobody is good at everything. The problem is that most of us are not very precise about where \"good\" stops." },
      { type: "p", text: "The circle of competence is a simple way to draw that line, and to notice when you are about to step over it." },

      { type: "h2", text: "What is the circle of competence?" },
      { type: "p", text: "Your circle of competence is the set of subjects, markets and skills you understand deeply enough to judge well. Inside it, you can tell good work from average work, spot problems before they grow, and price risk sensibly." },
      { type: "p", text: "Outside it, you are guessing, even if it does not feel like guessing. The idea is not to make the circle as big as possible. It is to know exactly where its edge is, and to act differently on each side of it." },

      { type: "h2", text: "Where does the circle of competence come from?" },
      { type: "p", text: "Warren Buffett described it in his 1996 letter to Berkshire Hathaway shareholders. An investor, he wrote, does not need to be an expert on every company, or even many. They only need to be able to evaluate the companies within their circle of competence." },
      { type: "p", text: "Then came the line most people remember: \"The size of that circle is not very important; knowing its boundaries, however, is vital.\" His partner Charlie Munger applied the same thinking well beyond investing, to careers and to life." },

      { type: "h2", text: "Why does knowing your circle of competence work?" },
      { type: "ul", items: [
        "**You judge better where you know more.** Deep knowledge lets you see quality, risk and opportunity that others miss.",
        "**The danger zone is the edge.** Expensive mistakes rarely happen deep inside your expertise or far outside it. They happen just beyond the edge, where confidence runs ahead of knowledge.",
        "**It makes saying no easier.** A clear boundary turns a vague feeling of doubt into a simple test: is this inside the circle or not?",
      ] },

      { type: "h2", text: "How does the circle of competence apply in agencies and marketing?" },
      { type: "p", text: "Agencies are constantly invited to step outside their circle. Three situations come up again and again:" },
      { type: "ul", items: [
        "**A big brief in a new industry.** It is flattering and the budget is attractive. But if you win it, you are learning the category on the client's money, and they will feel it.",
        "**\"We can do that too.\"** Adding a service to keep a client happy, such as building an app when you are a creative shop, can stretch a team well past what it does well.",
        "**The partner route.** Bringing in a specialist for the part outside your circle, and being upfront about it, protects the client and your reputation. It is also the thinking behind [collaborating to go regional](/insights/independent-agencies-collaborate-to-go-regional): local partners know their market better than any outsider can.",
      ] },
      { type: "p", text: "None of this means never trying anything new. It means knowing when you are trying something new, and pricing, staffing and promising accordingly." },

      { type: "h2", text: "How do you find and use your circle of competence?" },
      { type: "ol", items: [
        "List what your team does better than almost anyone you compete with.",
        "List what you say yes to but only do adequately. Be honest; this list is usually longer.",
        "When the next brief arrives, check which list it falls on.",
        "Decide deliberately: decline it, partner with a specialist, or treat it as an investment in growing the circle, with the time and budget that learning really needs.",
      ] },
      { type: "p", text: "Pair it with [inversion](/insights/inversion-mental-model): ask what would guarantee failure on a project outside your circle, and you will usually find the answer is \"we didn't know what we didn't know\"." },

      { type: "h2", text: "Can you expand your circle of competence?" },
      { type: "p", text: "Yes, but slowly and on purpose. A circle grows through study, practice and small, low-risk projects, not by saying yes to a big brief and hoping. The honest test is whether you could explain the work, its risks and its economics to an expert without bluffing." },
      { type: "p", text: "It is also worth remembering that the circle can shrink. Markets, platforms and tools change. Something you were expert in five years ago may now sit at the edge." },

      { type: "h2", text: "Which brief should you have said no to?" },
      { type: "p", text: "Look back at the projects that hurt most last year. Many of them will turn out to have sat just outside the circle. Draw the line now, before the next one arrives." },
    ],
    faq: [
      { q: "What is a circle of competence?", a: "It is the set of subjects, markets and skills you understand deeply enough to judge well. The idea is to know its boundaries and act differently inside and outside it." },
      { q: "Who came up with the circle of competence?", a: "Warren Buffett described it in his 1996 letter to Berkshire Hathaway shareholders, and Charlie Munger applied it more widely to careers and life." },
      { q: "What does \"knowing its boundaries is vital\" mean?", a: "Buffett's point is that the size of your expertise matters less than being honest about where it ends, because the costliest mistakes happen just outside that edge." },
      { q: "How can a business apply the circle of competence?", a: "List what you do exceptionally and what you do only adequately, then for each new opportunity decide whether to decline it, partner with a specialist, or invest deliberately to grow your expertise." },
    ],
    sources: [
      { label: "Warren Buffett, Berkshire Hathaway 1996 letter to shareholders" },
    ],
    keywords: ["circle of competence", "Warren Buffett circle of competence", "mental models", "know your limits", "decision making", "agency strategy"],
  },
  /* ───────────────────────── Second-order thinking ───────────────────────── */
  {
    slug: "second-order-thinking",
    title: "Second-Order Thinking: Ask \"And Then What?\" Before You Decide",
    seoTitle: "Second-Order Thinking for Leaders: And Then What?",
    description:
      "Second-order thinking means asking \"and then what?\" before you decide. What it is, where it comes from, and how agency and business leaders can use it this week.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-18",
    digestDate: "2026-11-17",
    summary:
      "Second-order thinking is the habit of asking one more question before you decide: and then what? First-order thinking stops at what happens right after a decision. Second-order thinking follows the chain to the second and third consequences, which is usually where the real cost, or the real payoff, shows up.",
    takeaways: [
      "Most people stop at step one. The real cost or payoff usually arrives in the second or third consequence.",
      "Howard Marks made \"second-level thinking\" famous in his 2011 book The Most Important Thing.",
      "In any connected system you can never do just one thing: every action has side effects.",
      "Quick wins often become slow costs: discounting, unlimited revisions and single points of failure.",
      "Before deciding, write down what the choice means in 10 minutes, 10 months and 10 years.",
    ],
    carousel: cards("second-order-thinking", [
      "Card 1 of 6. Mental models for leaders: Second-order thinking. The habit of asking one more question: and then what?",
      "Card 2 of 6. The idea: most people stop at step one. First-order thinking asks what happens right after I decide. Second-order thinking asks and then what, and after that? The real cost, or the real payoff, usually shows up in the second or third consequence.",
      "Card 3 of 6. Where it comes from: in 2011 investor Howard Marks made second-level thinking famous in his book The Most Important Thing. His point: if you think the same way as everyone else, you'll get the same results as everyone else. You can never do just one thing: ecologist Garrett Hardin's reminder that in any connected system, every action has side effects.",
      "Card 4 of 6. In agencies: quick wins, slow costs. Cut your fee to win a pitch; then what? The client anchors to that price and every project runs on thin margins. Say yes to every revision; then what? The client learns scope has no limit. Hire one senior star; then what? Does the team grow, or does everything route through one person?",
      "Card 5 of 6. Try it this week: go two steps deeper. One, pick one decision on your desk this week. Two, write what it means in 10 minutes, 10 months and 10 years. Three, ask who else it affects and how they'll react. Four, decide only after you've gone two steps deep.",
      "Card 6 of 6. Remember: and then what? The one question behind second-order thinking. Which quick win today could become next year's problem? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Most bad decisions are not stupid. They are incomplete." },
      { type: "p", text: "They answer the first question, \"what happens right after I decide?\", and stop there. Second-order thinking asks one more: and then what?" },

      { type: "h2", text: "What is second-order thinking?" },
      { type: "p", text: "First-order thinking looks at the immediate result of a decision. Second-order thinking follows the chain: and then what, and after that? It is a simple habit, but it changes outcomes, because the real cost or the real payoff usually shows up in the second or third consequence, not the first." },
      { type: "p", text: "Cut prices and sales go up this month. That is first order. Customers learn to wait for the next discount, competitors match you, and your margins never recover. That is second and third order." },

      { type: "h2", text: "Where does second-order thinking come from?" },
      { type: "p", text: "The idea is old, but investor Howard Marks made \"second-level thinking\" famous in his 2011 book The Most Important Thing. His point: if you think the same way as everyone else, you will get the same results as everyone else. An edge comes from seeing one step further than the crowd." },
      { type: "p", text: "Ecologist Garrett Hardin put a related idea memorably: you can never do just one thing. In any connected system, and a company is one, every action has side effects." },

      { type: "h2", text: "How does second-order thinking apply in agencies and business?" },
      { type: "p", text: "Agencies are full of quick wins that turn into slow costs. Three I come back to:" },
      { type: "ul", items: [
        "**Cut your fee to win a pitch.** Then what? The client anchors to that price, and every project after it runs on thin margins.",
        "**Say yes to every revision.** Then what? The client learns that scope has no limit, and so does the next one they refer.",
        "**Hire one senior star.** Then what? Does the team grow around them, or does every decision now route through one person?",
      ] },
      { type: "p", text: "None of these are wrong in themselves. They are wrong when nobody asks the second question before saying yes." },

      { type: "h2", text: "How do you practise second-order thinking?" },
      { type: "p", text: "Go two steps deeper on one real decision this week:" },
      { type: "ol", items: [
        "Pick one decision on your desk.",
        "Write down what it means in 10 minutes, 10 months and 10 years.",
        "Ask who else it affects, and how they will react.",
        "Decide only after you have gone two steps deep.",
      ] },
      { type: "p", text: "It pairs well with [inversion](/insights/inversion-mental-model): inversion asks what would guarantee failure; second-order thinking asks what your fix will cause next." },

      { type: "h2", text: "Which quick win today could become next year's problem?" },
      { type: "p", text: "That is the question to take into your next leadership meeting. And then what?" },
    ],
    faq: [
      { q: "What is second-order thinking?", a: "Second-order thinking is considering the consequences of the consequences of a decision, by repeatedly asking \"and then what?\", instead of stopping at the immediate result." },
      { q: "Who came up with second-order thinking?", a: "The idea is old, but investor Howard Marks popularised \"second-level thinking\" in his 2011 book The Most Important Thing." },
      { q: "What is an example of second-order thinking in business?", a: "Cutting a fee to win a pitch wins the client now (first order), but the client then anchors to the low price and every later project runs on thin margins (second order)." },
      { q: "How do you practise second-order thinking?", a: "Take one decision and write down what it means in 10 minutes, 10 months and 10 years, ask who else it affects and how they will react, then decide." },
    ],
    sources: [
      { label: "Howard Marks, The Most Important Thing (2011)" },
      { label: "Garrett Hardin's \"you can never do just one thing\", his first law of ecology" },
    ],
    keywords: ["second-order thinking", "second-level thinking", "mental models", "decision making", "Howard Marks", "and then what"],
  },

  /* ───────────────────────── Parkinson's law ───────────────────────── */
  {
    slug: "parkinsons-law",
    title: "Parkinson's Law: Why Work Takes Exactly as Long as You Let It",
    seoTitle: "Parkinson's Law Explained: Why Work Fills the Time",
    description:
      "Parkinson's law says work expands to fill the time available. What it means, where it comes from, how it shows up in agencies, and how to shrink the container.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-18",
    digestDate: "2026-11-16",
    summary:
      "Parkinson's law is the observation that work expands to fill the time available for its completion. Give a task a week and it takes a week; give it a day and it often gets done in a day. The extra time goes into polish nobody notices, overthinking and starting late. Shorter, deliberate deadlines force decisions about what matters.",
    takeaways: [
      "Same task, different deadline: the work barely changes, the time it takes does.",
      "C. Northcote Parkinson described it in a satirical essay in The Economist in 1955.",
      "Spare time becomes polish nobody notices; far deadlines feel safe, so we start late.",
      "In agencies: two-week pitches finished the night before, hour-long meetings, budgets spent in full.",
      "Shrink the container, but go easy on complex work: cut too deep and you trade speed for mistakes.",
    ],
    carousel: cards("parkinsons-law", [
      "Card 1 of 6. Mental models for leaders: Parkinson's law. Why tasks take exactly as long as you let them.",
      "Card 2 of 6. The idea: same task, different deadline. Given one week, it takes a week. Given one day, it often gets done in a day. The work barely changes. What fills the gap is extra polish, overthinking and putting it off.",
      "Card 3 of 6. Where it comes from: in 1955 C. Northcote Parkinson, a British naval historian, wrote a satirical essay for The Economist. He noticed government departments kept hiring even as their actual workload shrank. People created work for each other to fill the time. Why it happens: spare time becomes polish nobody notices; far deadlines feel safe, so we start late; tight deadlines force us to decide what matters.",
      "Card 4 of 6. In agencies: sound familiar? A two-week pitch is finished the night before. In a one-hour meeting every minute gets used, needed or not. A full budget is spent in full, whatever the scope. Open revisions become rounds that never quite end.",
      "Card 5 of 6. Try it this week: shrink the container. One, pick one task on your list this week. Two, give it half the time you'd normally allow. Three, book meetings for 25 minutes, not an hour. Four, ship version one; refine only if it matters. Go easy on complex work: cut too deep and you trade speed for mistakes.",
      "Card 6 of 6. Remember: Work expands so as to fill the time available for its completion. C. Northcote Parkinson, 1955. What's taking a week in your business that deserves a day? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Same task. Different deadline. Different result." },
      { type: "p", text: "Give a task a week and it takes a week. Give it a day and it often gets done in a day. The work itself barely changes. What fills the gap is extra polish, overthinking and putting it off." },

      { type: "h2", text: "What is Parkinson's law?" },
      { type: "quote", text: "Work expands so as to fill the time available for its completion.", cite: "C. Northcote Parkinson, The Economist, 1955" },
      { type: "p", text: "Parkinson's law is the observation that the time a task takes depends less on the task than on the time you allow for it. Deadlines are not just a measure of the work. They shape it." },

      { type: "h2", text: "Where does Parkinson's law come from?" },
      { type: "p", text: "C. Northcote Parkinson was a British naval historian. In 1955 he wrote a satirical essay for The Economist about government departments that kept hiring even as their actual workload shrank. People created work for each other to fill the time. The joke landed because everyone recognised it." },

      { type: "h2", text: "Why does work expand to fill the time?" },
      { type: "ol", items: [
        "**Spare time becomes polish nobody notices.** The last 20% of effort often changes nothing the client sees.",
        "**Far deadlines feel safe, so we start late.** A deadline two weeks away is not urgent until it is two days away.",
        "**Tight deadlines force decisions.** With less time, you have to decide what matters, and that is usually the useful part.",
      ] },

      { type: "h2", text: "How does Parkinson's law show up in agencies?" },
      { type: "p", text: "If you run or work in an agency, this will sound familiar:" },
      { type: "ul", items: [
        "**A two-week pitch** is finished the night before.",
        "**A one-hour meeting** uses every minute, needed or not.",
        "**A full project budget** is spent in full, whatever the scope.",
        "**Open-ended revisions** become rounds that never quite end.",
      ] },

      { type: "h2", text: "How do you beat Parkinson's law?" },
      { type: "p", text: "Shrink the container. Try it on one task this week:" },
      { type: "ol", items: [
        "Pick one task on your list.",
        "Give it half the time you would normally allow.",
        "Book meetings for 25 minutes, not an hour.",
        "Ship version one, and refine only if it matters.",
      ] },
      { type: "callout", title: "A caveat", text: "Go easy on complex work. Cut too deep and you trade speed for mistakes. The aim is to remove slack, not to rush judgement." },
      { type: "p", text: "One more warning, from [Goodhart's law](/insights/goodharts-law): shorter deadlines only help if you are measuring the right outcome. Faster delivery that creates more revision rounds is not faster." },

      { type: "h2", text: "What is taking a week in your business that deserves a day?" },
      { type: "p", text: "Find one. Halve the time. See what actually changes." },
    ],
    faq: [
      { q: "What is Parkinson's law?", a: "Parkinson's law states that \"work expands so as to fill the time available for its completion\": tasks tend to take as long as the time allowed for them." },
      { q: "Who created Parkinson's law?", a: "C. Northcote Parkinson, a British naval historian, in a satirical essay published in The Economist in 1955." },
      { q: "How do you overcome Parkinson's law?", a: "Set shorter, deliberate deadlines: give a task about half the usual time, book shorter meetings, and ship a first version before refining. Avoid cutting too deep on complex work." },
      { q: "What is an example of Parkinson's law at work?", a: "A pitch given two weeks is finished the night before, and a meeting booked for an hour uses the full hour whether or not it is needed." },
    ],
    sources: [
      { label: "C. Northcote Parkinson, \"Parkinson's Law\", The Economist, 1955" },
    ],
    keywords: ["Parkinson's law", "work expands to fill the time", "productivity", "deadlines", "mental models", "time management for leaders"],
  },

  /* ───────────────────────── Goodhart's law ───────────────────────── */
  {
    slug: "goodharts-law",
    title: "Goodhart's Law: When a Measure Becomes a Target",
    seoTitle: "Goodhart's Law in Marketing: When KPIs Backfire",
    description:
      "Goodhart's law: when a measure becomes a target, it stops being a good measure. Where it comes from, how it breaks marketing KPIs, and how to stress-test yours.",
    topics: ["mental-models", "marketing"],
    published: "2026-11-18",
    digestDate: "2026-11-16",
    summary:
      "Goodhart's law says that when a measure becomes a target, it ceases to be a good measure. A number tells you how things are going; once people are rewarded for moving it, they find the cheapest way to move it, not the best way. The number goes up. Reality does not. The fix is to pair every KPI with a counter-metric and review them together.",
    takeaways: [
      "Step 1: a measure tells you how things are going. Step 2: make it a target. Step 3: people optimise the number itself.",
      "Named after economist Charles Goodhart (1975); the popular phrasing is Marilyn Strathern's.",
      "The cobra story is often told as history; better read as a parable.",
      "In marketing: reach becomes cheap impressions, engagement becomes bait posts, billable hours reward slow work.",
      "Pair every KPI with a counter-metric, such as reach with conversions, and never review one alone.",
    ],
    carousel: cards("goodharts-law", [
      "Card 1 of 6. Mental models for leaders: Goodhart's law. Why chasing a number can quietly ruin the thing it measures.",
      "Card 2 of 6. The idea: the number goes up, reality doesn't. Step 1, a measure: a number that tells you how things are going. Step 2, make it a target: people start optimising the number itself. Step 3, the result: they find the cheapest way to move it, not the best way.",
      "Card 3 of 6. Where it comes from: in 1975 Charles Goodhart, an economist advising the Bank of England, saw indicators stop working once policy started targeting them. The cobra parable: a city pays a bounty for every dead cobra; people start breeding cobras to cash in; the bounty ends and the snakes get released. The target was hit. The goal got worse. Often told as history, better read as a parable.",
      "Card 4 of 6. In marketing: I see it every week. Target reach, and it quietly becomes cheap impressions nobody remembers. Target engagement: bait posts that don't sell. Target billable hours: slow work rewarded over smart work. Target speed: more revision rounds later.",
      "Card 5 of 6. Try it this week: stress-test one KPI. One, pick one number your team reports every week. Two, ask how someone could hit this while making things worse. Three, pair it with a counter-metric, like reach with conversions. Four, review them together, never one alone.",
      "Card 6 of 6. Remember: When a measure becomes a target, it ceases to be a good measure. Marilyn Strathern, summarising Goodhart. Which number in your business is being quietly gamed right now? Teng Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "The number goes up. Reality does not." },
      { type: "p", text: "Every leader has seen it: a dashboard full of green, and a business that does not feel any better. Goodhart's law explains why." },

      { type: "h2", text: "What is Goodhart's law?" },
      { type: "quote", text: "When a measure becomes a target, it ceases to be a good measure.", cite: "Marilyn Strathern, summarising Goodhart" },
      { type: "p", text: "It happens in three steps:" },
      { type: "ol", items: [
        "**A measure.** A number tells you how things are going.",
        "**Make it a target.** People are rewarded for the number, so they start optimising the number itself.",
        "**The result.** They find the cheapest way to move it, not the best way.",
      ] },

      { type: "h2", text: "Where does Goodhart's law come from?" },
      { type: "p", text: "In 1975 Charles Goodhart, a British economist advising the Bank of England, observed that monetary indicators stopped behaving reliably once policy started targeting them. Anthropologist Marilyn Strathern later gave the idea its popular phrasing, quoted above." },
      { type: "h3", text: "The cobra parable" },
      { type: "p", text: "A city pays a bounty for every dead cobra. People start breeding cobras to cash in. The bounty ends, and the snakes get released. The target was hit. The goal got worse." },
      { type: "p", text: "This \"cobra effect\" is often told as colonial history in Delhi, but it is not historically confirmed. Read it as a parable. It is still a useful one." },

      { type: "h2", text: "How does Goodhart's law show up in marketing?" },
      { type: "p", text: "Marketing runs on numbers, which makes it especially exposed:" },
      { type: "ul", items: [
        "**Reach targets** quietly become cheap impressions nobody remembers.",
        "**Engagement targets** become bait posts that do not sell.",
        "**Billable-hour targets** reward slow work over smart work.",
        "**Speed targets** create more revision rounds later.",
      ] },
      { type: "p", text: "None of these metrics is bad. Each becomes bad when it is the only thing anyone is paid or praised for." },

      { type: "h2", text: "How do you protect your KPIs from Goodhart's law?" },
      { type: "p", text: "Stress-test one KPI this week:" },
      { type: "ol", items: [
        "Pick one number your team reports every week.",
        "Ask: how could someone hit this while making things worse?",
        "Pair it with a counter-metric, such as reach with conversions, or speed with revision rounds.",
        "Review them together. Never one alone.",
      ] },
      { type: "p", text: "It is the same discipline I argued for in [retail media](/insights/retail-media-malaysia-brand-building-at-point-of-purchase): do not take credit for sales you would have had anyway. Measure what really changed." },

      { type: "h2", text: "Which number in your business is being quietly gamed right now?" },
      { type: "p", text: "If you cannot think of one, look harder. Then pair it." },
    ],
    faq: [
      { q: "What is Goodhart's law?", a: "Goodhart's law is the principle that when a measure becomes a target, it ceases to be a good measure, because people start optimising the number rather than the outcome it was meant to track." },
      { q: "Who came up with Goodhart's law?", a: "Economist Charles Goodhart described it in 1975 while advising the Bank of England. Anthropologist Marilyn Strathern gave it the popular phrasing." },
      { q: "What is the cobra effect?", a: "The cobra effect is a parable in which a bounty on dead cobras led people to breed cobras, and ending the bounty led to the snakes being released. It is widely told but not historically confirmed." },
      { q: "How do you avoid Goodhart's law with KPIs?", a: "Pair each KPI with a counter-metric that would expose gaming, such as reach with conversions, and always review the two together." },
    ],
    sources: [
      { label: "Charles Goodhart, papers on monetary policy for the Bank of England (1975)" },
      { label: "Marilyn Strathern, \"Improving ratings: audit in the British University system\" (1997), source of the popular phrasing" },
    ],
    keywords: ["Goodhart's law", "when a measure becomes a target", "KPI", "marketing metrics", "cobra effect", "mental models"],
  },

  /* ───────────────────────── Inversion ───────────────────────── */
  {
    slug: "inversion-mental-model",
    title: "Inversion: Ask What Would Guarantee Failure, Then Avoid It",
    seoTitle: "Inversion Mental Model: Charlie Munger's Thinking Tool",
    description:
      "Inversion, Charlie Munger's favourite thinking tool: instead of asking how to succeed, ask what would guarantee failure, then avoid those things first.",
    topics: ["mental-models", "leadership"],
    published: "2026-11-18",
    digestDate: "2026-11-07",
    summary:
      "Inversion means flipping a problem around. Instead of asking \"how do I succeed?\", ask \"what would guarantee failure?\", then avoid those things first. It works because failure is easier to picture than success, and avoiding big mistakes compounds. Success often comes less from brilliant moves than from not making obvious errors.",
    takeaways: [
      "Flip the question: what would guarantee failure? Then avoid those things first.",
      "\"Invert, always invert\" is credited to mathematician Carl Jacobi; Charlie Munger made it a business tool.",
      "Failure lists are easier and more concrete to write than success plans.",
      "Avoiding big mistakes compounds over time.",
      "Try it on one client: what would make them leave in six months?",
    ],
    carousel: cards("inversion-mental-model", [
      "Card 1 of 6. Mental models for leaders: Inversion. Charlie Munger's favourite thinking tool: solve the problem backwards.",
      "Card 2 of 6. The idea: flip the question. The usual question: how do I succeed? Flip it: what would guarantee failure? Then avoid those things first.",
      "Card 3 of 6. Where it comes from: in the 1800s, mathematician Carl Jacobi solved hard problems by working them backwards. Charlie Munger made invert, always invert a tool for business and life. 1986, the misery speech: asked to tell graduates how to be happy, Munger listed the surest ways to be miserable instead, like envy, resentment and unreliability.",
      "Card 4 of 6. Why it works: avoiding beats chasing. Failure is concrete: a list of ways to fail is easier to write than a plan to win. Mistakes compound: skipping one big error is worth more than one clever move. Blind spots surface: optimistic plans hide risks, and inversion drags them out.",
      "Card 5 of 6. Try it this week: keep your best client. One, ask what would make them leave in six months. Two, list the top three answers, and be honest. Three, find the one you're closest to doing already. Four, fix that one this week.",
      "Card 6 of 6. Remember: invert, always invert. Carl Jacobi, as quoted by Charlie Munger. What would guarantee failure for your biggest goal this year? Chan Leong, CEO, Speaker, Builder.",
    ]),
    body: [
      { type: "p", text: "Most planning asks one question: how do we succeed?" },
      { type: "p", text: "Inversion asks the opposite: what would guarantee that we fail? Then it tells you to avoid those things first." },

      { type: "h2", text: "What is the inversion mental model?" },
      { type: "p", text: "Inversion is solving a problem backwards. Instead of designing the path to a goal, you list the surest ways to miss it, and remove them. Success often comes less from brilliant moves and more from avoiding obvious mistakes." },

      { type: "h2", text: "Where does inversion come from?" },
      { type: "p", text: "The phrase \"invert, always invert\" is credited to Carl Jacobi, a 19th-century German mathematician who solved hard problems by working backwards." },
      { type: "p", text: "Charlie Munger, Warren Buffett's long-time partner at Berkshire Hathaway, made it his favourite thinking tool for business and life. In a 1986 commencement speech he famously gave the graduates not advice on how to be happy, but a list of the surest ways to be miserable: envy, resentment and unreliability among them. He also liked the old line about wanting to know where he would die, so he would never go there." },

      { type: "h2", text: "Why does inversion work?" },
      { type: "ul", items: [
        "**Our brains spot threats faster than they imagine success.** A failure list is easier, and more concrete, to write than a success plan.",
        "**Avoiding big mistakes compounds.** Buffett has said that he and Munger learned to avoid hard business problems rather than to solve them.",
        "**It exposes blind spots.** Optimistic plans hide the risks that inversion drags into the open.",
      ] },

      { type: "h2", text: "How do you use inversion in a business?" },
      { type: "p", text: "Pick one goal. For an agency, a good one is keeping a key client. Then:" },
      { type: "ol", items: [
        "Ask: what would make this client leave in six months?",
        "List the top three answers. Be honest: slow replies, a junior team on their account, surprise invoices, work that stopped improving.",
        "Find the one you are closest to doing already.",
        "Fix that one this week.",
      ] },
      { type: "h2", text: "What does inversion look like in marketing and agency work?" },
      { type: "p", text: "The same flip works on almost any goal a marketing team or agency sets:" },
      { type: "ul", items: [
        "**Launching a campaign.** Instead of \"how do we make this go viral?\", ask \"what would make this campaign flop?\" Unclear message, wrong audience, no budget left for the second week. Fix those before polishing the idea.",
        "**Winning a pitch.** Ask \"what would make the client pick someone else?\" A deck about us instead of them, no clear answer on cost, nobody senior in the room. Each answer is a to-do.",
        "**Hiring.** Ask \"what would make a great hire quit in their first 90 days?\" A messy onboarding, a role that changes every week, nobody checking in. Most of these are cheap to prevent.",
      ] },
      { type: "p", text: "Inversion pairs naturally with [second-order thinking](/insights/second-order-thinking): inversion finds the mistakes to avoid; second-order thinking checks what your fix will cause next. It is also the spirit of the scenario stress tests in [strategy is not planning](/insights/strategy-vs-planning-building-a-resilient-business)." },

      { type: "h2", text: "How is inversion different from a pre-mortem?" },
      { type: "p", text: "They are close cousins. A pre-mortem, a technique described by psychologist Gary Klein, asks a team to imagine that a project has already failed and to write down why. Inversion is the broader habit behind it: you can apply it to a single decision, a career or a whole business, not only to a project that is about to start." },
      { type: "p", text: "Both work for the same reason. Imagining a failure that has already happened gives people permission to say the uncomfortable things they would otherwise keep quiet in a planning meeting." },

      { type: "h2", text: "What are the common mistakes when using inversion?" },
      { type: "ul", items: [
        "**Stopping at the list.** Writing the ways you could fail feels productive. The value only comes when you change one of them this week.",
        "**Listing other people's failures.** \"The client will be difficult\" is not useful. \"We reply to the client slowly\" is something you can fix.",
        "**Confusing it with pessimism.** Inversion is not about expecting to fail. It is about clearing the obvious traps so your good ideas get a fair chance.",
      ] },

      { type: "h2", text: "What would guarantee failure for your biggest goal this year?" },
      { type: "p", text: "Write the list. Then make sure you are not already doing the first thing on it." },
    ],
    faq: [
      { q: "What is the inversion mental model?", a: "Inversion is approaching a problem backwards: instead of asking how to succeed, you ask what would guarantee failure and then avoid those things." },
      { q: "Who said \"invert, always invert\"?", a: "The phrase is credited to the 19th-century German mathematician Carl Jacobi. Charlie Munger popularised it as a thinking tool for business and life." },
      { q: "How do you apply inversion in business?", a: "Choose a goal, list what would make it fail (for example, what would make a key client leave in six months), then fix the failure cause you are closest to already." },
      { q: "Is inversion the same as a pre-mortem?", a: "They are related. A pre-mortem, described by psychologist Gary Klein, imagines a project has already failed and asks why. Inversion is the broader habit of asking what would cause failure, for any decision or goal." },
    ],
    sources: [
      { label: "Charlie Munger, commencement speech at the Harvard School, Los Angeles, 1986" },
      { label: "Berkshire Hathaway 1989 shareholder letter, on avoiding rather than solving hard problems" },
      { label: "Gary Klein, \"Performing a Project Premortem\", Harvard Business Review, September 2007" },
    ],
    keywords: ["inversion mental model", "Charlie Munger inversion", "invert always invert", "mental models", "decision making", "pre-mortem"],
  },
];
