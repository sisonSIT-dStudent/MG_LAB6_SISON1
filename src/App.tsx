import React, { useState, useRef} from "react";
import type { FormEvent } from 'react';
import { Container, Form, Row, Col, Button, Card, Table } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

interface BookRequest {
  studentName: string;
  studentId: string;
  bookTitle: string;
  author: string;
  reason: string;
}

const App: React.FC = () => {
  const [studentName, setStudentName] = useState<string>("");
  const [studentId, setStudentId] = useState<string>("");
  const [bookTitle, setBookTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [requestList, setRequestList] = useState<BookRequest[]>([]);


  const nameRef = useRef<HTMLInputElement>(null);
  const idRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);

  const handleControlledSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentName || !studentId || !bookTitle || !author || !reason) {
      alert("Fields cannot be empty!");
      return;
    }
    const data: BookRequest = { studentName, studentId, bookTitle, author, reason };
    setRequestList([...requestList, data]); 
    
    setStudentName(""); setStudentId(""); setBookTitle(""); setAuthor(""); setReason("");
  };

  const handleUncontrolledSubmit = (e: FormEvent) => {
    e.preventDefault();
    const data = {
      name: nameRef.current?.value,
      id: idRef.current?.value,
      title: titleRef.current?.value,
      author: authorRef.current?.value,
      reason: reasonRef.current?.value,
    };
    if (!data.name || !data.id || !data.title || !data.author || !data.reason) {
      alert("Uncontrolled Form: Please fill all fields");
    } else {
      console.log("Uncontrolled Data:", data); 
    }
  };

  return (
    <div data-bs-theme="dark" className="bg-dark text-white min-vh-100">
      <Container className="py-5">
        <h1 className="text-center mb-5">Library Book Request</h1>

        <Card className="p-4 mb-5 shadow-sm border-secondary">
          <h2 className="mb-4">Controlled Form</h2>
          <Form onSubmit={handleControlledSubmit}>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Student Name</Form.Label>
              <Col sm={10}>
                <Form.Control placeholder="Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
              </Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Student ID</Form.Label>
              <Col sm={10}>
                <Form.Control placeholder="ID" value={studentId} onChange={(e) => setStudentId(e.target.value)} />
              </Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Book Title</Form.Label>
              <Col sm={10}>
                <Form.Control placeholder="Book" value={bookTitle} onChange={(e) => setBookTitle(e.target.value)} />
              </Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Author</Form.Label>
              <Col sm={10}>
                <Form.Control placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
              </Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Reason</Form.Label>
              <Col sm={10}>
                <Form.Control as="textarea" rows={2} placeholder="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />
              </Col>
            </Form.Group>

            <Form.Group as={Row}>
              <Col sm={{ span: 10, offset: 2 }}>
                <Button type="submit" variant="primary">Submit (Controlled)</Button>
              </Col>
            </Form.Group>
          </Form>

          
          {requestList.length > 0 && (
            <div className="mt-5">
              <h3>Submitted Requests</h3>
              <Table striped bordered hover variant="dark" responsive className="mt-3">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>ID</th>
                    <th>Book Title</th>
                    <th>Author</th>
                    <th>Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {requestList.map((item, index) => (
                    <tr key={index}>
                      <td>{item.studentName}</td>
                      <td>{item.studentId}</td>
                      <td>{item.bookTitle}</td>
                      <td>{item.author}</td>
                      <td>{item.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card>

        <hr className="my-5 border-secondary" />

        <section className="px-3">
          <h2 className="mb-4">Uncontrolled Form</h2>
          <Form onSubmit={handleUncontrolledSubmit}>
            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Name</Form.Label>
              <Col sm={10}><Form.Control ref={nameRef} placeholder="Name" /></Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>ID</Form.Label>
              <Col sm={10}><Form.Control ref={idRef} placeholder="ID" /></Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Book</Form.Label>
              <Col sm={10}><Form.Control ref={titleRef} placeholder="Book Title" /></Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Author</Form.Label>
              <Col sm={10}><Form.Control ref={authorRef} placeholder="Author" /></Col>
            </Form.Group>

            <Form.Group as={Row} className="mb-3">
              <Form.Label column sm={2}>Reason</Form.Label>
              <Col sm={10}><Form.Control as="textarea" rows={2} ref={reasonRef} placeholder="Reason" /></Col>
            </Form.Group>

            <Form.Group as={Row}>
              <Col sm={{ span: 10, offset: 2 }}>
                <Button type="submit" variant="secondary">Log to Console (Uncontrolled)</Button>
              </Col>
            </Form.Group>
          </Form>
        </section>
      </Container>
    </div>
  );
};

export default App;

