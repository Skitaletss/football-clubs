import React, { Component } from 'react';

class ClubInfo extends Component {
  render() {
    const { name, city, founded, logo, stadium } = this.props;

    return (
      <div className="club-card">
        <h2>Інформація про клуб</h2>
        
        <div className="club-info-content">
          <img src={logo} alt={name} className="club-logo" />
          
          <div className="club-details">
            <p><strong>Назва:</strong> {name}</p>
            <p><strong>Місто:</strong> {city}</p>
            <p><strong>Рік заснування:</strong> {founded}</p>
            <p><strong>Стадіон:</strong> {stadium}</p>
          </div>
        </div>
      </div>
    );
  }
}

export default ClubInfo;
