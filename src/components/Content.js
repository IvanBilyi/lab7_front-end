import React from 'react';

class Content extends React.Component {
  
  // 1. Ініціалізація стану (state) для Завдання 1 з Лаб. №4
  constructor(props) {
    super(props);
    this.state = {
      isElement5Toggled: false, // Стан для 5-го елемента (список хобі)
      isElement6Toggled: false  // Стан для 6-го елемента (заголовок книг)
    };
  }

  // 2. Обробник кліків, які змінюють стан
  toggleElement5 = () => {
    // setState оновлює стан і викликає повторний рендер
    this.setState(prevState => ({
      isElement5Toggled: !prevState.isElement5Toggled
    }));
  }

  toggleElement6 = () => {
    this.setState(prevState => ({
      isElement6Toggled: !prevState.isElement6Toggled
    }));
  }

  // 3. Метод render() повертає JSX
  render() {
    // Динамічно призначає класи на основі стану
    const element5Class = this.state.isElement5Toggled ? 'toggled-style-1' : '';
    const element6Class = this.state.isElement6Toggled ? 'toggled-style-2' : '';

    return (
      <main>
        {/* Інформація з Лабораторної №1 */}
        <p>Дата народження: 28.11.2005 року. Місце народження: м. Нікополь, Дніпропетровська обл., Україна.</p>
        <p>Освіта: «Спеціалізована природничо-математична школа №26 м. Нікополя, фізико-математичний напрям, закінчена у 2023 р. Навчаюся у Національному технічному університеті України «Київський політехнічний інститут імені Ігоря Сікорського», м. Київ, факультет інформатики та обчислювальної техніки(продовжую навчання).»</p>

        <h3>Мої хобі:</h3>
        {/* Елемент №5: Додаю onClick та динамічний клас
          (Реалізація завдання 1 з Лаб. №4)
        */}
        <ul 
          className={element5Class} 
          onClick={this.toggleElement5} 
          style={{ cursor: 'pointer' }}
        >
          <li>Написання невеликих ігор на Unity</li>
          <li>Прослуховування музики і гра на музичних інструментах</li>
          <li>Спорт</li>
        </ul>

        {/* Елемент №6: Додаю onClick та динамічний клас
          (Реалізація завдання 1 з Лаб. №4)
        */}
        <h3 
          className={element6Class} 
          onClick={this.toggleElement6} 
          style={{ cursor: 'pointer' }}
        >
          Улюблені книги / фільми
        </h3>
        <ol>
          <li>Хто йде? ( англ. Who Goes There?) - Джон Вуд Кемпбелл (книга)</li>
          <li>"Inception" (Початок) — реж. Крістофер Нолан (фільм)</li>
          <li>"The Thing - 1982" (Дещо / Щось) — реж. Джон Карпентер (фільм)</li>
        </ol>

        <p>Київ — моє улюблене місто; я ціную в ньому поєднання історії та сучасності, мальовничі набережні Дніпра та велику культурну кількість заходів. Тут я відчуваю наснагу для творчості й зручність для навчання..</p>
      </main>
    );
  }
}

export default Content;