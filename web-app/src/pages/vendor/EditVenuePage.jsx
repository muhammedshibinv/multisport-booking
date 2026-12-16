import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import venueService from '../../services/venueService';

const FIELDS = [['name', 'Venue Name'], ['city', 'City'], ['address', 'Address'],
  ['description', 'Description'], ['price_per_hour', 'Price per hour']];

const EditVenuePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);

  useEffect(() => {
    // vendor list is used because /details only returns approved venues
    venueService.getVendorVenues().then((res) => {
      const found = res.success && res.data.find((v) => String(v.id) === id);
      if (found) setVenue(found);
      else { toast.error(res.message || 'Venue not found'); navigate('/vendor/venues'); }
    });
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await venueService.updateVenue(id, venue);
    if (!res.success) return toast.error(res.message);
    toast.success('Venue updated!');
    navigate('/vendor/venues');
  };

  if (!venue) return <div className="container py-5">Loading...</div>;

  return (
    <div className="container py-5">
      <h2>Edit Venue</h2>
      <form onSubmit={handleSubmit} className="mt-4">
        {FIELDS.map(([key, label]) => (
          <div className="mb-3" key={key}>
            <label className="form-label">{label}</label>
            <input className="form-control" required={key !== 'description'}
              type={key === 'price_per_hour' ? 'number' : 'text'}
              value={venue[key] ?? ''}
              onChange={(e) => setVenue({ ...venue, [key]: e.target.value })} />
          </div>
        ))}
        <button type="submit" className="btn btn-primary">Update Venue</button>
      </form>
    </div>
  );
};

export default EditVenuePage;
