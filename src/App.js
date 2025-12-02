import React, { Component } from 'react';
import './App.css';
import ClubInfo from './components/ClubInfo';
import ClubAchievements from './components/ClubAchievements';
import ClubSquad from './components/ClubSquad';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      clubs: [
        {
          id: 1,
          name: 'Реал Мадрид',
          city: 'Мадрид',
          founded: 1902,
          logo: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
          stadium: 'Сантьяго Бернабеу',
          achievements: {
            championsLeague: 14,
            laLiga: 35,
            copaDelRey: 19,
            worldCup: 8
          },
          squad: [
            { number: 1, name: 'Тібо Куртуа', position: 'Воротар' },
            { number: 4, name: 'Давід Алаба', position: 'Захисник' },
            { number: 8, name: 'Тоні Кроос', position: 'Півзахисник' },
            { number: 10, name: 'Лука Модріч', position: 'Півзахисник' },
            { number: 9, name: 'Карім Бензема', position: 'Нападник' }
          ]
        },
        {
          id: 2,
          name: 'Барселона',
          city: 'Барселона',
          founded: 1899,
          logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
          stadium: 'Камп Ноу',
          achievements: {
            championsLeague: 5,
            laLiga: 27,
            copaDelRey: 31,
            worldCup: 3
          },
          squad: [
            { number: 1, name: 'Марк-Андре тер Штеген', position: 'Воротар' },
            { number: 3, name: 'Жерар Піке', position: 'Захисник' },
            { number: 5, name: 'Серхіо Бускетс', position: 'Півзахисник' },
            { number: 8, name: 'Педрі', position: 'Півзахисник' },
            { number: 9, name: 'Роберт Левандовскі', position: 'Нападник' }
          ]
        },
        {
          id: 3,
          name: 'Манчестер Юнайтед',
          city: 'Манчестер',
          founded: 1878,
          logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',
          stadium: 'Олд Траффорд',
          achievements: {
            championsLeague: 3,
            premierLeague: 20,
            faCup: 12,
            worldCup: 1
          },
          squad: [
            { number: 1, name: 'Давід де Хеа', position: 'Воротар' },
            { number: 5, name: 'Гаррі Магуайр', position: 'Захисник' },
            { number: 8, name: 'Бруну Фернандеш', position: 'Півзахисник' },
            { number: 18, name: 'Каземіро', position: 'Півзахисник' },
            { number: 10, name: 'Маркус Рашфорд', position: 'Нападник' }
          ]
        }
      ],
      selectedClubId: 1
    };
  }

  componentDidMount() {
    console.log('App component mounted. Total clubs:', this.state.clubs.length);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.selectedClubId !== this.state.selectedClubId) {
      console.log('Selected club changed to:', this.state.selectedClubId);
    }
  }

  handleClubChange = (clubId) => {
    this.setState({ selectedClubId: clubId });
  };

  render() {
    const { clubs, selectedClubId } = this.state;
    const selectedClub = clubs.find(club => club.id === selectedClubId);

    return (
      <div className="App">
        <header className="App-header">
          <h1>⚽ Футбольні Клуби</h1>
        </header>

        <div className="club-selector">
          {clubs.map(club => (
            <button
              key={club.id}
              className={selectedClubId === club.id ? 'active' : ''}
              onClick={() => this.handleClubChange(club.id)}
            >
              {club.name}
            </button>
          ))}
        </div>

        <main className="App-main">
          <ClubInfo 
            name={selectedClub.name}
            city={selectedClub.city}
            founded={selectedClub.founded}
            logo={selectedClub.logo}
            stadium={selectedClub.stadium}
          />

          <ClubAchievements 
            achievements={selectedClub.achievements}
            clubName={selectedClub.name}
          />

          <ClubSquad 
            squad={selectedClub.squad}
            clubName={selectedClub.name}
          />
        </main>
      </div>
    );
  }
}

export default App;
