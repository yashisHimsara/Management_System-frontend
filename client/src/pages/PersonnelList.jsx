import { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import { FaPlus, FaEdit, FaTrash, FaTools } from 'react-icons/fa';

function PersonnelList() {
    const [personnel, setPersonnel] = useState([]);
    const [skills, setSkills] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', role: '', experience_level: 'Junior' });
    const [skillData, setSkillData] = useState({ skillId: '', proficiencyLevel: 'Beginner' });

    useEffect(() => {
        fetchPersonnel();
        fetchSkills();
    }, []);

    const fetchPersonnel = async () => {
        try {
            const res = await api.get('/personnel');
            setPersonnel(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchSkills = async () => {
        try {
            const res = await api.get('/skills');
            setSkills(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleOpenModal = (user = null) => {
        if (user) {
            setCurrentUser(user);
            setFormData({ name: user.name, email: user.email, role: user.role, experience_level: user.experience_level });
        } else {
            setCurrentUser(null);
            setFormData({ name: '', email: '', role: '', experience_level: 'Junior' });
        }
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/personnel/${id}`);
            fetchPersonnel();
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (currentUser) {
                await api.put(`/personnel/${currentUser.id}`, formData);
            } else {
                await api.post('/personnel', formData);
            }
            setIsModalOpen(false);
            fetchPersonnel();
        } catch (err) {
            alert(err.response?.data?.message || 'Error saving personnel');
        }
    };

    const handleOpenSkillModal = (user) => {
        setCurrentUser(user);
        setSkillData({ skillId: '', proficiencyLevel: 'Beginner' });
        setIsSkillModalOpen(true);
    };

    const handleSkillSubmit = async (e) => {
        e.preventDefault();
        try {
            if (!skillData.skillId) return alert('Select a skill');
            await api.post(`/skills/assign/${currentUser.id}`, {
                skillId: skillData.skillId,
                proficiencyLevel: skillData.proficiencyLevel
            });
            alert('Skill Assigned!');
            setIsSkillModalOpen(false);
        } catch (err) {
            alert('Error assigning skill');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                <h2 className="heading" style={{ marginBottom: 0 }}>Personnel Management</h2>
                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                    <FaPlus style={{ marginRight: '0.5rem' }} /> Add Personnel
                </button>
            </div>

            <div className="card table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Experience</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {personnel.map(p => (
                            <tr key={p.id}>
                                <td style={{ fontWeight: 500 }}>{p.name}</td>
                                <td>{p.role}</td>
                                <td>
                                    <span className={`badge ${p.experience_level === 'Senior' ? 'badge-blue' :
                                            p.experience_level === 'Mid-Level' ? 'badge-green' : 'badge-gray'
                                        }`}>
                                        {p.experience_level}
                                    </span>
                                </td>
                                <td className="text-secondary">{p.email}</td>
                                <td>
                                    <div className="flex gap-2">
                                        <button className="btn btn-secondary" title="Edit" onClick={() => handleOpenModal(p)}>
                                            <FaEdit />
                                        </button>
                                        <button className="btn btn-secondary" title="Assign Skill" onClick={() => handleOpenSkillModal(p)}>
                                            <FaTools />
                                        </button>
                                        <button className="btn btn-danger" title="Delete" onClick={() => handleDelete(p.id)}>
                                            <FaTrash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {personnel.length === 0 && (
                            <tr><td colSpan="5" style={{ textAlign: 'center' }}>No personnel found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create/Edit Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={currentUser ? 'Edit Personnel' : 'Add Personnel'}>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Name</label>
                        <input className="form-input" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-input" type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Role</label>
                        <input className="form-input" required value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Experience Level</label>
                        <select className="form-select" value={formData.experience_level} onChange={e => setFormData({ ...formData, experience_level: e.target.value })}>
                            <option value="Junior">Junior</option>
                            <option value="Mid-Level">Mid-Level</option>
                            <option value="Senior">Senior</option>
                        </select>
                    </div>
                    <div className="flex gap-2" style={{ marginTop: '1.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>

            {/* Assign Skill Modal */}
            <Modal isOpen={isSkillModalOpen} onClose={() => setIsSkillModalOpen(false)} title={`Assign Skill to ${currentUser?.name}`}>
                <form onSubmit={handleSkillSubmit}>
                    <div className="form-group">
                        <label className="form-label">Skill</label>
                        <select className="form-select" required value={skillData.skillId} onChange={e => setSkillData({ ...skillData, skillId: e.target.value })}>
                            <option value="">Select a skill...</option>
                            {skills.map(s => (
                                <option key={s.id} value={s.id}>{s.name} ({s.category})</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Proficiency Level</label>
                        <select className="form-select" value={skillData.proficiencyLevel} onChange={e => setSkillData({ ...skillData, proficiencyLevel: e.target.value })}>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Expert">Expert</option>
                        </select>
                    </div>
                    <div className="flex gap-2" style={{ marginTop: '1.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Assign</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setIsSkillModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

export default PersonnelList;
