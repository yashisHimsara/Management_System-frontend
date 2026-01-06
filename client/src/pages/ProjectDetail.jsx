import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { FaArrowLeft, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProjectCallback = useCallback(async () => {
        try {
            const res = await api.get(`/projects/${id}`);
            setProject(res.data);
        } catch (err) {
            console.error(err);
        }
    }, [id]);

    const fetchMatchesCallback = useCallback(async () => {
        try {
            const res = await api.get(`/projects/${id}/match`);
            setMatches(res.data);
        } catch (err) {
            console.error(err);
        }
    }, [id]);

    useEffect(() => {
        Promise.all([fetchProjectCallback(), fetchMatchesCallback()])
            .finally(() => setLoading(false));
    }, [fetchProjectCallback, fetchMatchesCallback]);

    const handleStatusChange = async (newStatus) => {
        try {
            await api.put(`/projects/${id}/status`, { status: newStatus });
            fetchProjectCallback();
        } catch (err) {
            alert('Error updating status');
        }
    };

    if (loading) return <div className="p-4">Loading...</div>;
    if (!project) return <div className="p-4">Project not found</div>;

    return (
        <div>
            <Link to="/projects" className="btn btn-secondary" style={{ marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaArrowLeft /> Back to Projects
            </Link>

            {/* Project Header */}
            <div className="card" style={{ marginBottom: '2rem' }}>
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="heading" style={{ marginBottom: '0.5rem' }}>{project.name}</h2>
                        <p className="text-secondary" style={{ marginBottom: '1rem' }}>{project.description}</p>
                        <div className="flex gap-4 text-sm">
                            <div><strong>Start:</strong> {new Date(project.start_date).toLocaleDateString()}</div>
                            <div><strong>End:</strong> {new Date(project.end_date).toLocaleDateString()}</div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className={`badge ${project.status === 'Active' ? 'badge-green' :
                                project.status === 'Completed' ? 'badge-blue' : 'badge-yellow'
                            }`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                            {project.status}
                        </span>
                        <div className="flex gap-1">
                            {['Planning', 'Active', 'Completed'].map(s => (
                                <button
                                    key={s}
                                    disabled={project.status === s}
                                    onClick={() => handleStatusChange(s)}
                                    className={`btn ${project.status === s ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', opacity: project.status === s ? 1 : 0.7 }}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: '1.5rem', borderTop: '1px solid #E5E7EB', paddingTop: '1rem' }}>
                    <h3 className="form-label" style={{ fontSize: '1rem' }}>Required Skills</h3>
                    {project.requirements && project.requirements.length > 0 ? (
                        <div className="flex gap-2 flex-wrap">
                            {project.requirements.map((req, idx) => (
                                <span key={idx} className="badge badge-gray" style={{ fontSize: '0.875rem' }}>
                                    {req.name} ({req.min_proficiency_level}+)
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-secondary text-sm">No specific requirements set.</p>
                    )}
                </div>
            </div>

            {/* Matching Section */}
            <h3 className="heading" style={{ fontSize: '1.25rem' }}>Suggested Personnel (Matches)</h3>
            <div className="grid gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {matches.map(person => (
                    <div key={person.id} className="card" style={{ borderTop: `4px solid ${getMatchColor(person.matchPercentage)}` }}>
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 style={{ fontWeight: 'bold' }}>{person.name}</h4>
                                <p className="text-secondary text-sm">{person.role}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: getMatchColor(person.matchPercentage) }}>
                                    {Math.round(person.matchPercentage)}%
                                </span>
                                <p className="text-secondary text-xs">Match</p>
                            </div>
                        </div>

                        <div style={{ marginTop: '1rem' }}>
                            <p className="text-sm flex items-center gap-1">
                                {person.matchPercentage === 100 ? (
                                    <><FaCheckCircle className="text-success" color="green" /> Perfect Match</>
                                ) : (
                                    <><FaExclamationCircle className="text-warning" color="orange" /> Partial Match</>
                                )}
                            </p>
                            <div style={{ marginTop: '0.5rem' }}>
                                <p className="text-xs text-secondary">
                                    Skills Matched: {person.matchedSkillsCount} / {person.totalRequired}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
                {matches.length === 0 && (
                    <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
                        <p className="text-secondary">No matching personnel found for the current requirements.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

function getMatchColor(percentage) {
    if (percentage === 100) return '#10B981'; // Green
    if (percentage >= 75) return '#3B82F6';   // Blue
    if (percentage >= 50) return '#F59E0B';   // Yellow
    return '#EF4444';                         // Red
}

export default ProjectDetail;
