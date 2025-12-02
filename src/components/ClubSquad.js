import React, { Component } from 'react';

class ClubSquad extends Component {
  render() {
    const { squad, clubName } = this.props;

    return (
      <div className="club-card">
        <h2>Склад команди {clubName}</h2>
        
        <table className="squad-table">
          <thead>
            <tr>
              <th>№</th>
              <th>Гравець</th>
              <th>Позиція</th>
            </tr>
          </thead>
          <tbody>
            {squad.map((player, index) => (
              <tr key={index}>
                <td>{player.number}</td>
                <td>{player.name}</td>
                <td>{player.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default ClubSquad;
