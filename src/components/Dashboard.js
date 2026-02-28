import React, { useState } from 'react';
import { Row, Col, Card, Modal, Button, Form } from 'react-bootstrap';
import {
  FaPhoneAlt,
  FaClock,
  FaCheckCircle,
  FaChartLine,
  FaPlay,
  FaSearch
} from 'react-icons/fa';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [selectedCall, setSelectedCall] = useState(null);

  // Search State
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy audio file
  const dummyAudio =
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";


  // Dummy recent calls data
  const recentCalls = [
    { id: 1, name: "John Doe", date: "2024-01-15 10:30 AM", duration: "3:45", status: "Completed" },
    { id: 2, name: "Alice Smith", date: "2024-01-15 11:00 AM", duration: "2:20", status: "Completed" },
    { id: 3, name: "Robert Brown", date: "2024-01-15 12:15 PM", duration: "4:10", status: "Failed" },
    { id: 4, name: "Emma Wilson", date: "2024-01-15 01:30 PM", duration: "1:55", status: "Completed" },
    { id: 5, name: "Michael Lee", date: "2024-01-15 02:45 PM", duration: "5:30", status: "Voicemail" },
  ];


  // Filter logic
  const filteredCalls = recentCalls.filter(call =>
    call.name.toLowerCase().includes(searchTerm.toLowerCase())
  );


  // Handle Play click
  const handlePlay = (call) => {
    setSelectedCall(call);
    setShowModal(true);
  };


  // Charts data
  const callData = [
    { name: 'Mon', calls: 120 },
    { name: 'Tue', calls: 150 },
    { name: 'Wed', calls: 180 },
    { name: 'Thu', calls: 140 },
    { name: 'Fri', calls: 200 },
    { name: 'Sat', calls: 90 },
    { name: 'Sun', calls: 60 }
  ];

  const successRateData = [
    { name: 'Successful', value: 75 },
    { name: 'Failed', value: 15 },
    { name: 'Voicemail', value: 10 }
  ];

  const COLORS = ['#10b981', '#ef4444', '#f59e0b'];


  return (
    <div className="dashboard">

      {/* Recent Calls */}
      <Row className="g-4">
        <Col xs={12}>
          <Card className="border-0 shadow-lg">

            <Card.Body className="p-6">

              {/* Header */}
              <div className="flex justify-between items-center mb-4">

                <h5 className="text-lg font-semibold">
                  Recent Calls
                </h5>

                {/* Search */}
                <div className="relative">
                  <FaSearch className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search customer..."
                    className="pl-10 pr-4 py-2 border rounded-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

              </div>


              {/* Table */}
              <div className="overflow-x-auto">

                <table className="table table-hover">

                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Duration</th>
                      <th>Status</th>
                      <th>Recording</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredCalls.map(call => (

                      <tr key={call.id}>

                        <td>{call.name}</td>

                        <td>{call.date}</td>

                        <td>{call.duration} min</td>

                        <td>
                          <span className={`px-2 py-1 rounded-full text-xs
                            ${call.status === "Completed"
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"}
                          `}>
                            {call.status}
                          </span>
                        </td>

                        <td>

                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => handlePlay(call)}
                          >
                            <FaPlay /> Play
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </Card.Body>

          </Card>
        </Col>
      </Row>


      {/* Modal */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >

        <Modal.Header closeButton>
          <Modal.Title>
            Voice Recording
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          {selectedCall && (
            <div>

              <p><strong>Customer:</strong> {selectedCall.name}</p>

              <p><strong>Date:</strong> {selectedCall.date}</p>

              {/* Audio Player */}
              <audio controls className="w-100">
                <source src={dummyAudio} type="audio/mp3" />
              </audio>

            </div>
          )}

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}
          >
            Close
          </Button>

        </Modal.Footer>

      </Modal>

    </div>
  );
};

export default Dashboard;