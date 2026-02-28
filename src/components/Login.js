import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { FaMicrophoneAlt, FaLock, FaEnvelope } from 'react-icons/fa';

const Login = ({ onLogin }) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1500);
  };

  return (

    <div
      className="
      min-h-screen
      flex items-center justify-center
      bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200
      px-4
      "
    >

      <Container>

        <Row className="justify-content-center">

          <Col xs={12} sm={10} md={7} lg={5} xl={4}>

            <Card
              className="
              border-0
              shadow-xl
              rounded-4
              "
              style={{
                backdropFilter: "blur(10px)",
                background: "rgba(255,255,255,0.95)"
              }}
            >

              <Card.Body className="p-4 p-md-5">

                {/* Logo */}
                <div className="text-center mb-4">

                  <div
                    className="
                    mx-auto mb-3
                    d-flex align-items-center justify-content-center
                    rounded-3
                    shadow
                    "
                    style={{
                      width: "65px",
                      height: "65px",
                      background: "linear-gradient(135deg,#6366f1,#9333ea)"
                    }}
                  >
                    <FaMicrophoneAlt size={28} color="white" />
                  </div>

                  <h4 className="fw-bold text-dark mb-1">
                    AI Voice Agent
                  </h4>

                  <p className="text-muted small mb-0">
                    Sign in to continue
                  </p>

                </div>


                {/* Form */}
                <Form onSubmit={handleSubmit}>

                  {/* Email */}
                  <Form.Group className="mb-3">

                    <Form.Label className="text-muted small">
                      Email Address
                    </Form.Label>

                    <div className="input-group">

                      <span className="input-group-text bg-white">
                        <FaEnvelope className="text-muted" />
                      </span>

                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="py-2"
                        required
                      />

                    </div>

                  </Form.Group>


                  {/* Password */}
                  <Form.Group className="mb-3">

                    <Form.Label className="text-muted small">
                      Password
                    </Form.Label>

                    <div className="input-group">

                      <span className="input-group-text bg-white">
                        <FaLock className="text-muted" />
                      </span>

                      <Form.Control
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="py-2"
                        required
                      />

                    </div>

                  </Form.Group>


                  {/* Remember */}
                  <div className="d-flex justify-content-between mb-3">

                    <Form.Check
                      type="checkbox"
                      label="Remember me"
                      className="small text-muted"
                    />

                    <a
                      href="#"
                      className="small text-decoration-none"
                      style={{ color: "#6366f1" }}
                    >
                      Forgot Password?
                    </a>

                  </div>


                  {/* Button */}
                  <Button
                    type="submit"
                    className="
                    w-100
                    py-2
                    border-0
                    fw-semibold
                    rounded-3
                    "
                    style={{
                      background:
                        "linear-gradient(135deg,#6366f1,#9333ea)"
                    }}
                    disabled={loading}
                  >

                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"/>
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}

                  </Button>

                </Form>


                {/* Demo */}
                <div className="text-center mt-3">

                  <small className="text-muted">
                    Demo: demo@example.com / password
                  </small>

                </div>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>

    </div>

  );

};

export default Login;