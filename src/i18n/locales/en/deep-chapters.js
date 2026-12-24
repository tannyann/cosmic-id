/**
 * Extended reading (English) — only the free first chapter of each card.
 *
 * Chapters 2+ (paid) are not shipped with the site; the payment server (workers/premium/) returns them.
 */

const currentYear = () => new Date().getFullYear();
const age = (y, m, d) => Math.floor((new Date() - new Date(y, m - 1, d)) / (365.25 * 86400000));

export const DEEP_CHAPTERS = {
  unified: [
    {
      title: 'Where three traditions overlap',
      body: (c) => `Western astrology sees you as ${c.sun?.name}, the Chinese zodiac names you ${c.cz?.name}, and the Japanese Nine Star places you at ${c.ks?.name}. Three ancient civilizations sketched the same person under different light. Where they agree, something consistent in you shines through. Where they diverge, that is where your multi-sidedness lives.`
    }
  ],

  lifepath: [
    {
      title: 'The light and shadow of your number',
      body: (c) => `Life Path ${c.lp}\'s bright side leans toward ${c.lp === 1 ? 'independence and initiative' : c.lp === 2 ? 'empathy and connection' : c.lp === 3 ? 'expression and joy' : c.lp === 4 ? 'building and trust' : c.lp === 5 ? 'freedom and adventure' : c.lp === 6 ? 'care and responsibility' : c.lp === 7 ? 'inward truth' : c.lp === 8 ? 'power and completion' : 'wholeness and service'}. Its shadow shows when the bright side runs to extremes: ${c.lp === 1 ? 'isolation' : c.lp === 2 ? 'dependence' : c.lp === 3 ? 'scattering' : c.lp === 4 ? 'rigidity' : c.lp === 5 ? 'instability' : c.lp === 6 ? 'interference' : c.lp === 7 ? 'doubt' : c.lp === 8 ? 'control' : 'martyrdom'}. The work isn\'t to suppress the shadow, but to know it as part of you.`
    }
  ],

  personalYear: [
    {
      title: (c) => `This year\'s theme: "${c.py === 1 ? 'beginning' : c.py === 2 ? 'nurture' : c.py === 3 ? 'expression' : c.py === 4 ? 'foundation' : c.py === 5 ? 'change' : c.py === 6 ? 'care' : c.py === 7 ? 'reflection' : c.py === 8 ? 'harvest' : 'release'}"`,
      body: (c) => `Your Personal Year ${c.py} in ${currentYear()} highlights ${c.py === 1 ? 'new beginnings, leadership, self-expression' : c.py === 2 ? 'partnership, patience, attention to detail' : c.py === 3 ? 'creativity, sociability, play' : c.py === 4 ? 'planning, structure, steady effort' : c.py === 5 ? 'change, freedom, adventure' : c.py === 6 ? 'family, responsibility, love' : c.py === 7 ? 'introspection, spirituality, study' : c.py === 8 ? 'success, money, power' : 'completion, service, letting go'}. What to release: ${c.py === 1 ? 'attachment to the past' : c.py === 2 ? 'carrying everything alone' : c.py === 3 ? 'perfectionism' : c.py === 4 ? 'impulsive change' : c.py === 5 ? 'clinging to stability' : c.py === 6 ? 'over-involvement in others' : c.py === 7 ? 'seeking external approval' : c.py === 8 ? 'decisions driven by fear' : 'rushing to begin'}.`
    }
  ],

  expression: [
    {
      title: 'The frequency your name carries',
      body: (c) => `Your name is sound uttered hundreds of times a day. That sound is the doorway through which others recognize you. Expression Number ${c.en ?? '-'} is the natural frequency you emit through your name — a frequency around which people and opportunities gather without your effort.`
    }
  ],

  sun: [
    {
      title: 'The star sign and the breath of the season',
      body: (c) => `While the Sun crosses ${c.sun?.name} in the northern hemisphere, the season is ${c.sun?.name === 'Aries' ? 'the beginning of spring, budding' : c.sun?.name === 'Taurus' ? 'mid-spring, blossoming' : c.sun?.name === 'Gemini' ? 'early summer, growth' : c.sun?.name === 'Cancer' ? 'near the summer solstice, abundance' : c.sun?.name === 'Leo' ? 'high summer, completion' : c.sun?.name === 'Virgo' ? 'late summer, preparing for harvest' : c.sun?.name === 'Libra' ? 'near the autumn equinox, balance' : c.sun?.name === 'Scorpio' ? 'deep autumn, turning inward' : c.sun?.name === 'Sagittarius' ? 'early winter, seeking' : c.sun?.name === 'Capricorn' ? 'near the winter solstice, focus' : c.sun?.name === 'Aquarius' ? 'deep winter, seeds of innovation' : 'the thaw, the promise of spring'}. Your solar energy answers this seasonal rhythm.`
    }
  ],

  moonTrait: [
    {
      title: 'The natal moon phase and temperament',
      body: (c) => `Astrology holds that the moon phase at your birth shapes the base of your emotional pattern. A ${c.mp?.name ?? 'lunar'} birth is said to bring ${c.mp?.name === 'New Moon' ? 'a drive to begin, a hunger to build from nothing' : c.mp?.name === 'Waxing Crescent' ? 'quiet perseverance in nurturing seeds' : c.mp?.name === 'First Quarter' ? 'decisiveness to move forward' : c.mp?.name === 'Waxing Gibbous' ? 'insight and attention to detail' : c.mp?.name === 'Full Moon' ? 'a duality of shining and receiving' : c.mp?.name === 'Waning Gibbous' ? 'the sharing of wisdom, a teaching quality' : c.mp?.name === 'Last Quarter' ? 'the ability to see what to release' : 'preparation for release and the next turning'}.`
    }
  ],

  zodiac: [
    {
      title: 'The clock inside the zodiac',
      body: (c) => `The twelve signs are assigned not only to years but to months, days, and hours. Your birth-year is ${c.cz?.char} (${c.cz?.name}), and combined with month, day, and hour pillars, you get the Four Pillars of Destiny. The year pillar is your "social face," the day pillar your "essence" in many schools.`
    }
  ],

  sixty: [
    {
      title: 'The great 60-year wheel',
      body: (c) => `The Sixty Jia Zi combines 10 heavenly stems and 12 earthly branches to make 60 unique labels. Your ${c.sj?.name} is one position. Sixty years from your birth, the same label returns — this is the origin of the "kanreki" 60th-birthday celebration observed for over a millennium in East Asia. Your kanreki lands near the year ${c.y + 60}.`
    }
  ],

  kyusei: [
    {
      title: 'The duet of main star and monthly star',
      body: (c) => `Nine Star Ki reads not only the main star but the monthly star. Your main is ${c.ks?.name}; combined with the monthly star, you get an inner-and-outer picture. Main is often described as "the you others see," monthly as "the you at home."`
    }
  ],

  gogyou: [
    {
      title: 'The Five Elements and the body today',
      body: (c) => `The Five Elements (Wood, Fire, Earth, Metal, Water) were ancient China\'s integrated model of body, season, and emotion. Your ${c.gy?.element ?? 'element'} traditionally connects to ${c.gy?.element === 'Wood' ? 'liver and gallbladder, spring, anger' : c.gy?.element === 'Fire' ? 'heart and small intestine, summer, joy' : c.gy?.element === 'Earth' ? 'spleen and stomach, seasonal transitions, thought' : c.gy?.element === 'Metal' ? 'lung and large intestine, autumn, grief' : 'kidney and bladder, winter, fear'}. Traditional Chinese Medicine and acupuncture still use this framework.`
    }
  ],

  animal: [
    {
      title: 'The animal system as personality psychology',
      body: (c) => `The Animal reading was systematized in 1990s Japan by Genryu Genmoto and the Individuality Psychology Institute. It extracts a 60-pattern taxonomy from the day and month pillars of Four Pillars astrology, presented with concrete animal metaphors. Your ${c.an?.name} is one type within that layer.`
    }
  ],

  celtic: [
    {
      title: 'The Celtic tree calendar as modern creation',
      body: (c) => `The Celtic tree calendar was proposed by Robert Graves in "The White Goddess" (1948). Historians (Ronald Hutton in particular) have concluded it isn\'t a genuine druidic tradition. That doesn\'t empty it of value — it is a modern spirituality that anchors identity in trees and season. Your ${c.ct?.name} lives inside that reimagined mythology.`
    }
  ],

  maya: [
    {
      title: 'Mayan Kin and the 13-month calendar',
      body: (c) => `Your KIN ${c.my?.kin} is derived from combinations of the Tzolkin (260-day) and Haab (365-day) calendars. The modern Mayan reading (José Argüelles\'s "13-Moon Calendar") builds on the ancient Tzolkin with 20th-century personality interpretations. Scholars generally see this as a departure from tradition, but as a self-observation framework, it has enthusiasts.`
    }
  ],

  tarotBirth: [
    {
      title: 'Birth cards are a late-20th-century idea',
      body: (c) => `The birth-card concept was systematized by Mary K. Greer (1988) and Angeles Arrien. It doesn\'t exist in traditional tarot; it\'s a modern practice. Digit-sum your birthday, reduce below 22, and the corresponding Major Arcana is your "soul theme." Your ${c.tb?.name ?? '-'} was drawn this way.`
    }
  ],

  tarotDaily: [
    {
      title: 'The one-a-day practice',
      body: () => `A card a morning is the basic ritual for many tarot practitioners. It offers a lens for the day\'s experience. The randomness isn\'t a predictor; it\'s a prompt for how you\'ll notice. Combined with three lines of journaling, it deepens quickly.`
    }
  ],

  birthstone: [
    {
      title: 'A history split between tradition and commerce',
      body: (c) => `Birthstones trace back to the 12 stones on Aaron\'s breastplate (Exodus 28), but modern lists are the 1912 American National Association of Jewelers standard. Japan\'s Jewellery Association issued its own list in 1958 and has updated it. Your ${c.m}-month stone may differ by cultural context — a relatively fluid tradition.`
    }
  ],

  birthflower: [
    {
      title: 'Origins and cultural variety',
      body: (c) => `Birth-flower lists have no unified origin. Japan, UK, Korea — all differ. Your month ${c.m}, in one tradition, points to ${c.m === 1 ? 'Carnation (UK) or Narcissus (Japan)' : c.m === 2 ? 'Iris or Violet' : c.m === 3 ? 'Daffodil or Cherry' : c.m === 4 ? 'Daisy or Wisteria' : c.m === 5 ? 'Lily of the valley or Carnation' : c.m === 6 ? 'Rose' : c.m === 7 ? 'Sunflower or Lily' : c.m === 8 ? 'Gladiolus' : c.m === 9 ? 'Aster or Osmanthus' : c.m === 10 ? 'Cosmos' : c.m === 11 ? 'Chrysanthemum' : 'Poinsettia or Camellia'}. Flower-meaning also varies — layered stories on one flower.`
    }
  ],

  biorhythm: [
    {
      title: 'The origin of the theory',
      body: (c) => `Biorhythm was proposed by Wilhelm Fliess, a friend of Freud\'s, in the early 20th century. He argued physical rhythm ran on 23 days, emotional on 28, intellectual on 33 (intuitive at 38 was added later). ${c.bio?.days ?? '?'} days have passed since your birth — the sine values give you the three phases you\'re in today.`
    }
  ],

  moon: [
    {
      title: 'What moon phases actually do to the body',
      body: () => `Research on the moon and human behavior is extensive. The conclusion: effects are smaller than expected. But moonlight itself affects sleep in several papers (Cajochen et al., 2013). Basel researchers found 30% less deep sleep on full-moon nights (N=33, limited). The moon\'s light is real, and its effect on your own sleep is worth noticing.`
    }
  ],

  lifeStagePrev: [
    {
      title: (c) => `Looking back to the ${c.ls?.prev?.age ?? '?'}-year threshold`,
      body: (c) => {
        const prevAge = c.ls?.prev?.age ?? '?';
        const nowAge = age(c.y, c.m, c.d);
        return `Astrology holds you passed a threshold around ${prevAge}. Jupiter Return (12 years), Saturn Return (29–30), Chiron Return (~50), Jupiter-Saturn conjunction (~20). At ${nowAge}, looking back at that threshold reveals how the choices made then compound into now — not as prophecy but as self-understanding after the fact.`;
      }
    }
  ],

  lifeStageNext: [
    {
      title: (c) => `Next around ${c.ls?.next?.age ?? '?'}`,
      body: (c) => {
        const nextAge = c.ls?.next?.age ?? '?';
        const nowAge = age(c.y, c.m, c.d);
        const yearsToGo = nextAge - nowAge;
        return `Astrology says you will meet another threshold around ${nextAge} — about ${yearsToGo} years away. Treat this not as prophecy but as a nudge to keep attention there. Psychologist Daniel Levinson argued adulthood alternates between developmental periods and transitional periods. Astrological milestones overlap with those transitions.`;
      }
    }
  ]
};
