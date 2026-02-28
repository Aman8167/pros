import React, { useState, useRef } from 'react';
import { Card, Row, Col, Form, Button } from 'react-bootstrap';
import { FaPlay, FaPause, FaDownload, FaFilter, FaSearch } from 'react-icons/fa';

const CallLogs = () => {

  const audioRef = useRef(null);

  const dummyAudio =
    "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  const [playingId, setPlayingId] = useState(null);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [agentFilter, setAgentFilter] = useState('All');


  const callLogs = [
    {
      id: 1,
      customer: 'John Smith',
      phone: '+1 234-567-8901',
      date: '2024-01-15',
      time: '10:30 AM',
      duration: '3:45',
      status: 'Completed',
      agent: 'AI Agent Sarah'
    },
    {
      id: 2,
      customer: 'Emma Wilson',
      phone: '+1 234-567-8902',
      date: '2024-01-15',
      time: '11:15 AM',
      duration: '5:20',
      status: 'Completed',
      agent: 'AI Agent Mike'
    },
    {
      id: 3,
      customer: 'Robert Brown',
      phone: '+1 234-567-8903',
      date: '2024-01-15',
      time: '12:00 PM',
      duration: '2:15',
      status: 'Failed',
      agent: 'AI Agent Sarah'
    },
    {
      id: 4,
      customer: 'Lisa Anderson',
      phone: '+1 234-567-8904',
      date: '2024-01-14',
      time: '09:45 AM',
      duration: '4:30',
      status: 'Completed',
      agent: 'AI Agent Mike'
    },
    {
      id: 5,
      customer: 'David Lee',
      phone: '+1 234-567-8905',
      date: '2024-01-14',
      time: '02:20 PM',
      duration: '6:10',
      status: 'Voicemail',
      agent: 'AI Agent Sarah'
    }
  ];


  // PLAY / PAUSE FUNCTION
  const togglePlay = (id) => {

    if (playingId === id) {
      audioRef.current.pause();
      setPlayingId(null);
    } else {
      setPlayingId(id);

      setTimeout(() => {
        audioRef.current.play();
      }, 100);
    }
  };


  // DOWNLOAD FUNCTION
  const handleDownload = () => {

    const link = document.createElement("a");

    link.href = dummyAudio;

    link.download = "call-recording.mp3";

    link.click();
  };


  // FILTER LOGIC
  const filteredLogs = callLogs.filter(log => {

    const matchesSearch =
      log.customer.toLowerCase().includes(search.toLowerCase()) ||
      log.phone.includes(search);

    const matchesStatus =
      statusFilter === "All" || log.status === statusFilter;

    const matchesAgent =
      agentFilter === "All" || log.agent === agentFilter;

    return matchesSearch && matchesStatus && matchesAgent;

  });


  return (
    <div>

      <h2 className="mb-4 font-bold">Call Logs</h2>


      {/* FILTERS */}
      <Card className="mb-4 shadow-sm">
        <Card.Body>

          <Row>

            {/* Search */}
            <Col md={4}>
              <Form.Control
                placeholder="Search customer or phone"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Col>


            {/* Status Filter */}
            <Col md={3}>
              <Form.Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Completed">Completed</option>
                <option value="Failed">Failed</option>
                <option value="Voicemail">Voicemail</option>
              </Form.Select>
            </Col>


            {/* Agent Filter */}
            <Col md={3}>
              <Form.Select
                value={agentFilter}
                onChange={(e) => setAgentFilter(e.target.value)}
              >
                <option value="All">All Agents</option>
                <option value="AI Agent Sarah">AI Agent Sarah</option>
                <option value="AI Agent Mike">AI Agent Mike</option>
              </Form.Select>
            </Col>


            <Col md={2}>
              <Button className="w-100">
                <FaFilter /> Filter
              </Button>
            </Col>

          </Row>

        </Card.Body>
      </Card>



      {/* TABLE */}
      <Card className="shadow-sm">
        <Card.Body>

          <table className="table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Date</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Agent</th>
                <th>Recording</th>
              </tr>
            </thead>


            <tbody>

              {filteredLogs.map(log => (

                <tr key={log.id}>

                  <td>{log.customer}</td>

                  <td>{log.phone}</td>

                  <td>{log.date} {log.time}</td>

                  <td>{log.duration}</td>

                  <td>{log.status}</td>

                  <td>{log.agent}</td>


                  <td>

                    <div className="d-flex gap-2">

                      {/* PLAY BUTTON */}
                      <button
                        onClick={() => togglePlay(log.id)}
                        className="btn btn-sm btn-primary"
                      >
                        {playingId === log.id ?
                          <FaPause /> :
                          <FaPlay />
                        }
                      </button>


                      {/* DOWNLOAD */}
                      <button
                        onClick={handleDownload}
                        className="btn btn-sm btn-secondary"
                      >
                        <FaDownload />
                      </button>

                    </div>


                    {/* AUDIO */}
                    {playingId === log.id && (

                      <audio
                        ref={audioRef}
                        src={dummyAudio}
                        controls
                        className="mt-2 w-100"
                      />

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </Card.Body>
      </Card>

    </div>
  );

};

export default CallLogs;