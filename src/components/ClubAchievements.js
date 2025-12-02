import React, { Component } from 'react';

class ClubAchievements extends Component {
  render() {
    const { achievements, clubName } = this.props;

    return (
      <div className="club-card">
        <h2>Досягнення клубу {clubName}</h2>
        
        <div className="achievements-grid">
          <div className="achievement-item">
            <span className="trophy">🏆</span>
            <p className="achievement-name">Ліга Чемпіонів</p>
            <p className="achievement-count">{achievements.championsLeague}</p>
          </div>

          <div className="achievement-item">
            <span className="trophy">🥇</span>
            <p className="achievement-name">Національна Ліга</p>
            <p className="achievement-count">
              {achievements.laLiga || achievements.premierLeague}
            </p>
          </div>

          <div className="achievement-item">
            <span className="trophy">🏅</span>
            <p className="achievement-name">Національний Кубок</p>
            <p className="achievement-count">
              {achievements.copaDelRey || achievements.faCup}
            </p>
          </div>

          <div className="achievement-item">
            <span className="trophy">🌍</span>
            <p className="achievement-name">Клубний ЧС</p>
            <p className="achievement-count">{achievements.worldCup}</p>
          </div>
        </div>
      </div>
    );
  }
}

export default ClubAchievements;
