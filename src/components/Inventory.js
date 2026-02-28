import React, { useState } from 'react';
import { Card, Row, Col, Form, Button, Badge } from 'react-bootstrap';
import {
  FaBoxes,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSearch,
  FaFilter,
  FaExclamationTriangle
} from 'react-icons/fa';

const Inventory = () => {

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const inventory = [
    {
      id: 1,
      name: 'AI Voice Agent License',
      sku: 'AIVA-001',
      category: 'Software',
      quantity: 45,
      price: '$299.00',
      threshold: 10
    },
    {
      id: 2,
      name: 'Call Minutes Package',
      sku: 'CMP-002',
      category: 'Services',
      quantity: 5000,
      price: '$0.012/min',
      threshold: 1000
    },
    {
      id: 3,
      name: 'Premium Support',
      sku: 'SUP-003',
      category: 'Services',
      quantity: 8,
      price: '$199.00/mo',
      threshold: 10
    },
    {
      id: 4,
      name: 'API Access Key',
      sku: 'API-004',
      category: 'Software',
      quantity: 23,
      price: '$99.00',
      threshold: 5
    },
    {
      id: 5,
      name: 'Voice Recognition Pack',
      sku: 'VRP-005',
      category: 'Add-on',
      quantity: 3,
      price: '$149.00',
      threshold: 5
    }
  ];

  const categories = ['All', 'Software', 'Services', 'Add-on'];

  const getStatus = (qty, threshold) => {
    if (qty === 0) return 'Out of Stock';
    if (qty <= threshold) return 'Low Stock';
    return 'In Stock';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Stock':
        return 'bg-green-100 text-green-700';
      case 'Low Stock':
        return 'bg-yellow-100 text-yellow-700';
      case 'Out of Stock':
        return 'bg-red-100 text-red-700';
      default:
        return '';
    }
  };

  const filteredInventory = inventory.filter(item => {

    const status = getStatus(item.quantity, item.threshold);

    return (
      (categoryFilter === 'All' || item.category === categoryFilter) &&
      (statusFilter === 'All' || status === statusFilter) &&
      (item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.sku.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (

    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">

      {/* Header */}
      <div className="mb-4">

        <h2 className="text-2xl font-bold text-gray-800">
          Inventory Management
        </h2>

        <p className="text-gray-500">
          Manage products, licenses, and AI resources
        </p>

      </div>


      {/* Stats */}
      <Row className="g-4 mb-4">

        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm rounded-4">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <small className="text-muted">Total Items</small>
                <h4 className="fw-bold">{inventory.length}</h4>
              </div>
              <FaBoxes size={28} className="text-primary" />
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm rounded-4">
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div>
                <small className="text-muted">Low Stock</small>
                <h4 className="fw-bold text-warning">
                  {inventory.filter(i => i.quantity <= i.threshold).length}
                </h4>
              </div>
              <FaExclamationTriangle size={28} className="text-warning" />
            </Card.Body>
          </Card>
        </Col>

      </Row>


      {/* Table Card */}
      <Card className="border-0 shadow-sm rounded-4">

        <Card.Body>

          {/* Top controls */}
          <div className="d-flex flex-wrap gap-3 justify-content-between mb-4">

            <div className="d-flex gap-2 flex-wrap">

              {/* Search */}
              <div className="position-relative">

                <FaSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"/>

                <Form.Control
                  placeholder="Search inventory..."
                  className="ps-5"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              {/* Category filter */}
              <Form.Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat}>{cat}</option>
                ))}
              </Form.Select>

              {/* Status filter */}
              <Form.Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option>All</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </Form.Select>

            </div>


            {/* Add button */}
            <Button
              className="border-0"
              style={{
                background: "linear-gradient(135deg,#6366f1,#9333ea)"
              }}
            >
              <FaPlus className="me-2"/>
              Add Item
            </Button>

          </div>


          {/* Table */}
          <div className="table-responsive">

            <table className="table align-middle">

              <thead className="bg-light">

                <tr>

                  <th>Name</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {filteredInventory.map(item => {

                  const status = getStatus(item.quantity, item.threshold);

                  return (

                    <tr key={item.id}>

                      <td className="fw-semibold">
                        {item.name}
                      </td>

                      <td className="text-muted">
                        {item.sku}
                      </td>

                      <td>
                        <Badge bg="light" text="dark">
                          {item.category}
                        </Badge>
                      </td>

                      <td>

                        {item.quantity}

                        {item.quantity <= item.threshold &&
                          <FaExclamationTriangle className="ms-2 text-warning"/>
                        }

                      </td>

                      <td className="fw-semibold">
                        {item.price}
                      </td>

                      <td>

                        <span className={`px-2 py-1 rounded-pill text-xs ${getStatusColor(status)}`}>
                          {status}
                        </span>

                      </td>

                      <td>

                        <div className="d-flex gap-2">

                          <Button variant="light" size="sm">
                            <FaEdit className="text-primary"/>
                          </Button>

                          <Button variant="light" size="sm">
                            <FaTrash className="text-danger"/>
                          </Button>

                        </div>

                      </td>

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        </Card.Body>

      </Card>

    </div>

  );

};

export default Inventory;