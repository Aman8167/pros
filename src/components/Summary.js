import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { 
  FaCalendarAlt, 
  FaPhoneAlt, 
  FaClock, 
  FaCheckCircle,
  FaChartBar,
  FaUsers
} from 'react-icons/fa';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';

const Summary = () => {
  const weeklyData = [
    { day: 'Mon', calls: 45, success: 38 },
    { day: 'Tue', calls: 52, success: 45 },
    { day: 'Wed', calls: 48, success: 42 },
    { day: 'Thu', calls: 61, success: 55 },
    { day: 'Fri', calls: 55, success: 50 },
    { day: 'Sat', calls: 38, success: 32 },
    { day: 'Sun', calls: 28, success: 24 }
  ];

  const callTypes = [
    { name: 'Inbound', value: 65 },
    { name: 'Outbound', value: 35 }
  ];

  const performanceMetrics = [
    {
      title: 'Total Calls',
      value: '327',
      change: '+12%',
      icon: FaPhoneAlt,
      color: 'bg-blue-500'
    },
    {
      title: 'Avg Duration',
      value: '4.2 min',
      change: '-0.5 min',
      icon: FaClock,
      color: 'bg-green-500'
    },
    {
      title: 'Success Rate',
      value: '87%',
      change: '+5%',
      icon: FaCheckCircle,
      color: 'bg-purple-500'
    },
    {
      title: 'Unique Customers',
      value: '245',
      change: '+18',
      icon: FaUsers,
      color: 'bg-orange-500'
    }
  ];

  const COLORS = ['#6366f1', '#f59e0b'];

  return (
    <div className="summary">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Performance Summary
        </h1>
        <p className="text-gray-500">
          Detailed analytics and insights for your AI voice agent
        </p>
      </div>

      {/* Date Range Selector */}
      <Card className="border-0 shadow-lg mb-6">
        <Card.Body className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-indigo-600" />
              <span className="font-medium">January 1 - January 31, 2024</span>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg">Day</button>
              <button className="px-4 py-2 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">Week</button>
              <button className="px-4 py-2 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">Month</button>
              <button className="px-4 py-2 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">Year</button>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Performance Metrics */}
      <Row className="g-4 mb-6">
        {performanceMetrics.map((metric, index) => (
          <Col key={index} xs={12} sm={6} lg={3}>
            <Card className="border-0 shadow-lg h-full">
              <Card.Body className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 ${metric.color} rounded-lg flex items-center justify-center text-white`}>
                    <metric.icon />
                  </div>
                  <span className={`text-sm font-semibold ${
                    metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{metric.value}</h3>
                <p className="text-gray-500 text-sm">{metric.title}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts */}
      <Row className="g-4 mb-6">
        <Col xs={12} lg={8}>
          <Card className="border-0 shadow-lg">
            <Card.Body className="p-6">
              <h5 className="text-lg font-semibold text-gray-800 mb-4">Daily Call Volume & Success Rate</h5>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" stroke="#888" />
                    <YAxis yAxisId="left" stroke="#888" />
                    <YAxis yAxisId="right" orientation="right" stroke="#888" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="calls" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="success" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} lg={4}>
          <Card className="border-0 shadow-lg h-full">
            <Card.Body className="p-6">
              <h5 className="text-lg font-semibold text-gray-800 mb-4">Call Type Distribution</h5>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={callTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {callTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4">
                {callTypes.map((type, index) => (
                  <div key={index} className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                      <span className="text-sm text-gray-600">{type.name}</span>
                    </div>
                    <span className="text-sm font-semibold">{type.value}%</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Additional Metrics */}
      <Row className="g-4">
        <Col xs={12} md={6}>
          <Card className="border-0 shadow-lg">
            <Card.Body className="p-6">
              <h5 className="text-lg font-semibold text-gray-800 mb-4">Peak Call Hours</h5>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>9 AM - 11 AM</span>
                    <span className="font-semibold">45 calls</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>2 PM - 4 PM</span>
                    <span className="font-semibold">38 calls</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '76%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>11 AM - 1 PM</span>
                    <span className="font-semibold">32 calls</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '64%' }}></div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} md={6}>
          <Card className="border-0 shadow-lg">
            <Card.Body className="p-6">
              <h5 className="text-lg font-semibold text-gray-800 mb-4">Top Performing Agents</h5>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                      AS
                    </div>
                    <div>
                      <p className="font-medium">AI Agent Sarah</p>
                      <p className="text-xs text-gray-500">98% success rate</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600">+12%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center text-white text-sm font-bold">
                      AM
                    </div>
                    <div>
                      <p className="font-medium">AI Agent Mike</p>
                      <p className="text-xs text-gray-500">92% success rate</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-green-600">+8%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center text-white text-sm font-bold">
                      AJ
                    </div>
                    <div>
                      <p className="font-medium">AI Agent John</p>
                      <p className="text-xs text-gray-500">87% success rate</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-yellow-600">+5%</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Summary;