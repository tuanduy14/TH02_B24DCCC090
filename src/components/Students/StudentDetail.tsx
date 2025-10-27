import React from 'react';
import { useParams } from 'react-router-dom';
import { Student } from './types';

const StudentDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [student, setStudent] = React.useState<Student | null>(null);

    React.useEffect(() => {
        const fetchStudentDetail = async () => {
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
            const data = await response.json();
            setStudent(data);
        };

        fetchStudentDetail();
    }, [id]);

    if (!student) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Student Detail</h2>
            <p><strong>Name:</strong> {student.name}</p>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Phone:</strong> {student.phone}</p>
            <p><strong>Website:</strong> {student.website}</p>
        </div>
    );
};

export default StudentDetail;