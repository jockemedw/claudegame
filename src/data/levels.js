const L = (en, sv) => ({ en, sv });

export const LEVELS = [
  {
    id: 1,
    roman: '1',
    color: 'var(--l1)',
    colorSoft: 'var(--l1-soft)',
    colorDeep: '#4D7A55',
    title: L('Ask', 'Frågar'),
    model: L('AI = an advanced search engine', 'AI = en avancerad sökmotor'),
    tagline: L(
      'You can ask AI things, but you treat it like Google.',
      'Du frågar AI saker, men behandlar det som Google.'
    ),
    description: L(
      "Build the foundation. Learn what AI is — and isn't — by asking real questions and noticing where it falters.",
      "Bygg grunden. Lär dig vad AI är — och inte är — genom att ställa riktiga frågor och se var den brister."
    ),
    transition: L(
      'You realize the answer would be better if you had said more.',
      'Du inser att svaret hade blivit bättre om du sagt mer.'
    ),
    tips: [
      {
        id: 'l1-t1', type: 'must_know',
        title: L('Ask in plain language', 'Fråga på vanligt språk'),
        summary: L(
          "Write to AI the way you'd ask a knowledgeable colleague — in full sentences, not search keywords. It responds to meaning, so the more naturally you phrase things, the more it has to work with.",
          'Skriv till AI som du frågar en kunnig kollega — i hela meningar, inte sökord. Den svarar på betydelse, så ju mer naturligt du formulerar dig, desto mer har den att arbeta med.'
        ),
        steps: [
          L('Swap your keywords for one full question', 'Byt dina sökord mot en hel fråga'),
          L('Compare the answer to what a search box would give', 'Jämför svaret med vad en sökruta hade gett')
        ],
        demo: {
          kind: 'before_after',
          before: L('stockholm weather may', 'stockholm väder maj'),
          after: L('What is the weather typically like in Stockholm during May?', 'Hur är vädret vanligtvis i Stockholm under maj?'),
          responseBefore: L(
            "I'll do my best with that — Stockholm in May is fairly mild, maybe 10–18°C? (I'm guessing what you actually want to know.)",
            'Jag gör mitt bästa — Stockholm i maj är ganska milt, kanske 10–18°C? (Jag gissar vad du egentligen vill veta.)'
          ),
          responseAfter: L(
            'In May, Stockholm is mild and bright: daytime highs around 12–18°C, cool nights near 5°C, and long daylight. Pack layers and a light rain jacket — occasional showers are common.',
            'I maj är Stockholm milt och ljust: dagstemperaturer runt 12–18°C, svala nätter kring 5°C och långa dagar. Ta med lager och en tunn regnjacka — enstaka skurar är vanliga.'
          )
        }
      },
      {
        id: 'l1-t2', type: 'must_know',
        title: L('AI can be confidently wrong', 'AI kan ha fel — med självförtroende'),
        summary: L(
          "AI generates plausible-sounding text, not verified truth. It can deliver wrong facts, invented quotes and fake sources in the same confident voice it uses when it's right — so treat it as a sharp but fallible colleague and check anything that matters.",
          'AI genererar trovärdig text, inte verifierad sanning. Den kan leverera fel fakta, påhittade citat och falska källor med samma självsäkra röst som när den har rätt — så behandla den som en vass men felbar kollega och kontrollera allt som betyder något.'
        ),
        steps: [
          L('Ask it to explain its reasoning or cite a source', 'Be den förklara sitt resonemang eller ange en källa'),
          L('Cross-check anything high-stakes against a trusted source', 'Dubbelkolla allt viktigt mot en pålitlig källa')
        ],
        demo: {
          kind: 'choice',
          q: L('You need a statistic for a report and AI gives you one. What should you do?', 'Du behöver en siffra till en rapport och AI ger dig en. Vad bör du göra?'),
          options: [
            { text: L('Use it — AI is trained on huge amounts of data', 'Använd den — AI är tränad på enorma mängder data'), correct: false },
            { text: L('Verify it against a primary source before using it', 'Verifiera den mot en primärkälla innan du använder den'), correct: true },
            { text: L("Use it — AI doesn't invent numbers", 'Använd den — AI hittar inte på siffror'), correct: false }
          ],
          explanation: L(
            'AI can produce convincing but wrong figures and citations. For anything you will rely on or share, confirm it against a trustworthy source first.',
            'AI kan producera övertygande men felaktiga siffror och källor. För allt du ska förlita dig på eller dela — bekräfta det mot en pålitlig källa först.'
          )
        }
      },
      {
        id: 'l1-t3', type: 'must_know',
        title: L('AI has a knowledge cutoff', 'AI har ett kunskapsstopp'),
        summary: L(
          'A model is trained on data up to a certain date and has no built-in knowledge of what happened after it. Recent events are a blind spot — unless the tool can search the web in real time.',
          'En modell tränas på data fram till ett visst datum och har ingen inbyggd kunskap om vad som hänt därefter. Senaste händelser är en blind fläck — om inte verktyget kan söka på webben i realtid.'
        ),
        steps: [
          L('Ask the model when its knowledge ends', 'Fråga modellen när dess kunskap tar slut'),
          L('For anything recent, use a tool with web search', 'För något aktuellt, använd ett verktyg med webbsökning')
        ],
        demo: {
          kind: 'reveal',
          q: L("What happens if you ask about last week's news?", 'Vad händer om du frågar om förra veckans nyheter?'),
          a: L(
            "It will either tell you it doesn't know, make an educated guess that may be wrong, or — if it has web search — look it up. Always check the date on anything time-sensitive it gives you.",
            'Den säger antingen att den inte vet, gör en kvalificerad gissning som kan vara fel, eller — om den har webbsökning — slår upp det. Kontrollera alltid datumet på allt tidskänsligt den ger dig.'
          )
        }
      },
      {
        id: 'l1-t4', type: 'must_know',
        title: L('One question at a time', 'En fråga åt gången'),
        summary: L(
          'Stacking several questions into one message tends to spread the answer thin — the AI tries to cover everything and rushes each part. Lead with the one that matters most and follow up from there.',
          'Att stapla flera frågor i ett meddelande gör ofta svaret tunt — AI:n försöker täcka allt och stressar igenom varje del. Led med den som betyder mest och följ upp därifrån.'
        ),
        steps: [
          L('Lead with your single most important question', 'Led med din enskilt viktigaste fråga'),
          L('Save the rest for follow-ups', 'Spara resten till följdfrågor')
        ],
        demo: {
          kind: 'before_after',
          before: L('What is machine learning, how does it work, what are the types, and where is it used?', 'Vad är maskininlärning, hur fungerar det, vilka typer finns, och var används det?'),
          after: L('What is machine learning, explained simply?', 'Vad är maskininlärning, enkelt förklarat?'),
          responseBefore: L(
            'Here is a little on each: what it is… how it works… the types… where it is used… — four shallow paragraphs that never go deep on the part you cared about.',
            'Här är lite om varje: vad det är… hur det fungerar… typerna… var det används… — fyra ytliga stycken som aldrig går på djupet med det du faktiskt undrade.'
          ),
          responseAfter: L(
            'Machine learning is teaching a computer by example instead of by rules: you show it lots of data, it finds patterns, and it uses them to make predictions — like learning to spot spam from thousands of sample emails.',
            'Maskininlärning är att lära en dator genom exempel istället för regler: du visar mängder av data, den hittar mönster och använder dem för att förutsäga nya fall — som att lära sig känna igen skräppost från tusentals exempelmejl.'
          )
        }
      },
      {
        id: 'l1-t5', type: 'must_know',
        title: L('AI only knows what you tell it', 'AI vet bara det du berättar'),
        summary: L(
          "Every chat starts cold: the AI has no idea who you are, what you're working on, or what you've already tried. A sentence or two of relevant context is often the difference between a generic answer and a genuinely useful one.",
          'Varje samtal börjar kallt: AI:n vet inte vem du är, vad du jobbar med eller vad du redan provat. En mening eller två med relevant kontext är ofta skillnaden mellan ett generiskt svar och ett verkligt användbart.'
        ),
        steps: [
          L('Add a sentence on your situation before you ask', 'Lägg till en mening om din situation innan du frågar'),
          L('Watch the answer get specific to you', 'Se svaret bli specifikt för dig')
        ],
        demo: {
          kind: 'choice',
          q: L('You ask "Is 45,000 a good salary?" and get a vague answer. Why?', 'Du frågar "Är 45 000 en bra lön?" och får ett vagt svar. Varför?'),
          options: [
            { text: L("It doesn't know your country, role or experience", 'Den vet inte ditt land, din roll eller din erfarenhet'), correct: true },
            { text: L("It isn't allowed to talk about money", 'Den får inte prata om pengar'), correct: false },
            { text: L('Salaries are impossible to estimate', 'Löner är omöjliga att uppskatta'), correct: false }
          ],
          explanation: L(
            'Without your location, industry and seniority, "good" has nothing to anchor to. Add that context and the answer sharpens immediately.',
            'Utan ort, bransch och senioritet har "bra" inget att förankras i. Lägg till den kontexten så skärps svaret direkt.'
          )
        }
      },
      {
        id: 'l1-t6', type: 'nice_to_have',
        title: L('Ask for it simpler', 'Be om det enklare'),
        summary: L(
          'Adding "explain simply" or "like I\'m 12" changes the vocabulary, depth and analogies the AI reaches for. Same question, a completely different — and often clearer — answer.',
          'Tillägget "förklara enkelt" eller "som jag är 12" ändrar ordval, djup och liknelser som AI:n tar till. Samma fråga, ett helt annat — och ofta tydligare — svar.'
        ),
        demo: {
          kind: 'before_after',
          before: L('Explain blockchain', 'Förklara blockchain'),
          after: L("Explain blockchain like I'm 12 years old", 'Förklara blockchain som jag är 12 år gammal'),
          responseBefore: L(
            'A blockchain is a distributed, immutable ledger secured by cryptographic hashing across a decentralized peer-to-peer network of nodes reaching consensus… (technically correct, but dense).',
            'En blockchain är en distribuerad, oföränderlig liggare som säkras med kryptografisk hashning över ett decentraliserat peer-to-peer-nätverk av noder som når konsensus… (tekniskt korrekt, men tungt).'
          ),
          responseAfter: L(
            'Imagine a notebook the whole class shares. Whenever someone adds a line, everyone copies it down — so nobody can secretly erase or change it later. That shared, tamper-proof notebook is a blockchain.',
            'Tänk dig en anteckningsbok som hela klassen delar. När någon skriver en rad skriver alla av den — så ingen kan smygradera eller ändra den i efterhand. Den delade, manipuleringssäkra boken är en blockchain.'
          )
        }
      },
      {
        id: 'l1-t7', type: 'must_know',
        title: L('Continue with follow-ups', 'Fortsätt med följdfrågor'),
        summary: L(
          "You don't need a fresh chat for every question. Within one conversation the AI still remembers what was said, so you can refine, expand or change direction without re-explaining from scratch.",
          'Du behöver inte ett nytt samtal för varje fråga. Inom ett samtal minns AI:n vad som sagts, så du kan förfina, utöka eller byta riktning utan att förklara om från början.'
        ),
        steps: [
          L('Get an answer, then ask a follow-up in the same chat', 'Få ett svar, ställ sedan en följdfråga i samma samtal'),
          L('Refer back: "expand on point 2" or "now give an example"', 'Hänvisa bakåt: "utveckla punkt 2" eller "ge ett exempel nu"')
        ],
        demo: {
          kind: 'reveal',
          q: L('Why ask a follow-up instead of starting a new chat?', 'Varför ställa en följdfråga istället för att börja ett nytt samtal?'),
          a: L(
            'Within one conversation the AI still has everything said so far, so you can say "shorter", "give an example" or "now in Swedish" without re-explaining. Start a new chat and all of that context is gone.',
            'Inom ett samtal har AI:n kvar allt som sagts, så du kan säga "kortare", "ge ett exempel" eller "nu på svenska" utan att förklara om. Börjar du ett nytt samtal är all den kontexten borta.'
          )
        }
      },
      {
        id: 'l1-t8', type: 'nice_to_have',
        title: L('Summarize long texts', 'Sammanfatta långa texter'),
        summary: L(
          'Paste an article, thread or document and ask for the gist. Be specific about the shape you want — "three bullets", "one paragraph", "just the decisions" — and a wall of text becomes something you can scan in seconds.',
          'Klistra in en artikel, tråd eller dokument och be om kärnan. Var specifik med formen du vill ha — "tre punkter", "ett stycke", "bara besluten" — så blir en textvägg något du skannar på sekunder.'
        ),
        demo: {
          kind: 'before_after',
          before: L('[pastes a long article] thoughts?', '[klistrar in en lång artikel] vad tänker du?'),
          after: L('Summarize this in 3 bullet points, then one sentence on why it matters.', 'Sammanfatta detta i 3 punkter, sedan en mening om varför det spelar roll.'),
          responseBefore: L(
            'A long, meandering reply that retells the whole article — almost as much to read as the original.',
            'Ett långt, svävande svar som återberättar hela artikeln — nästan lika mycket att läsa som originalet.'
          ),
          responseAfter: L(
            "• The main claim, in one line\n• The key evidence behind it\n• What's still contested\nWhy it matters: it changes how you'd decide on X.",
            '• Huvudpåståendet, på en rad\n• De viktigaste beläggen bakom\n• Vad som fortfarande är omtvistat\nVarför det spelar roll: det ändrar hur du skulle besluta om X.'
          )
        }
      },
      {
        id: 'l1-t9', type: 'must_know',
        title: L('Try different phrasings', 'Prova olika formuleringar'),
        summary: L(
          "If the first answer misses, that's information: it usually means the question was vague, not that the AI can't help. Rephrasing — adding a detail, changing the angle — often turns a generic reply into exactly what you needed.",
          'Om första svaret missar är det information: det betyder oftast att frågan var vag, inte att AI:n inte kan hjälpa. Att formulera om — lägga till en detalj, byta vinkel — gör ofta ett generiskt svar till precis det du behövde.'
        ),
        steps: [
          L('Ask your question once', 'Ställ din fråga en gång'),
          L('Rephrase it — add a detail, change the angle — and compare', 'Formulera om den — lägg till en detalj, byt vinkel — och jämför')
        ],
        demo: {
          kind: 'before_after',
          before: L('How do I get better at my job?', 'Hur blir jag bättre på mitt jobb?'),
          after: L("I'm a junior UX designer, six months in. Which two habits would improve my work most this quarter?", 'Jag är junior UX-designer sedan sex månader. Vilka två vanor skulle förbättra mitt arbete mest detta kvartal?'),
          responseBefore: L(
            'Generic advice: communicate well, keep learning, ask for feedback. True for anyone, useful to no one in particular.',
            'Generiska råd: kommunicera väl, fortsätt lära, be om feedback. Sant för vem som helst, användbart för ingen särskild.'
          ),
          responseAfter: L(
            'Two concrete habits for a junior UX designer: 1) run a short design critique with a senior each week; 2) keep a decision log of why you chose each layout. Specific, because the question was.',
            'Två konkreta vanor för en junior UX-designer: 1) kör en kort designkritik med en senior varje vecka; 2) för en beslutslogg över varför du valt varje layout. Specifikt, eftersom frågan var det.'
          )
        }
      },
      {
        id: 'l1-t10', type: 'nice_to_have',
        title: L('Polish your writing', 'Putsa din text'),
        summary: L(
          'Paste an email, message or paragraph and ask AI to improve clarity, fix the tone, or tighten it. Tell it the goal — "make this polite but firm", "cut it in half" — instead of just asking "is this okay?".',
          'Klistra in ett mejl, meddelande eller stycke och be AI förbättra tydlighet, justera tonen eller strama åt. Berätta målet — "gör detta artigt men bestämt", "halvera det" — istället för att bara fråga "är det här okej?".'
        ),
        demo: {
          kind: 'before_after',
          before: L('Is this email ok? "hey i need the report asap thx"', 'Är det här mejlet ok? "hej jag behöver rapporten asap tack"'),
          after: L('Rewrite this to be polite and professional, keep it short: "hey i need the report asap thx"', 'Skriv om detta artigt och professionellt, håll det kort: "hej jag behöver rapporten asap tack"'),
          responseBefore: L(
            '"Yes, it\'s fine." — technically an answer, but it hasn\'t improved anything.',
            '"Ja, det är okej." — tekniskt ett svar, men det har inte förbättrat något.'
          ),
          responseAfter: L(
            "Hi [Name], could you send the report by end of day? Happy to help if anything's blocking it. Thanks!",
            'Hej [Namn], kan du skicka rapporten innan dagens slut? Säg till om något står i vägen. Tack!'
          )
        }
      },
      {
        id: 'l1-t11', type: 'nice_to_have',
        title: L('Use AI as a translator', 'Använd AI som översättare'),
        summary: L(
          'AI translates between most language pairs and can do far more than swap words — matching tone, adapting idioms and explaining nuance. Accuracy is strongest for major languages and weaker for rarer ones, so verify anything important.',
          'AI översätter mellan de flesta språkpar och kan långt mer än att byta ord — matcha ton, anpassa idiom och förklara nyanser. Träffsäkerheten är bäst för stora språk och svagare för ovanligare, så verifiera allt viktigt.'
        ),
        demo: {
          kind: 'reveal',
          q: L('What can AI translation do beyond swapping words?', 'Vad kan AI-översättning göra utöver att byta ord?'),
          a: L(
            'It can match tone and formality, adapt idioms instead of translating them literally, and explain cultural nuance — for example, "make this formal for a Japanese client". Quality is strongest for widely spoken languages.',
            'Den kan matcha ton och formalitet, anpassa idiom istället för att översätta dem ordagrant, och förklara kulturella nyanser — till exempel "gör detta formellt för en japansk kund". Kvaliteten är bäst för stora språk.'
          )
        }
      },
      {
        id: 'l1-t12', type: 'must_know',
        title: L('AI forgets between chats', 'AI glömmer mellan samtal'),
        summary: L(
          'Each new chat starts from zero — it has no memory of earlier conversations. Re-share the background it needs every time, unless the tool offers a Projects or memory feature that carries context for you.',
          'Varje nytt samtal börjar från noll — det minns inga tidigare samtal. Dela bakgrunden det behöver varje gång, om inte verktyget har en Projects- eller minnesfunktion som bär kontexten åt dig.'
        ),
        steps: [
          L("Open a brand-new chat and notice it doesn't recall the last one", 'Öppna ett helt nytt samtal och märk att det inte minns det förra'),
          L('Paste back the background it needs — or use a Project to keep it', 'Klistra in bakgrunden det behöver — eller använd en Project för att spara den')
        ],
        demo: {
          kind: 'choice',
          q: L('You had a great chat yesterday. Today you open a new chat and ask a follow-up. What happens?', 'Du hade ett bra samtal igår. Idag öppnar du ett nytt samtal och ställer en följdfråga. Vad händer?'),
          options: [
            { text: L('It picks up right where you left off', 'Den fortsätter precis där ni slutade'), correct: false },
            { text: L('It has no memory of yesterday — you need to re-share the context', 'Den minns inget av igår — du måste dela kontexten på nytt'), correct: true },
            { text: L('It remembers only the last message', 'Den minns bara det sista meddelandet'), correct: false }
          ],
          explanation: L(
            "Each chat is separate. Unless the tool has a memory or Projects feature, yesterday's conversation is gone — paste back whatever it needs to help.",
            'Varje samtal är separat. Om inte verktyget har en minnes- eller Projects-funktion är gårdagens samtal borta — klistra in det den behöver för att hjälpa.'
          )
        }
      },
      {
        id: 'l1-t13', type: 'nice_to_have',
        title: L('Ask yes/no when you need a verdict', 'Fråga ja/nej när du vill ha ett besked'),
        summary: L(
          'Open-ended prompts invite essays. When you just want a decision, ask for a yes or no plus one reason — it forces a crisp, scannable answer instead of a hedge.',
          'Öppna frågor bjuder in till uppsatser. När du bara vill ha ett besked, be om ett ja eller nej plus ett skäl — det tvingar fram ett skarpt, skannbart svar istället för en gardering.'
        ),
        demo: {
          kind: 'choice',
          q: L('You want a quick, definite answer. Which prompt gets it?', 'Du vill ha ett snabbt, tydligt svar. Vilken prompt ger det?'),
          options: [
            { text: L('"Tell me about remote work"', '"Berätta om distansarbete"'), correct: false },
            { text: L('"Is remote work more productive? Yes or no, then one reason."', '"Är distansarbete mer produktivt? Ja eller nej, sedan ett skäl."'), correct: true },
            { text: L('"What are all the pros and cons of remote work?"', '"Vilka är alla för- och nackdelar med distansarbete?"'), correct: false }
          ],
          explanation: L(
            'Open-ended prompts invite long essays. Asking for a yes/no plus one reason forces a crisp answer when a verdict is what you actually need.',
            'Öppna frågor bjuder in till långa uppsatser. Att be om ja/nej plus ett skäl tvingar fram ett skarpt svar när det är ett besked du faktiskt vill ha.'
          )
        }
      }
    ]
  },

  {
    id: 2,
    roman: '2',
    color: 'var(--l2)',
    colorSoft: 'var(--l2-soft)',
    colorDeep: '#8E6B1F',
    title: L('Communicate', 'Kommunicerar'),
    model: L('AI = a conversation partner I can influence', 'AI = en samtalspartner jag kan påverka'),
    tagline: L("You've moved past search. Now you shape responses.", 'Du har lämnat sökmotorn. Nu formar du svaren.'),
    description: L(
      "Context, format, length, tone — these are the controls you learn to use. The answer is no longer something you get; it's something you shape.",
      'Kontext, format, längd, ton — det är ratten du lär dig vrida. Svaret är inte längre något du får; det är något du formar.'
    ),
    transition: L("You realize you can design the situation before the answer comes.", 'Du inser att du kan designa situationen innan svaret kommer.'),
    tips: [
      {
        id: 'l2-t1', type: 'must_know',
        title: L('Give context before your question', 'Ge kontext före din fråga'),
        summary: L('Background information dramatically improves answer quality.', 'Bakgrundsinformation förbättrar svarskvaliteten dramatiskt.'),
        steps: [
          L('State who you are or your situation', 'Berätta vem du är eller din situation'),
          L('Then ask your question', 'Ställ sedan din fråga')
        ],
        demo: {
          kind: 'before_after',
          before: L('How do I write a good introduction?', 'Hur skriver jag en bra inledning?'),
          after: L("I'm writing a research paper on climate change for a university course. How do I write a compelling introduction?", 'Jag skriver en uppsats om klimatförändringar för en universitetskurs. Hur skriver jag en gripande inledning?'),
          responseBefore: L(
            'Start with a hook, give some background, and end with your main point. (Generic advice — it has no idea what you are actually writing.)',
            'Börja med en krok, ge lite bakgrund och avsluta med din huvudpoäng. (Generella råd — den vet inte vad du faktiskt skriver.)'
          ),
          responseAfter: L(
            'For a climate-change paper, open with a striking, recent figure to set the stakes, narrow quickly to your specific research question, and close the intro with a clear thesis the rest of the paper will defend. Keep it to one tight paragraph.',
            'För en klimatuppsats: öppna med en slående, färsk siffra som sätter insatsen, smalna snabbt av till din specifika forskningsfråga och avsluta inledningen med en tydlig tes som resten av uppsatsen försvarar. Håll det till ett stramt stycke.'
          )
        }
      },
      {
        id: 'l2-t2', type: 'must_know',
        title: L('Specify the desired format', 'Specificera önskat format'),
        summary: L('Tell AI whether you want a list, table, paragraph, or numbered steps.', 'Säg till AI om du vill ha en lista, tabell, prosa eller numrerade steg.'),
        steps: [
          L('State the format explicitly', 'Ange formatet explicit'),
          L('Examples: "as a bullet list", "in a table"', 'Exempel: "som punktlista", "i en tabell"')
        ],
        demo: {
          kind: 'reveal',
          q: L('What formats can you request?', 'Vilka format kan du be om?'),
          a: L('Bullet list, numbered list, table, paragraph, markdown, JSON, code block, step-by-step instructions, Q&A format, pros and cons list — and many more. Just name it.', 'Punktlista, numrerad lista, tabell, prosa, markdown, JSON, kodblock, stegvisa instruktioner, Q&A-format, för- och nackdelar — och mycket mer. Bara namnge det.')
        }
      },
      {
        id: 'l2-t3', type: 'must_know',
        title: L('Ask for shorter or longer responses', 'Be om kortare eller längre svar'),
        summary: L('"Be brief", "in one sentence", or "give me the full picture" all work.', '"Var kortfattad", "i en mening", eller "ge mig hela bilden" fungerar.')
      },
      {
        id: 'l2-t4', type: 'must_know',
        title: L('Iterate on the response', 'Iterera på svaret'),
        summary: L('"Make it shorter", "use a more formal tone", "give me 3 alternatives" — all work mid-conversation.', '"Gör kortare", "använd en mer formell ton", "ge mig 3 alternativ" — fungerar mitt i samtalet.'),
        steps: [
          L('Get an initial response', 'Få ett första svar'),
          L('Ask for one specific change', 'Be om en specifik ändring'),
          L('Repeat until satisfied', 'Upprepa tills du är nöjd')
        ]
      },
      {
        id: 'l2-t5', type: 'must_know',
        title: L('Upload files and images', 'Ladda upp filer och bilder'),
        summary: L('Attach a PDF, spreadsheet, image, or document and AI can read and answer questions about it. What\'s supported — and the size limits — varies by tool and plan.', 'Bifoga PDF, kalkylark, bild eller dokument så kan AI läsa och svara på frågor om det. Vad som stöds — och storleksgränserna — varierar mellan verktyg och abonnemang.'),
        steps: [
          L('Click the attachment icon', 'Klicka på bilage-ikonen'),
          L('Upload your file', 'Ladda upp din fil'),
          L('Ask a specific question about its content', 'Ställ en specifik fråga om innehållet')
        ]
      },
      {
        id: 'l2-t6', type: 'must_know',
        title: L('Verify important claims', 'Verifiera viktiga påståenden'),
        summary: L('AI can confidently cite incorrect stats or fake quotes. Verify high-stakes facts.', 'AI kan självsäkert citera fel statistik eller falska citat. Verifiera viktiga fakta.'),
        demo: {
          kind: 'reveal',
          q: L('What types of claims need verification?', 'Vilka påståenden behöver verifieras?'),
          a: L("Statistics, scientific studies, quotes from people, legal information, medical advice, recent news, and anything you'll share with others.", 'Statistik, vetenskapliga studier, citat från personer, juridisk information, medicinska råd, aktuella nyheter, och allt du ska dela med andra.')
        }
      },
      { id: 'l2-t7', type: 'must_know', title: L('Specify your audience', 'Specificera målgrupp'), summary: L('"Explain to a non-technical manager" or "for teenagers" shapes everything.', '"Förklara för en icke-teknisk chef" eller "för tonåringar" formar allt.'), steps: [L('Name who the answer is for', 'Ange vem svaret är till för'), L('Watch how the depth and vocabulary shift', 'Se hur djup och ordval ändras')], demo: { kind: 'before_after', before: L('Explain APIs', 'Förklara API:er'), after: L('Explain APIs to a marketing manager with no technical background', 'Förklara API:er för en marknadschef utan teknisk bakgrund'), responseBefore: L('An API is an application programming interface exposing endpoints over HTTP for client-server communication via request/response payloads… (accurate, but jargon-heavy).', 'Ett API är ett application programming interface som exponerar endpoints över HTTP för klient-server-kommunikation via request/response… (korrekt, men full av jargong).'), responseAfter: L('Think of an API like a waiter. You (one app) tell the waiter your order, they carry it to the kitchen (another app) and bring back the result — and you never need to know how the kitchen works. It is how one piece of software orders things from another.', 'Tänk på ett API som en servitör. Du (en app) säger din beställning, servitören bär den till köket (en annan app) och kommer tillbaka med resultatet — du behöver aldrig veta hur köket fungerar. Så beställer en mjukvara saker av en annan.') } },
      { id: 'l2-t8', type: 'nice_to_have', title: L('Ask for pros and cons', 'Be om för- och nackdelar'), summary: L('A pros/cons list forces balanced analysis instead of one-sided enthusiasm.', 'En för/nackdel-lista tvingar fram balanserad analys istället för ensidig entusiasm.') },
      { id: 'l2-t9', type: 'nice_to_have', title: L('Request concrete examples', 'Be om konkreta exempel'), summary: L('Abstract explanations become clear with examples. Ask: "Can you give me a real-world example?"', 'Abstrakta förklaringar blir tydliga med exempel. Fråga: "Kan du ge ett verkligt exempel?"') },
      { id: 'l2-t10', type: 'nice_to_have', title: L('Ask for step-by-step', 'Be om steg för steg'), summary: L('For any process, "give me step-by-step" turns vague guidance into a checklist.', 'För vilken process som helst, "steg för steg" gör vag vägledning till en checklista.') },
      { id: 'l2-t11', type: 'nice_to_have', title: L('Share drafts, ask for feedback', 'Dela utkast, be om feedback'), summary: L('Paste your draft and ask: "What would make this stronger?"', 'Klistra in ditt utkast och fråga: "Vad skulle göra detta starkare?"') },
      { id: 'l2-t12', type: 'nice_to_have', title: L('Ask for multiple options', 'Be om flera alternativ'), summary: L('"Give me 5 options" prevents you from anchoring on the first answer.', '"Ge mig 5 alternativ" hindrar dig från att fästa vid det första svaret.') },
      { id: 'l2-t13', type: 'must_know', title: L('Specify tone', 'Specificera ton'), summary: L('Formal, casual, friendly, direct, empathetic, humorous — name the tone.', 'Formell, vardaglig, vänlig, direkt, empatisk, humoristisk — namnge tonen.'), steps: [L('Name the tone you want (e.g. "warm but direct")', 'Namnge tonen du vill ha (t.ex. "varm men rak")'), L('If it feels off, ask for a different tone and compare', 'Om det känns fel, be om en annan ton och jämför')] }
    ]
  },

  {
    id: 3,
    roman: '3',
    color: 'var(--l3)',
    colorSoft: 'var(--l3-soft)',
    colorDeep: '#B65A3C',
    title: L('Direct', 'Styr'),
    model: L('AI = a capable but junior colleague needing clear instructions', 'AI = en kapabel men junior medarbetare som behöver tydliga instruktioner'),
    tagline: L('You design the conditions before the first word is generated.', 'Du designar förutsättningarna innan det första ordet skapas.'),
    description: L("The critical shift: Level 2 reacts to output. Level 3 designs the conditions for output. You stop fixing answers and start shaping prompts.", 'Det avgörande skiftet: Nivå 2 reagerar på output. Nivå 3 designar förutsättningarna för output. Du slutar laga svar och börjar forma promptar.'),
    transition: L('You realize context vanishes — AI forgets who you are.', 'Du inser att kontext försvinner — AI minns inte vem du är.'),
    tips: [
      {
        id: 'l3-t1', type: 'must_know',
        title: L('Assign a role with a purpose', 'Tilldela en roll med syfte'),
        summary: L("Telling AI who it is shapes how it thinks, not just how it sounds.", 'Att säga vem AI är formar hur den tänker, inte bara hur den låter.'),
        steps: [
          L('Define the role', 'Definiera rollen'),
          L('Specify what to prioritize or avoid', 'Specificera vad som ska prioriteras eller undvikas')
        ],
        demo: {
          kind: 'before_after',
          before: L('Review my business plan', 'Granska min affärsplan'),
          after: L('You are a critical venture capitalist who has seen 500 pitches fail. Review my business plan and identify the 3 most likely reasons investors would pass.', 'Du är en kritisk riskkapitalist som sett 500 pitcher misslyckas. Granska min affärsplan och hitta de 3 mest troliga skälen till att investerare skulle tacka nej.'),
          responseBefore: L(
            'This looks solid! The idea has real potential and the plan is well structured. A few small suggestions to polish it… (agreeable and vague — it tells you what you want to hear).',
            'Det här ser stabilt ut! Idén har verklig potential och planen är välstrukturerad. Några små förslag för att putsa den… (medgörligt och vagt — den säger det du vill höra).'
          ),
          responseAfter: L(
            'Three reasons an investor would pass: 1) the market size is never quantified, so the upside is unclear; 2) no defensible moat — this is easy to copy; 3) the projections assume 40% monthly growth with no basis. Fix these before you pitch.',
            'Tre skäl att en investerare tackar nej: 1) marknadsstorleken kvantifieras aldrig, så uppsidan är oklar; 2) ingen försvarbar vallgrav — lätt att kopiera; 3) prognoserna antar 40 % månadstillväxt utan grund. Åtgärda detta innan du pitchar.'
          )
        }
      },
      {
        id: 'l3-t2', type: 'must_know',
        title: L('Specify format, tone, audience, length upfront', 'Specificera format, ton, målgrupp, längd i förväg'),
        summary: L("Design the output before asking for it. Don't describe what you want after getting something wrong.", 'Designa output innan du ber om den. Beskriv inte vad du ville efter du fått fel sak.'),
        steps: [
          L('State format (e.g. bullet list)', 'Ange format (t.ex. punktlista)'),
          L('State tone (e.g. professional)', 'Ange ton (t.ex. professionell)'),
          L('State audience (e.g. non-technical manager)', 'Ange målgrupp (t.ex. icke-teknisk chef)'),
          L('State length (e.g. max 200 words)', 'Ange längd (t.ex. max 200 ord)')
        ]
      },
      {
        id: 'l3-t3', type: 'must_know',
        title: L('Use few-shot examples', 'Använd few-shot-exempel'),
        summary: L('Show AI exactly what you want with 1–3 examples. "Like this:" beats 100 words of description.', 'Visa AI exakt vad du vill ha med 1–3 exempel. "Så här:" slår 100 ord beskrivning.'),
        demo: { kind: 'reveal', q: L('What is few-shot prompting?', 'Vad är few-shot prompting?'), a: L("You give 1–3 examples of the format or style you want, then ask AI to continue the pattern. AI learns your format instantly.", 'Du ger 1–3 exempel på det format eller stil du vill ha, sedan ber du AI fortsätta mönstret. AI lär sig formatet direkt.') }
      },
      { id: 'l3-t4', type: 'must_know', title: L('Break complex tasks into steps', 'Bryt ner komplexa uppgifter i steg'), summary: L("Don't ask for a finished essay in one shot. Guide AI through research → outline → draft → revision.", 'Be inte om en färdig text på en gång. Vägled AI genom research → disposition → utkast → revision.') },
      { id: 'l3-t5', type: 'must_know', title: L('Understand hallucinations — challenge', 'Förstå hallucinationer — utmana'), summary: L('AI fabricates details confidently. Ask it to justify claims, cite sources, or express uncertainty.', 'AI hittar på detaljer självsäkert. Be den motivera påståenden, ange källor, eller uttrycka osäkerhet.'), demo: { kind: 'reveal', q: L('What are common hallucination traps?', 'Vilka är vanliga hallucinations-fällor?'), a: L('Fake citations and studies, incorrect statistics, wrong dates, misattributed quotes, non-existent laws, invented API methods in code, and plausible-but-wrong historical details.', 'Falska citat och studier, fel statistik, fel datum, felaktigt tillskrivna citat, lagar som inte finns, påhittade API-metoder i kod, och rimligt-men-fel historiska detaljer.') } },
      { id: 'l3-t6', type: 'must_know', title: L('Know when NOT to use AI', 'Veta när AI inte ska användas'), summary: L('Confidential data, legal/medical decisions without verification, anything requiring real-time data.', 'Konfidentiella data, juridiska/medicinska beslut utan verifiering, allt som kräver realtidsdata.') },
      { id: 'l3-t7', type: 'nice_to_have', title: L('Tell AI what NOT to do', 'Säg vad AI INTE ska göra'), summary: L("Negative constraints are as powerful as positive ones. \"Don't use jargon. Don't recommend paid tools.\"", 'Negativa begränsningar är lika starka som positiva. "Använd inte jargong. Rekommendera inte betalverktyg."') },
      { id: 'l3-t8', type: 'nice_to_have', title: L('Use constraints to sharpen output', 'Använd begränsningar för skärpa'), summary: L('"In exactly 3 bullet points" or "max 150 words" forces precision.', '"I exakt 3 punkter" eller "max 150 ord" tvingar fram precision.') },
      { id: 'l3-t9', type: 'nice_to_have', title: L('Ask AI to think step by step', 'Be AI tänka steg för steg'), summary: L('Adding "think step by step" before complex questions improves reasoning.', 'Tillägget "tänk steg för steg" före komplexa frågor förbättrar resonemanget.'), demo: { kind: 'before_after', before: L('Should I accept this job offer?', 'Ska jag tacka ja till det här jobberbjudandet?'), after: L('Think step by step: what factors should I consider when evaluating this job offer?', 'Tänk steg för steg: vilka faktorer bör jag väga när jag utvärderar det här jobberbjudandet?'), responseBefore: L("I can't decide that for you — it really depends on your situation. (A flat non-answer.)", 'Det kan jag inte avgöra åt dig — det beror helt på din situation. (Ett platt icke-svar.)'), responseAfter: L('Step by step: 1) Compensation vs. your current role and cost of living. 2) Growth — what you will learn and where it leads. 3) The team and your manager. 4) Work-life fit and commute. 5) Risk and stability. Score each, then see which way it leans.', 'Steg för steg: 1) Lön jämfört med nuvarande roll och levnadskostnad. 2) Utveckling — vad du lär dig och vart det leder. 3) Teamet och din chef. 4) Balans och pendling. 5) Risk och stabilitet. Betygsätt varje, se sedan åt vilket håll det lutar.') } },
      { id: 'l3-t10', type: 'nice_to_have', title: L('Chain prompts deliberately', 'Kedja promptar avsiktligt'), summary: L('The output of one prompt becomes the input of the next.', 'Output från en prompt blir input till nästa.') },
      { id: 'l3-t11', type: 'nice_to_have', title: L('Ask for criticism of your own work', 'Be om kritik av ditt arbete'), summary: L('"What are the 3 weakest parts of this argument?" beats "Is this good?"', '"Vilka är de 3 svagaste delarna i argumentet?" slår "Är detta bra?"') },
      { id: 'l3-t12', type: 'nice_to_have', title: L('Use a persona to avoid sycophancy', 'Använd en persona mot inställsamhet'), summary: L('AI tends to agree. Assign a skeptic role for genuine pushback.', 'AI tenderar att hålla med. Ge den en skeptisk roll för äkta motargument.') },
      { id: 'l3-t13', type: 'nice_to_have', title: L('Test your prompt with edge cases', 'Testa din prompt med extremfall'), summary: L('Try unusual inputs to see where the prompt breaks.', 'Prova ovanliga indata för att se var prompten brister.') }
    ]
  },

  {
    id: 4,
    roman: '4',
    color: 'var(--l4)',
    colorSoft: 'var(--l4-soft)',
    colorDeep: '#7C3B1F',
    title: L('Think With AI', 'Tänker med AI'),
    model: L('AI = a thought partner I actively manage', 'AI = en tankepartner jag aktivt hanterar'),
    tagline: L("You're not producing text anymore — you're sharpening thought.", 'Du producerar inte längre text — du slipar tanke.'),
    description: L('You use AI to challenge your assumptions, manage cognitive load, and steelman opposing views. The output is your own better thinking.', 'Du använder AI för att utmana dina antaganden, hantera kognitiv belastning, och stärka motsidans argument. Utfallet är ditt eget bättre tänkande.'),
    transition: L('You want AI to do things, not just answer things.', 'Du vill att AI ska göra saker, inte bara svara på saker.'),
    tips: [
      { id: 'l4-t1', type: 'must_know', title: L('Chain-of-thought: reason first', 'Chain-of-thought: resonera först'), summary: L('Explicitly asking AI to reason first improves accuracy on complex problems.', 'Att uttryckligen be AI resonera först förbättrar precisionen i komplexa problem.'), demo: { kind: 'before_after', before: L("What's the best pricing model for my SaaS?", 'Vilken är bästa prismodellen för min SaaS?'), after: L('Before answering, think through the tradeoffs of different SaaS pricing models, then recommend one.', 'Innan du svarar, tänk igenom avvägningarna för olika SaaS-prismodeller, rekommendera sedan en.'), responseBefore: L('Go with per-seat pricing — it is the most common model for SaaS. (A confident answer with no reasoning behind it.)', 'Kör på pris per användare — det är den vanligaste modellen för SaaS. (Ett tvärsäkert svar utan resonemang bakom.)'), responseAfter: L('Tradeoffs first: per-seat is simple but caps growth; usage-based aligns price with value but is unpredictable for buyers; tiered captures segments but adds complexity. For most early SaaS, start tiered with a usage component, then refine once you see how customers actually consume it.', 'Avvägningar först: per användare är enkelt men bromsar tillväxt; förbrukningsbaserat kopplar pris till värde men blir oförutsägbart för köparen; nivåbaserat fångar segment men ökar komplexiteten. För de flesta tidiga SaaS: börja nivåbaserat med en förbrukningskomponent och justera när du ser hur kunderna faktiskt använder produkten.') } },
      { id: 'l4-t2', type: 'must_know', title: L('Manage the context window', 'Hantera kontextfönstret'), summary: L("AI memory is the current chat. Long chats degrade — summarize and restart.", "AI:s minne är det aktuella samtalet. Långa samtal degraderar — sammanfatta och börja om.") },
      { id: 'l4-t3', type: 'must_know', title: L('Use Projects for persistent context', 'Använd Projects för bestående kontext'), summary: L("Claude's Projects let you define persistent instructions and upload reference documents.", 'Claude:s Projects låter dig definiera bestående instruktioner och ladda upp referensdokument.') },
      { id: 'l4-t4', type: 'must_know', title: L('Steelman the opposing view', 'Stärk motsidans argument'), summary: L('Ask AI to make the strongest possible case against your position.', 'Be AI bygga det starkaste möjliga argumentet mot din position.'), demo: { kind: 'reveal', q: L('What is steelmanning?', 'Vad är steelmanning?'), a: L("The opposite of a strawman. You construct the strongest version of an opposing argument. It forces genuine engagement with counterarguments and leads to more robust decisions.", 'Motsatsen till halmgubbe. Du konstruerar den starkaste versionen av motståndarens argument. Det tvingar fram äkta engagemang med motargument och ger robustare beslut.') } },
      { id: 'l4-t5', type: 'must_know', title: L('Find weaknesses in your reasoning', 'Hitta svagheter i ditt resonemang'), summary: L('"What assumptions am I making that might be wrong?" is one of the most valuable prompts you can run.', '"Vilka antaganden gör jag som kan vara fel?" är en av de mest värdefulla promptar du kan köra.') },
      { id: 'l4-t6', type: 'nice_to_have', title: L('Use AI as a rubber duck', 'Använd AI som rubber duck'), summary: L('Explaining your problem out loud often reveals the solution.', 'Att förklara problemet högt avslöjar ofta lösningen.') },
      { id: 'l4-t7', type: 'nice_to_have', title: L('Ask "what am I missing?"', 'Fråga "vad missar jag?"'), summary: L('After presenting a plan, this surfaces blind spots you cannot see.', 'Efter du presenterat en plan synliggör frågan blinda fläckar du själv missar.') },
      { id: 'l4-t8', type: 'nice_to_have', title: L('Request explicit confidence levels', 'Be om uttalad säkerhetsgrad'), summary: L('"How confident are you, and what would change your answer?" forces epistemic honesty.', '"Hur säker är du, och vad skulle ändra ditt svar?" tvingar fram epistemisk ärlighet.') },
      { id: 'l4-t9', type: 'nice_to_have', title: L('Ask for explicit assumptions', 'Be om explicita antaganden'), summary: L('"List the assumptions built into this recommendation" makes hidden reasoning visible.', '"Lista antagandena i den här rekommendationen" gör dolt resonemang synligt.') },
      { id: 'l4-t10', type: 'nice_to_have', title: L('Use extended thinking for hard problems', 'Använd extended thinking för svåra problem'), summary: L('Claude has an extended thinking mode for complex reasoning. Enable it when accuracy matters more than speed.', 'Claude har ett extended thinking-läge för komplext resonemang. Aktivera när precision väger tyngre än hastighet.') },
      { id: 'l4-t11', type: 'nice_to_have', title: L('Know when AI is the wrong tool', 'Veta när AI är fel verktyg'), summary: L("AI is bad at: knowing what's true, real-time data, precise calculations, knowing your true preferences.", 'AI är dålig på: att veta vad som är sant, realtidsdata, precisa beräkningar, känna dina riktiga preferenser.') },
      { id: 'l4-t12', type: 'nice_to_have', title: L('Learn from AI rewrites', 'Lär av AI:s omskrivningar'), summary: L('Ask AI to rewrite your text, then study the differences. A personal writing coach.', 'Be AI skriva om din text, studera skillnaderna. En personlig skrivcoach.') }
    ]
  },

  {
    id: 5,
    roman: '5',
    color: 'var(--l5)',
    colorSoft: 'var(--l5-soft)',
    colorDeep: '#3F1E1F',
    title: L('Build With AI', 'Bygger med AI'),
    model: L('AI = a component in a larger system', 'AI = en komponent i ett större system'),
    tagline: L("AI is infrastructure you compose, not a chat you visit.", 'AI är infrastruktur du komponerar, inte en chatt du besöker.'),
    description: L("You call the API, write system prompts, give Claude tools to use, and chain models into workflows. The interface disappears.", 'Du kallar API:t, skriver systempromptar, ger Claude verktyg att använda, och kedjar modeller till workflows. Gränssnittet försvinner.'),
    transition: L('You realize one agent is not enough.', 'Du inser att en agent inte räcker.'),
    tips: [
      {
        id: 'l5-t1', type: 'must_know',
        title: L('Call the Claude API programmatically', 'Kalla Claude:s API programmatiskt'),
        summary: L('Everything in the UI can be automated via API. One HTTP call, JSON in, JSON out.', 'Allt i UI:t kan automatiseras via API:t. Ett HTTP-anrop, JSON in, JSON ut.'),
        steps: [
          L('Install the SDK: npm install @anthropic-ai/sdk', 'Installera SDK:t: npm install @anthropic-ai/sdk'),
          L('Get an API key from console.anthropic.com', 'Hämta API-nyckel från console.anthropic.com'),
          L('Write your first API call', 'Skriv ditt första API-anrop')
        ],
        demo: {
          kind: 'code',
          q: L('Minimal API call example', 'Minimalt API-anrop'),
          a: `import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const msg = await client.messages.create({
  model: "claude-sonnet-4-6",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Hello, Claude" }],
});
console.log(msg.content[0].text);`
        }
      },
      { id: 'l5-t2', type: 'must_know', title: L('Write effective system prompts', 'Skriv effektiva systempromptar'), summary: L("The system prompt defines AI's persistent persona, constraints, and instructions.", "Systemprompten definierar AI:s bestående persona, begränsningar och instruktioner.") },
      { id: 'l5-t3', type: 'must_know', title: L('Tool use / function calling', 'Tool use / function calling'), summary: L('Give Claude tools to call. AI decides when to call them; you execute them.', 'Ge Claude verktyg att kalla. AI bestämmer när — du kör.') },
      { id: 'l5-t4', type: 'must_know', title: L('Prompt chaining', 'Prompt chaining'), summary: L('The output of one API call becomes the input of the next.', 'Output från ett API-anrop blir input till nästa.') },
      { id: 'l5-t5', type: 'must_know', title: L('RAG: connect AI to your documents', 'RAG: koppla AI till dina dokument'), summary: L('Retrieval-Augmented Generation lets AI answer questions on your own data.', 'Retrieval-Augmented Generation låter AI svara på frågor om dina egna data.') },
      { id: 'l5-t6', type: 'nice_to_have', title: L('Streaming responses', 'Strömmande svar'), summary: L("Stream tokens as they're generated for a better UX in chat interfaces.", 'Strömma tokens vartefter de genereras för bättre UX i chattgränssnitt.') },
      { id: 'l5-t7', type: 'nice_to_have', title: L('Structured output (JSON)', 'Strukturerad output (JSON)'), summary: L('Respond in JSON with a defined schema. Easy to process programmatically.', 'Svara i JSON med definierat schema. Lätt att processa programmatiskt.') },
      { id: 'l5-t8', type: 'nice_to_have', title: L('Prompt caching for cost', 'Prompt caching för kostnad'), summary: L('Cache long system prompts or context to reduce cost and latency.', 'Cacha långa systempromptar eller kontext för att minska kostnad och latens.') },
      { id: 'l5-t9', type: 'nice_to_have', title: L('Claude Code CLI', 'Claude Code CLI'), summary: L('An agentic coding assistant in your terminal. Reads your codebase, makes changes.', 'En agentisk kodassistent i terminalen. Läser kodbasen, gör ändringar.') },
      { id: 'l5-t10', type: 'nice_to_have', title: L('Batch API for bulk processing', 'Batch-API för bulk'), summary: L('Process thousands of items asynchronously at 50% cost.', 'Processa tusentals enheter asynkront till halva kostnaden.') },
      { id: 'l5-t11', type: 'nice_to_have', title: L('Multimodal API: images and PDFs', 'Multimodalt API: bilder och PDF:er'), summary: L('Pass images and PDFs directly in your API calls.', 'Skicka bilder och PDF:er direkt i API-anrop.') },
      { id: 'l5-t12', type: 'nice_to_have', title: L('Build a simple chatbot', 'Bygg en enkel chatbot'), summary: L('A chatbot is just an API call that includes conversation history every request.', 'En chatbot är bara ett API-anrop som inkluderar samtalshistoriken varje anrop.') }
    ]
  },

  {
    id: 6,
    roman: '6',
    color: 'var(--l6)',
    colorSoft: 'var(--l6-soft)',
    colorDeep: '#0E0D0C',
    title: L('Orchestrate AI', 'Orkestrerar AI'),
    model: L('AI = infrastructure', 'AI = infrastruktur'),
    tagline: L("You design systems. Agents talk to agents.", 'Du designar system. Agenter pratar med agenter.'),
    description: L('Multiple agents collaborate, run autonomously, and integrate deeply with external systems. You move from being the operator to being the architect.', 'Flera agenter samarbetar, kör autonomt, och integrerar djupt med externa system. Du går från operatör till arkitekt.'),
    transition: L('The horizon — this level has no end.', 'Horisonten — den här nivån har inget tak.'),
    tips: [
      { id: 'l6-t1', type: 'must_know', title: L('Multi-agent architecture', 'Multi-agent-arkitektur'), summary: L('A lead agent coordinates; specialist agents execute.', 'En lead-agent koordinerar; specialistagenter exekverar.'), demo: { kind: 'reveal', q: L('Example multi-agent setup', 'Exempel på multi-agent-setup'), a: L('A research pipeline: Coordinator receives a question → dispatches to Search Agent + Fact-Check Agent → Synthesis Agent combines results → Editor Agent formats the report. Each agent has a focused system prompt and clear output schema.', 'En research-pipeline: Koordinator får en fråga → skickar till Search Agent + Fact-Check Agent → Synthesis Agent kombinerar → Editor Agent formaterar rapporten. Varje agent har en fokuserad systemprompt och tydligt output-schema.') } },
      { id: 'l6-t2', type: 'must_know', title: L('MCP: Model Context Protocol', 'MCP: Model Context Protocol'), summary: L('MCP connects Claude to external systems through a standardized interface.', 'MCP kopplar Claude till externa system via ett standardiserat gränssnitt.') },
      { id: 'l6-t3', type: 'must_know', title: L('Autonomous workflows', 'Autonoma workflows'), summary: L('Agents that run without human input per step. Define success criteria upfront.', 'Agenter som kör utan mänsklig input per steg. Definiera framgångskriterier i förväg.') },
      { id: 'l6-t4', type: 'must_know', title: L('Agent memory and state', 'Agentminne och tillstånd'), summary: L('Short-term (conversation), working (task), long-term (vector store).', 'Korttids (samtal), arbets (uppgift), långtids (vektorstore).') },
      { id: 'l6-t5', type: 'must_know', title: L('Error handling and fallbacks', 'Felhantering och fallbacks'), summary: L('Agents fail silently. Build retry, validation, and human-escalation paths.', 'Agenter fallerar tyst. Bygg retry, validering och människo-eskalering.') },
      { id: 'l6-t6', type: 'nice_to_have', title: L('Parallelization patterns', 'Parallelliseringsmönster'), summary: L('Promise.all or a queue. Dramatically speeds up complex workflows.', 'Promise.all eller kö. Snabbar upp komplexa workflows dramatiskt.') },
      { id: 'l6-t7', type: 'nice_to_have', title: L('Evaluating AI system performance', 'Utvärdera AI-systems prestanda'), summary: L('Build an eval harness: test cases, expected outputs, automated scoring.', 'Bygg en utvärderingsrigg: testfall, förväntade outputs, automatisk scoring.') },
      { id: 'l6-t8', type: 'nice_to_have', title: L('Claude Code as autonomous agent', 'Claude Code som autonom agent'), summary: L('Multi-step coding tasks, command execution, pushing code — with minimal involvement.', 'Flerstegs kodningsuppgifter, kommando-exekvering, push:a kod — med minimal involvering.') },
      { id: 'l6-t9', type: 'nice_to_have', title: L('Security in AI systems', 'Säkerhet i AI-system'), summary: L('Prompt injection, data leakage, unauthorized tool calls. Validate everything.', 'Prompt injection, dataläckor, otillåtna verktygsanrop. Validera allt.'), demo: { kind: 'reveal', q: L('What is prompt injection?', 'Vad är prompt injection?'), a: L('Malicious instructions hidden in data that an AI processes. Defend with output validation, sandboxing, and never passing raw user input directly as system-level instructions.', 'Skadliga instruktioner gömda i data som AI processar. Försvara med output-validering, sandboxning, och skicka aldrig rå användarinput direkt som system-nivå-instruktioner.') } },
      { id: 'l6-t10', type: 'nice_to_have', title: L('Human-in-the-loop design', 'Human-in-the-loop-design'), summary: L("Don't fully automate decisions with irreversible consequences.", 'Automatisera inte beslut med irreversibla konsekvenser fullt ut.') },
      { id: 'l6-t11', type: 'nice_to_have', title: L('Continuous improvement', 'Kontinuerlig förbättring'), summary: L('Log inputs, outputs, feedback. Use it to improve prompts and catch regressions.', 'Logga input, output, feedback. Använd det för att förbättra promptar och fånga regressioner.') }
    ]
  }
];

export const STR = {
  brand: { en: 'Claude Guide', sv: 'Claude Guide' },
  levels: { en: 'Levels', sv: 'Nivåer' },
  journey: { en: 'Journey', sv: 'Resa' },
  introHero: { en: 'Become fluent in Claude.', sv: 'Bli flytande i Claude.' },
  introHeroAccent: { en: 'Six levels.', sv: 'Sex nivåer.' },
  introLede: { en: "Most guides teach prompts. This one teaches mental models — six of them, from typing your first question to orchestrating autonomous agents. Pick a level. Try the demos. Track what you've mastered.", sv: 'De flesta guider lär ut promptar. Den här lär ut mentala modeller — sex stycken, från din första fråga till orkestrering av autonoma agenter. Välj en nivå. Testa demonstrationerna. Spåra vad du bemästrat.' },
  start: { en: 'Start at Level 1', sv: 'Börja på Nivå 1' },
  jumpJourney: { en: 'See my journey', sv: 'Se min resa' },
  mentalModel: { en: 'Mental model', sv: 'Mental modell' },
  whenYouReReady: { en: "When you're ready", sv: 'När du är redo' },
  mustKnow: { en: 'Must know', sv: 'Måste-kunna' },
  niceToHave: { en: 'Nice to have', sv: 'Bra att kunna' },
  coreSkills: { en: '— core competencies for this level', sv: '— kärnkompetenser för den här nivån' },
  goDeeper: { en: '— go deeper at your own pace', sv: '— gå djupare i din takt' },
  practiceSteps: { en: 'Practice steps', sv: 'Övningssteg' },
  tryItLive: { en: 'Try it', sv: 'Prova' },
  before: { en: 'Before', sv: 'Före' },
  after: { en: 'After', sv: 'Efter' },
  status: { en: 'Status', sv: 'Status' },
  wantToLearn: { en: 'Want to learn', sv: 'Vill lära mig' },
  mastered: { en: 'Mastered', sv: 'Bemästrad' },
  showAnswer: { en: 'Show answer', sv: 'Visa svar' },
  hideAnswer: { en: 'Hide answer', sv: 'Dölj svar' },
  expand: { en: 'Open', sv: 'Öppna' },
  collapse: { en: 'Close', sv: 'Stäng' },
  prev: { en: 'Previous', sv: 'Föregående' },
  next: { en: 'Next', sv: 'Nästa' },
  level: { en: 'Level', sv: 'Nivå' },
  journeyTitle: { en: 'My Journey', sv: 'Min resa' },
  journeySub: { en: "A quiet ledger of what you've picked up — and what you've set aside.", sv: 'En stilla bok över vad du plockat upp — och vad du lagt åt sidan.' },
  mustKnowsMastered: { en: 'must-knows mastered', sv: 'måste-kunna bemästrade' },
  toMaster: { en: 'To master', sv: 'Att bemästra' },
  bookmarks: { en: 'Bookmarked to learn', sv: 'Bokmärkta att lära' },
  allDone: { en: 'All mastered ✓', sv: 'Allt bemästrat ✓' },
  emptyMaster: { en: 'Every must-know is mastered. Quietly remarkable.', sv: 'Varje måste-kunna är bemästrad. Stilla imponerande.' },
  emptyBookmarks: { en: 'Nothing bookmarked yet. Open a level and mark tips as Want to learn.', sv: 'Inget bokmärkt än. Öppna en nivå och markera tips som Vill lära mig.' },
  remaining: { en: 'remaining', sv: 'kvar' },
  bookmarked: { en: 'bookmarked', sv: 'bokmärkta' },
  tierBeginner: { en: 'Beginner', sv: 'Nybörjare' },
  tierIntermediate: { en: 'Intermediate', sv: 'Mellan' },
  tierAdvanced: { en: 'Advanced', sv: 'Avancerad' },
  level1To6: { en: 'Level 1 → Level 6', sv: 'Nivå 1 → Nivå 6' },
  clawdHello: { en: "Hi! I'm Gawd. Pick a level — I'll be here.", sv: 'Hej! Jag heter Gawd. Välj en nivå — jag är här.' },
  clawdLevel: { en: "Take your time. There's no rush.", sv: 'Ta din tid. Ingen brådska.' },
  clawdMastered: { en: "Nice. That one's locked in.", sv: 'Snyggt. Den sitter.' },
  clawdHalfway: { en: "You're halfway through this level.", sv: 'Du är halvvägs genom nivån.' },
  clawdAllDone: { en: "Every must-know — done. Well done.", sv: 'Varje måste-kunna — klart. Bra jobbat.' },
  liveDemo: { en: 'Demo', sv: 'Demo' },
  side: { en: 'Side by side', sv: 'Sida vid sida' },
  emptyResponse: { en: 'See how wording changes the response →', sv: 'Se hur formuleringen förändrar svaret →' },
  asking: { en: 'Asking…', sv: 'Frågar…' },
  ask: { en: 'Ask Claude', sv: 'Fråga Claude' },
  resetDemo: { en: 'Reset', sv: 'Återställ' },
  loadingClaude: { en: 'Loading…', sv: 'Laddar…' },
  choiceCorrect: { en: 'Correct.', sv: 'Rätt.' },
  choiceWrong: { en: 'Not quite.', sv: 'Inte riktigt.' },
  choiceRetry: { en: 'Try again', sv: 'Försök igen' },
};

export function getLevel(id) {
  return LEVELS.find(l => l.id === id);
}
