import React, { useState } from 'react';
import './App.css';

type OnboardingSlide = {
  title: string;
  text: string;
  buttonLabel: string;
};

const onboardingSlides: OnboardingSlide[] = [
  {
    title: 'Пространство женщин для женщин',
    text: 'Это приложение помогает женщинам найти женщину для совместной жизни, отношений или поддержки. Здесь важно, чтобы тебе было спокойно, безопасно и по‑настоящему рядом.​',
    buttonLabel: 'Хочу узнать больше',
  },
  {
    title: 'Жить спокойно — не роскошь',
    text: 'Устала тянуть быт, решения и эмоции одна? Здесь можно найти женщину, с которой делишь дом, заботу и планы. Вместе легче чувствовать опору и не растворяться в одиночестве.​',
    buttonLabel: 'Хочу так жить',
  },
  {
    title: 'Бостонский брак — про опору',
    text: 'Бостонский брак и другие форматы совместной жизни между женщинами — это способ почувствовать опору, разделить ответственность и сохранить себя. Быть рядом и при этом не терять свою независимость. Иногда это про романтические отношения, иногда — про партнёрство без романтики, но всегда — про две женщины, которые выбирают быть вместе.​',
    buttonLabel: 'Понятно',
  },
  {
    title: 'Для женщин, которым важно спокойно',
    text: 'Для тех, кому важны безопасность, уважение и личные границы. Для тех, кто хочет рядом женщину, с которой можно делить и быт, и эмоции, не притворяясь сильной всё время. Для тех, кто выбирает не «быть удобной», а жить честно с собой.​',
    buttonLabel: 'Похоже на меня',
  },
  {
    title: 'Здесь тебя видят и слышат',
    text: 'Здесь женщины, которые тоже ищут своё спокойное «вместе». Можно пробовать, сомневаться, менять формат — бостонский брак, отношения или просто поддержка. Важно одно: уважение к себе и друг к другу.​',
    buttonLabel: 'Хочу быть частью',
  },
  {
    title: 'Безопасность — не опция, а база',
    text: 'Мы принимаем только девушек, проверяем профили через селфи и внимательно относимся к жалобам. Если кто‑то нарушает границы или ведёт себя агрессивно, такой человек здесь не остаётся. Ты имеешь право чувствовать себя в безопасности.​',
    buttonLabel: 'Понимаю',
  },
  {
    title: 'Как всё устроено',
    text: 'Ты заполняешь анкету: рассказываешь о себе, быте, планах, границах и формате, который ищешь. Отмечаешь, что тебе важно: совместная аренда, переезд, ребёнок, просто опора. Приложение показывает анкеты женщин, с которыми могут совпасть ожидания.​',
    buttonLabel: 'Дальше',
  },
  {
    title: 'Что ждёт тебя внутри',
    text: 'Ты создаёшь профиль, выбираешь свои цели: бостонский брак, отношения или поддерживающее общение. Смотришь анкеты других женщин, свайпаешь, и когда вы выбираете друг друга — начинаете общаться в безопасном чате внутри приложения.​',
    buttonLabel: 'Звучит хорошо',
  },
  {
    title: 'Пусть тебя будет видно',
    text: 'Здесь можно показывать себя настоящей: в фото, словах, выборе формата. Не нужно быть идеальной. Важно, чтобы тебе было комфортно и чтобы рядом были женщины, которые уважают твои границы.​',
    buttonLabel: 'Создать профиль',
  },
];

const lifestyleTags = [
  'Интровертка',
  'Экстравертка',
  'Амбивертка',
  'Домоседка',
  'Люблю движ и встречи',
  'Ночная сова',
  'Ранняя пташка',
  'Работаю в офисе',
  'Работаю удалённо',
  'Свободный график',
  'Учусь',
];

const homeTags = [
  'Люблю готовить',
  'Не люблю готовить',
  'Люблю порядок',
  'Творческий беспорядок ок',
  'Люблю гостей дома',
  'Предпочитаю тихий дом',
  'Разделяем обязанности',
  'Нужен личный уголок',
];

const kidsTags = [
  'Детей нет',
  'Есть ребёнок, живёт со мной',
  'Есть ребёнок, живёт не со мной',
  'Хочу ребёнка',
  'Не планирую детей',
  'Открыта к совместному родительству',
];

const petsTags = [
  'Есть кот',
  'Есть собака',
  'Есть другие питомцы',
  'Хочу питомца',
  'Нет питомцев',
  'Аллергия на животных',
  'Аллергия на дым',
  'Аллергия на пыльцу',
];

const habitsTags = [
  'Не курю',
  'Курю',
  'Редко пью алкоголь',
  'Не пью алкоголь',
  'Люблю спорт',
  'Спорт по настроению',
  'Практикую заботу о психическом здоровье',
];

const valuesTags = [
  'Важна эмоциональная близость',
  'Важен личный простор',
  'Уважаю границы',
  'Важен честный диалог',
  'Финансовая самостоятельность важна',
  'Готова делить расходы',
  'Важна поддержка в карьере',
  'Важна поддержка в учёбе',
  'Хочу расти вместе',
];

const communityTags = [
  'Феминистка',
  'ЛГБТК+ комьюнити близко',
  'Активистка / волонтёрка',
  'Интерес к терапии/саморазвитию',
  'Люблю обсуждать смыслы',
  'Предпочитаю лёгкие темы',
];

type Step = number | 'form';

function App() {
  const [step, setStep] = useState<Step>(0);
  const [goal, setGoal] = useState<'boston' | 'relationship' | 'support' | null>(null);
  const [about, setAbout] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const goNext = () => {
    if (typeof step === 'number') {
      if (step < onboardingSlides.length - 1) {
        setStep(step + 1);
      } else {
        setStep('form');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь позже будет отправка данных в бекенд
    console.log('Профиль (черновик):', {
      goal,
      about,
      selectedTags,
    });
    alert('Черновой профиль сохранён локально (пока без сервера).');
  };

  if (typeof step === 'number') {
    const slide = onboardingSlides[step];
    return (
      <div className="app">
        <header className="app-header">
          <h1>Boston Marriage</h1>
          <p>Пространство женщин для женщин.</p>
        </header>

        <main className="app-main">
          <div className="card">
            <h2>{slide.title}</h2>
            <p className="onboarding-text">{slide.text}</p>
          </div>

          <div className="onboarding-progress">
            {onboardingSlides.map((_, index) => (
              <span
                key={index}
                className={
                  'onboarding-dot' + (index === step ? ' onboarding-dot--active' : '')
                }
              />
            ))}
          </div>

          <button className="primary-button" onClick={goNext}>
            {slide.buttonLabel}
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Создание профиля</h1>
        <p>Пусть тебя будет видно — безопасно и по‑настоящему.</p>
      </header>

      <main className="app-main">
        <form className="form" onSubmit={handleSubmit}>
          <section className="card">
            <h2>Пусть тебя будет видно</h2>
            <p>
              Загрузи фото, на котором тебе комфортно и хорошо видно лицо. Здесь важно,
              чтобы тебе было безопасно показывать себя такой, какая ты есть.​
            </p>
            <button
              type="button"
              className="secondary-button"
              onClick={() => alert('Загрузку фото добавим на следующем шаге.')}
            >
              Загрузить позже
            </button>
          </section>

          <section className="card">
            <h2>Скажи честно, чего ищешь</h2>
            <div className="goal-options">
              <label className={'goal-option' + (goal === 'boston' ? ' goal-option--active' : '')}>
                <input
                  type="radio"
                  name="goal"
                  value="boston"
                  checked={goal === 'boston'}
                  onChange={() => setGoal('boston')}
                />
                <div>
                  <div className="goal-title">🏠 Бостонский брак</div>
                  <div className="goal-text">
                    Хочу жить с женщиной, делить быт, опору и ответственность.
                  </div>
                </div>
              </label>

              <label
                className={
                  'goal-option' + (goal === 'relationship' ? ' goal-option--active' : '')
                }
              >
                <input
                  type="radio"
                  name="goal"
                  value="relationship"
                  checked={goal === 'relationship'}
                  onChange={() => setGoal('relationship')}
                />
                <div>
                  <div className="goal-title">💕 Отношения</div>
                  <div className="goal-text">
                    Хочу близких отношений с женщиной, где есть чувства, безопасность и
                    уважение границ.
                  </div>
                </div>
              </label>

              <label
                className={
                  'goal-option' + (goal === 'support' ? ' goal-option--active' : '')
                }
              >
                <input
                  type="radio"
                  name="goal"
                  value="support"
                  checked={goal === 'support'}
                  onChange={() => setGoal('support')}
                />
                <div>
                  <div className="goal-title">👭 Поддерживающее общение</div>
                  <div className="goal-text">
                    Важно иметь рядом женщину, с которой можно говорить честно, даже если
                    пока без совместного проживания.​
                  </div>
                </div>
              </label>
            </div>
          </section>

          <section className="card">
            <h2>Немного о тебе</h2>
            <p className="hint">
              Напиши пару фраз о себе и о том, какой хочешь видеть совместную жизнь. Здесь
              не нужно казаться удобной — важно, чтобы тебя увидели настоящую.​
            </p>
            <textarea
              className="textarea"
              rows={4}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              placeholder="Например: живу в СПб, люблю спокойные вечера дома, хочу делить быт и планы..."
            />
          </section>

          <section className="card">
            <h3>Образ жизни</h3>
            <div className="tags">
              {lifestyleTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Быт и дом</h3>
            <div className="tags">
              {homeTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Дети и родительство</h3>
            <div className="tags">
              {kidsTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Питомцы и аллергии</h3>
            <div className="tags">
              {petsTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Привычки и здоровье</h3>
            <div className="tags">
              {habitsTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Ценности и опора</h3>
            <div className="tags">
              {valuesTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="card">
            <h3>Сообщество и взгляд на мир</h3>
            <div className="tags">
              {communityTags.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  className={
                    'tag' + (selectedTags.includes(tag) ? ' tag--selected' : '')
                  }
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <button type="submit" className="primary-button">
            Сохранить черновик профиля
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;
