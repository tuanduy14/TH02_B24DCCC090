import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';   // ✅ Thêm dòng này
import { Student } from './types';

const StudentList: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setStudents(response.data);
            } catch (err) {
                setError('Failed to fetch students');
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <h1>Student List</h1>
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        <Link to={`/students/${student.id}`}>{student.name}</Link> - {student.email}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default StudentList;
