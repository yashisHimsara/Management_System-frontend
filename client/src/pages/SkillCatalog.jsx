import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

function SkillCatalog() {
    const [skills, setSkills] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentSkill, setCurrentSkill] = useState(null);
    const [formData, setFormData] = useState({ name: '', category: '', description: '' });

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const res = await api.get('/skills');
            setSkills(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleOpenModal = (skill = null) => {
        if (skill) {
            setCurrentSkill(skill);
            setFormData({ name: skill.name, category: skill.category, description: skill.description });
        } else {
            setCurrentSkill(null);
            setFormData({ name: '', category: '', description: '' });
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/skills/${id}`);
            fetchSkills();
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentSkill) {
                await api.put(`/skills/${currentSkill.id}`, formData);
            } else {
                await api.post('/skills', formData);
            }
            setIsModalOpen(false);
            fetchSkills();
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving skill');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                <h2 className="heading" style={{ marginBottom: 0 }}>Skill Catalog</h2>
                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                    <FaPlus style={{ marginRight: '0.5rem' }} /> Add Skill
                </button>
            </div>

            <div className="card table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Skill Name</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {skills.map(s => (
                            <tr key={s.id}>
                                <td style={{ fontWeight: 500 }}>{s.name}</td>
                                <td>
                                    <span className="badge badge-blue">
                                        {s.category}
                                    </span>
                                </td>
                                <td className="text-secondary" style={{ maxWidth: '300px' }}>{s.description}</td>
                                <td>
                                    <div className="flex gap-2">
                                        <button className="btn btn-secondary" title="Edit" onClick={() => handleOpenModal(s)}>
                                            <FaEdit />
                                        </button>
                                        <button className="btn btn-danger" title="Delete" onClick={() => handleDelete(s.id)}>
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {skills.length === 0 && (
                            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No skills found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentSkill ? 'Edit Skill' : 'Add Skill'}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Skill Name</label>
                        <input className="form-input" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <input className="form-input" placeholder="e.g. Frontend, DB, Tool" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea className="form-input" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <div className="flex gap-2" style={{ marginTop: '1.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

export default SkillCatalog;
