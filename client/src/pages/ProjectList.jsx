import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Modal from '../components/Modal';
import { FaPlus, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '', start_date: '', end_date: '', status: 'Planning' });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects');
            setProjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleOpenModal = () => {
        setFormData({ name: '', description: '', start_date: '', end_date: '', status: 'Planning' });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/projects', formData);
            setIsModalOpen(false);
            fetchProjects();
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating project');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'badge-green';
            case 'Completed': return 'badge-blue';
            default: return 'badge-yellow';
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                <h2 className="heading" style={{ marginBottom: 0 }}>Projects</h2>
                <button className="btn btn-primary" onClick={handleOpenModal}>
                    <FaPlus style={{ marginRight: '0.5rem' }} /> New Project
                </button>
            </div>

            <div className="card table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Project Name</th>
                            <th>Status</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map(p => (
                            <tr key={p.id}>
                                <td style={{ fontWeight: 500 }}>{p.name}</td>
                                <td>
                                    <span className={`badge ${getStatusColor(p.status)}`}>
                                        {p.status}
                                    </span>
                                </td>
                                <td>{p.start_date ? new Date(p.start_date).toLocaleDateString() : '-'}</td>
                                <td>{p.end_date ? new Date(p.end_date).toLocaleDateString() : '-'}</td>
                                <td>
                                    <Link to={`/projects/${p.id}`} className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', gap: '0.25rem' }}>
                                        View <FaExternalLinkAlt />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {projects.length === 0 && (
                            <tr><td colSpan="5" style={{ textAlign: 'center' }}>No projects found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create Project Modal */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Project">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Project Name</label>
                        <input className="form-input" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea className="form-input" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <div className="flex gap-4">
                        <div className="form-group" style={{ flex: 1 }}>
                            <label className="form-label">Start Date</label>
                            <input type="date" className="form-input" value={formData.start_date} onChange={e => setFormData({ ...formData, start_date: e.target.value })} />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label className="form-label">End Date</label>
                            <input type="date" className="form-input" value={formData.end_date} onChange={e => setFormData({ ...formData, end_date: e.target.value })} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select className="form-select" value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                            <option value="Planning">Planning</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <div className="flex gap-2" style={{ marginTop: '1.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Create Project</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}

export default ProjectList;
