import React, { useState } from 'react';

const AddMovie = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.posterURL || !formData.rating) return;

    onAddMovie({
      ...formData,
      rating: parseFloat(formData.rating)
    });

    setFormData({
      title: '',
      description: '',
      posterURL: '',
      rating: ''
    });
  };

  return (
    <form className="glass-panel controls-section add-movie-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Title</label>
        <input required type="text" name="title" className="glass-input" value={formData.title} onChange={handleChange} placeholder="Movie Title" />
      </div>
      <div className="input-group">
        <label>Poster URL</label>
        <input required type="url" name="posterURL" className="glass-input" value={formData.posterURL} onChange={handleChange} placeholder="https://..." />
      </div>
      <div className="input-group">
        <label>Rating</label>
        <input required type="number" name="rating" className="glass-input" value={formData.rating} onChange={handleChange} placeholder="0 - 10" min="0" max="10" step="0.1" />
      </div>
      <div className="input-group form-full-width">
        <label>Description</label>
        <textarea required name="description" className="glass-input" value={formData.description} onChange={handleChange} placeholder="Brief synopsis..." rows="3"></textarea>
      </div>
      <div className="input-group form-full-width" style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <button type="submit" className="glass-button">Add Movie</button>
      </div>
    </form>
  );
};

export default AddMovie;
