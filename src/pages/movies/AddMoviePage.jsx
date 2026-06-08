import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { useMovies } from "../../context/MovieContext";

const AddMoviePage = () => {
  const navigate = useNavigate();
  const { addMovie } = useMovies();
  const [form, setForm] = useState({
    title: "",
    genre: "",
    description: "",
    year: "",
    image: "",
    rating: "",
    category: "Tamil",
  });

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    addMovie({
      ...form,
      image: form.image || `https://picsum.photos/seed/${form.title}/640/900`,
    });
    navigate("/movies");
  };

  return (
    <MainLayout>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Admin Only</p>
          <h1>Add Movie</h1>
        </div>
      </div>
      <form className="panel form-grid" onSubmit={handleSubmit}>
        <label>Movie Name<input required value={form.title} onChange={(event) => updateField("title", event.target.value)} /></label>
        <label>Genre<input required value={form.genre} onChange={(event) => updateField("genre", event.target.value)} /></label>
        <label>Release Year<input required type="number" value={form.year} onChange={(event) => updateField("year", event.target.value)} /></label>
        <label>Rating<input required min="0" max="10" step="0.1" type="number" value={form.rating} onChange={(event) => updateField("rating", event.target.value)} /></label>
        <label>Category<select value={form.category} onChange={(event) => updateField("category", event.target.value)}><option>Tamil</option><option>English</option><option>Custom</option></select></label>
        <label>Image URL<input value={form.image} onChange={(event) => updateField("image", event.target.value)} /></label>
        <label className="full-span">Description<textarea required value={form.description} onChange={(event) => updateField("description", event.target.value)} /></label>
        <button className="primary-action" type="submit">Save Movie</button>
      </form>
    </MainLayout>
  );
};

export default AddMoviePage;
