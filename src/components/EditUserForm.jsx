import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateUser } from '../redux/userFeatures'; 
import './AddUserForm.css';

const EditUserForm = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { userId } = useParams();
    const existingUser = useSelector(state => 
        state.users.list.find(u => u.localId.toString() === userId.toString())
    );

    const [formData, setFormData] = useState({ 
        name: '', username: '', email: '', phone: '', website: '', companyName: '', catchPhrase: '', bs: '', street: '', suite: '', city: '', zipcode: '', lat: '', lng: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (existingUser) {
            setFormData({
                name: existingUser.name || '',
                username: existingUser.username || '',
                email: existingUser.email || '',
                phone: existingUser.phone || '',
                website: existingUser.website || '',
                
                companyName: existingUser.company?.name || '',
                catchPhrase: existingUser.company?.catchPhrase || '',
                bs: existingUser.company?.bs || '',

                street: existingUser.address?.street || '',
                suite: existingUser.address?.suite || '',
                city: existingUser.address?.city || '',
                zipcode: existingUser.address?.zipcode || '',
                lat: existingUser.address?.geo?.lat || '',
                lng: existingUser.address?.geo?.lng || '',
            });
        }
    }, [existingUser]);

    if (!existingUser) {
        return <div className="user-detail-not-found">User Not Found.</div>;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        let formErrors = {};
        if (!formData.name.trim()) formErrors.name = 'Name is required.';
        if (!formData.username.trim()) formErrors.username = 'Username is required.';
        if (!formData.email.trim()) {
            formErrors.email = 'Email is required.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            formErrors.email = 'Email address is invalid.';
        }
        if (!formData.companyName.trim()) formErrors.companyName = 'Company Name is required.';
        if (!formData.city.trim()) formErrors.city = 'City is required.';
        if (!formData.street.trim()) formErrors.street = 'Street is required.';
        
        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            const updates = {
                name: formData.name,
                username: formData.username,
                email: formData.email,
                phone: formData.phone,
                website: formData.website,
                
                company: { 
                    name: formData.companyName,
                    catchPhrase: formData.catchPhrase,
                    bs: formData.bs,
                },
                address: { 
                    street: formData.street, 
                    suite: formData.suite, 
                    city: formData.city, 
                    zipcode: formData.zipcode,
                    geo: { 
                        lat: formData.lat, 
                        lng: formData.lng,
                    } 
                },
            };

            dispatch(updateUser({ localId: userId, updates }));
            navigate('/');
        }
    };

    return (
        <div className="add-user-form-container">
            <h2>Edit User: {existingUser.name}</h2>
            <form onSubmit={handleSubmit} className="user-form">
                
                <h3>User Info</h3>
                <div className="form-group">
                <label htmlFor="name">Name*</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className={errors.name ? 'input-error' : ''} />
                {errors.name && <p className="error-message">{errors.name}</p>}
                </div>
                <div className="form-group">
                <label htmlFor="username">Username*</label>
                <input type="text" name="username" id="username" value={formData.username} onChange={handleChange} className={errors.username ? 'input-error' : ''} />
                {errors.username && <p className="error-message">{errors.username}</p>}
                </div>
                <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className={errors.email ? 'input-error' : ''} />
                {errors.email && <p className="error-message">{errors.email}</p>}
                </div>
                <div className="form-group">
                <label htmlFor="phone">Phone (Optional)</label>
                <input type="text" name="phone" id="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                <label htmlFor="website">Website (Optional)</label>
                <input type="text" name="website" id="website" value={formData.website} onChange={handleChange} />
                </div>

                <h3>Address Details</h3>
                <div className="form-group">
                <label htmlFor="street">Street*</label>
                <input type="text" name="street" id="street" value={formData.street} onChange={handleChange} className={errors.street ? 'input-error' : ''} />
                {errors.street && <p className="error-message">{errors.street}</p>}
                </div>
                <div className="form-group">
                <label htmlFor="suite">Suite (Optional)</label>
                <input type="text" name="suite" id="suite" value={formData.suite} onChange={handleChange} />
                </div>
                <div className="form-group">
                <label htmlFor="city">City*</label>
                <input type="text" name="city" id="city" value={formData.city} onChange={handleChange} className={errors.city ? 'input-error' : ''} />
                {errors.city && <p className="error-message">{errors.city}</p>}
                </div>
                <div className="form-group">
                <label htmlFor="zipcode">Zipcode (Optional)</label>
                <input type="text" name="zipcode" id="zipcode" value={formData.zipcode} onChange={handleChange} />
                </div>

                <h4>Geo Coordinates (Optional)</h4>
                <div className="form-group-inline">
                    <div className="form-group">
                    <label htmlFor="lat">Lat</label>
                    <input type="text" name="lat" id="lat" value={formData.lat} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                    <label htmlFor="lng">Lng</label>
                    <input type="text" name="lng" id="lng" value={formData.lng} onChange={handleChange} />
                    </div>
                </div>

                <h3>Company Details</h3>
                <div className="form-group">
                <label htmlFor="companyName">Company Name*</label>
                <input type="text" name="companyName" id="companyName" value={formData.companyName} onChange={handleChange} className={errors.companyName ? 'input-error' : ''} />
                {errors.companyName && <p className="error-message">{errors.companyName}</p>}
                </div>
                <div className="form-group">
                <label htmlFor="catchPhrase">Catchphrase (Optional)</label>
                <input type="text" name="catchPhrase" id="catchPhrase" value={formData.catchPhrase} onChange={handleChange} />
                </div>
                <div className="form-group">
                <label htmlFor="bs">BS (Optional)</label>
                <input type="text" name="bs" id="bs" value={formData.bs} onChange={handleChange} />
                </div>
                
                <button type="submit" className="submit-btn">
                Save Changes
                </button>
            </form>
        </div>
    );
};

export default EditUserForm;