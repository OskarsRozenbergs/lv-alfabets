import { useMemo, useState } from 'react'

const LETTERS = [
  'A', 'Ā', 'B', 'C', 'Č', 'D', 'E', 'Ē', 'F', 'G', 'Ģ', 'H', 'I', 'Ī', 'J', 'K', 'Ķ',
  'L', 'Ļ', 'M', 'N', 'Ņ', 'O', 'P', 'R', 'S', 'Š', 'T', 'U', 'Ū', 'V', 'Z', 'Ž'
]

const WORDS = {
  A: ['acs', 'auto', 'aplis', 'avīze', 'aina', 'aka', 'adata', 'atslēga', 'aita', 'asara', 'antena', 'aptieka'],
  Ā: ['ābols', 'āzis', 'ābele', 'āda', 'āķis', 'ārsts', 'ātrums', 'āra', 'māja', 'dārzs', 'kāja', 'sāls'],
  B: ['bite', 'bumba', 'bikses', 'bērns', 'brokastis', 'bibliotēka', 'balons', 'banāns', 'brālis', 'burkāns', 'bļoda', 'bērnudārzs'],
  C: ['cimdi', 'ceļš', 'cālis', 'citrons', 'cepure', 'cirks', 'cukurs', 'cūka', 'celtnis', 'cienasts', 'ceriņi', 'celtne'],
  Č: ['čūska', 'čība', 'čiekurs', 'čempions', 'čili', 'čipsi', 'čaumala', 'četras', 'mačs', 'čuksti', 'čakls', 'čigurs'],
  D: ['durvis', 'dārzs', 'diena', 'draugs', 'dators', 'deja', 'debesis', 'drēbes', 'dzimtene', 'dāvana', 'dziesma', 'doma'],
  E: ['ezis', 'egle', 'elefants', 'ezers', 'egle', 'pele', 'telefons', 'ledus', 'cepure', 'meitene', 'svece', 'zemene'],
  Ē: ['ēna', 'ēdiens', 'ērglis', 'ēka', 'ērts', 'mēness', 'sēne', 'bērēns', 'vērts', 'dēls', 'vējš', 'ķēde'],
  F: ['flauta', 'filma', 'fokuss', 'futbols', 'feja', 'forma', 'foto', 'februāris', 'frizieris', 'fabrika', 'festivāls', 'figūra'],
  G: ['galds', 'govs', 'gaisma', 'grāmata', 'gulbis', 'garša', 'oga', 'gurķis', 'gulta', 'glezna', 'gājiens', 'gabals'],
  Ģ: ['ģimene', 'ģitāra', 'ģērbtuve', 'eņģelis', 'zāģis', 'mēģināt', 'mēģinājums', 'ģeogrāfija', 'ģerbonis', 'ģenerālis', 'ģipsis', 'Ģirts'],
  H: ['hokejs', 'horizonts', 'halle', 'helikopters', 'hamburgers', 'himna', 'higiēna', 'humors', 'harmonija', 'hotdogs', 'hotelis', 'hokejists'],
  I: ['istaba', 'iela', 'ikri', 'ilknis', 'ilūzija', 'inženieris', 'ibiss', 'ieva', 'izloze', 'iepirkums', 'izbrauciens', 'izstāde'],
  Ī: ['īriss', 'īkšķis', 'īlens', 'īss', 'īsts', 'īrnieks', 'īpašums', 'īpatnis', 'īrēt', 'īstenība', 'dzīvīte', 'brīvība'],
  J: ['jūra', 'jumts', 'josta', 'jaunums', 'jaka', 'jautājums', 'jogurts', 'joks', 'jērs', 'jasmīns', 'jubileja', 'jahta'],
  K: ['kaķis', 'koks', 'kurpes', 'karote', 'kabata', 'krēsls', 'kumode', 'konfekte', 'kartupeļi', 'kaste', 'klase', 'krūze'],
  Ķ: ['ķirsis', 'ķivere', 'ķiploks', 'ķepa', 'ķemme', 'ķēde', 'ķirbis', 'ķīselis', 'šķēres', 'ķengurs', 'ķērpis', 'ķīlis'],
  L: ['lācis', 'lapa', 'lietus', 'lukturis', 'logs', 'ledus', 'laiva', 'lidojums', 'lapene', 'lācēns', 'loma', 'lukturītis'],
  Ļ: ['ļoti', 'ļaudis', 'ļipa', 'ceļš', 'zaļš', 'kļava', 'pļava', 'guļamistaba', 'guļ', 'ļauns', 'ļodzīgs', 'spļaut'],
  M: ['māja', 'mamma', 'maize', 'mašīna', 'mākonis', 'meitene', 'medus', 'mīkla', 'motors', 'mugura', 'mape', 'mūzika'],
  N: ['nazis', 'nams', 'nakts', 'nulle', 'niedre', 'nūja', 'namsaimnieks', 'nots', 'nūdeles', 'novembris', 'nianses', 'narcis'],
  Ņ: ['Ņina', 'ņemt', 'ņaudēt', 'ziņa', 'ziņas', 'riņķis', 'kaņepes', 'šķiņķis', 'līņāt', 'puņķis', 'ņirgt', 'ņirbēt'],
  O: ['ola', 'oga', 'okeāns', 'osis', 'olīva', 'orķestris', 'opera', 'omlete', 'oktobris', 'oranžs', 'odziņa', 'ota'],
  P: ['pīle', 'poga', 'pildspalva', 'puķe', 'pīrāgs', 'paklājs', 'pulkstenis', 'papīrs', 'pavasaris', 'pudele', 'pagalms', 'panda'],
  R: ['ritenis', 'roka', 'rīts', 'rudens', 'rieksts', 'roze', 'runa', 'runcis', 'rinda', 'rotaļa', 'radio', 'restorāns'],
  S: ['saule', 'soma', 'sniegs', 'siers', 'saldējums', 'skola', 'sirds', 'suns', 'sapnis', 'sala', 'svece', 'spēle'],
  Š: ['šalle', 'šūpoles', 'šokolāde', 'šķīvis', 'šampūns', 'šovs', 'šaurs', 'šeit', 'šņore', 'šļūtene', 'šuvēja', 'šifrēt'],
  T: ['tētis', 'tilts', 'tornis', 'tase', 'torte', 'taksis', 'telefons', 'traktors', 'tulpe', 'teātris', 'trauks', 'tīkls'],
  U: ['upe', 'uguns', 'uzvalks', 'urbis', 'uzkoda', 'uzmanība', 'gurķis', 'pudele', 'kumode', 'burkāns', 'pulkstenis', 'muzejs'],
  Ū: ['ūdens', 'ūpis', 'ūdra', 'ūsas', 'mūzika', 'krūze', 'būris', 'kūka', 'sūna', 'rūķis', 'pūce', 'dūmi'],
  V: ['vāvere', 'vilciens', 'vakars', 'vējš', 'varde', 'varavīksne', 'velosipēds', 'virtuve', 'vīnogas', 'vilks', 'vēstule', 'valoda'],
  Z: ['zivs', 'zieds', 'zeme', 'zebra', 'zupa', 'zābaki', 'zars', 'zelts', 'zīmulis', 'zvans', 'ziema', 'zīle'],
  Ž: ['žirafe', 'žogs', 'žurnāls', 'žurka', 'žagata', 'žāvēts', 'mežs', 'režģis', 'dažādi', 'dzelži', 'nežēlīgs', 'ažūrs']
}

function containsLetter(word, letter) {
  return word.toLocaleLowerCase('lv-LV').includes(letter.toLocaleLowerCase('lv-LV'))
}

function startsWithLetter(word, letter) {
  return word.toLocaleLowerCase('lv-LV').startsWith(letter.toLocaleLowerCase('lv-LV'))
}

function firstLetter(word) {
  return Array.from(word.toLocaleLowerCase('lv-LV'))[0]
}

const INVALID_WORDS = Object.entries(WORDS).flatMap(([letter, words]) =>
  words.filter((word) => !containsLetter(word, letter)).map((word) => ({ letter, word }))
)

if (INVALID_WORDS.length > 0) {
  throw new Error(`Nepareizi vārdi alfabēta datos: ${JSON.stringify(INVALID_WORDS)}`)
}

const MISSING_START_WORDS = Object.entries(WORDS)
  .filter(([letter, words]) => !words.some((word) => startsWithLetter(word, letter)))
  .map(([letter]) => letter)

if (MISSING_START_WORDS.length > 0) {
  throw new Error(`Nav atrasts neviens vārds, kas sākas ar burtu: ${MISSING_START_WORDS.join(', ')}`)
}

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)]
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5)
}

function randomIndex(max, current) {
  if (max <= 1) return 0
  if (current === undefined || current === null || current < 0) {
    return Math.floor(Math.random() * max)
  }

  let index = current
  while (index === current) {
    index = Math.floor(Math.random() * max)
  }
  return index
}

export default function App() {
  const [letterIndex, setLetterIndex] = useState(() => randomIndex(LETTERS.length))
  const [unicornStates, setUnicornStates] = useState(() => Array(10).fill('empty'))
  const [currentUnicornIndex, setCurrentUnicornIndex] = useState(0)

  const letter = LETTERS[letterIndex]
  const round = useMemo(() => {
    const validCorrectWords = WORDS[letter].filter((word) => startsWithLetter(word, letter))
    const correct = pickRandom(validCorrectWords)

    const usedInitialLetters = new Set([firstLetter(correct)])
    const wrongChoices = []

    const candidateLetters = shuffle(LETTERS.filter((value) => value !== letter))
    for (const wrongLetter of candidateLetters) {
      if (wrongChoices.length === 2) {
        break
      }

      const candidateWords = shuffle(WORDS[wrongLetter].filter((word) => startsWithLetter(word, wrongLetter)))
      const selected = candidateWords.find((word) => !usedInitialLetters.has(firstLetter(word)))
      if (!selected) {
        continue
      }

      wrongChoices.push(selected)
      usedInitialLetters.add(firstLetter(selected))
    }

    if (wrongChoices.length < 2) {
      const fallback = shuffle(
        Object.values(WORDS)
          .flat()
          .filter((word) => !usedInitialLetters.has(firstLetter(word)) && word !== correct)
      )

      for (const word of fallback) {
        if (wrongChoices.length === 2) {
          break
        }
        wrongChoices.push(word)
        usedInitialLetters.add(firstLetter(word))
      }
    }

    return {
      correct,
      options: shuffle([correct, ...wrongChoices])
    }
  }, [letter])

  function nextLetter() {
    setLetterIndex((prev) => randomIndex(LETTERS.length, prev))
  }

  function handleAnswer(word) {
    const isCorrect = word === round.correct

    if (currentUnicornIndex < unicornStates.length) {
      setUnicornStates((prev) => {
        const next = [...prev]
        next[currentUnicornIndex] = isCorrect ? 'correct' : 'wrong'
        return next
      })
      setCurrentUnicornIndex((prev) => Math.min(unicornStates.length, prev + 1))
    }

    if (word === round.correct) {
      nextLetter()
      return
    }

    nextLetter()
  }

  return (
    <main className="page">
      <section className="card">
        <p className="tag">Latviešu alfabēts</p>
        <h1>Atrodi vārdu, kas sākas ar burtu</h1>

        <div className="letter-wrap">
          <div className="letter" aria-label="Burts">
            {letter}
          </div>
          <p>Izvēlies pareizo vārdu no variantiem</p>
        </div>

        <div className="options" role="group" aria-label="Vārdu izvēle">
          {round.options.map((word) => (
            <button key={word} type="button" className="option" onClick={() => handleAnswer(word)}>
              {word}
            </button>
          ))}
        </div>

        <div className="footer">
          <div className="unicorns" aria-label="Vienradžu progress">
            {Array.from({ length: 10 }).map((_, index) => (
              <span key={index} className={`unicorn ${unicornStates[index]}`} aria-hidden="true">
                🦄
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
