import React, { useState } from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import {
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaEye
} from 'react-icons/fa';

const Products = () => {

  const [activeCategory, setActiveCategory] = useState('All Products');

  const products = [
    {
      id: 1,
      name: 'AI Voice Agent Pro',
      category: 'Software',
      price: '$299',
      rating: 4.8,
      reviews: 128,
      image: 'https://via.placeholder.com/400x250',
      stock: 45,
      featured: true
    },
    {
      id: 2,
      name: 'Call Analytics Suite',
      category: 'Analytics',
      price: '$149',
      rating: 4.6,
      reviews: 89,
      image: 'https://via.placeholder.com/400x250',
      stock: 32,
      featured: false
    },
    {
      id: 3,
      name: 'Voice Recognition Pack',
      category: 'Add-on',
      price: '$99',
      rating: 4.9,
      reviews: 56,
      image: 'https://via.placeholder.com/400x250',
      stock: 18,
      featured: true
    },
    {
      id: 4,
      name: 'Premium Support Package',
      category: 'Service',
      price: '$199',
      rating: 4.7,
      reviews: 42,
      image: 'https://via.placeholder.com/400x250',
      stock: 8,
      featured: false
    },
    {
      id: 5,
      name: 'API Access Pro',
      category: 'Software',
      price: '$399',
      rating: 4.9,
      reviews: 94,
      image: 'https://via.placeholder.com/400x250',
      stock: 23,
      featured: true
    },
    {
      id: 6,
      name: 'Custom Voice Training',
      category: 'Service',
      price: '$599',
      rating: 5.0,
      reviews: 12,
      image: 'https://via.placeholder.com/400x250',
      stock: 5,
      featured: false
    }
  ];

  const categories = [
    'All Products',
    'Software',
    'Analytics',
    'Add-on',
    'Service'
  ];

  const filteredProducts =
    activeCategory === 'All Products'
      ? products
      : products.filter(p => p.category === activeCategory);


  const getStockStatus = (stock) => {

    if (stock > 20)
      return { text: 'In Stock', color: 'text-green-600 bg-green-50' };

    if (stock > 10)
      return { text: 'Low Stock', color: 'text-yellow-600 bg-yellow-50' };

    return { text: 'Limited', color: 'text-red-600 bg-red-50' };

  };


  return (

    <div className="p-4 md:p-6 bg-slate-50 min-h-screen">


      {/* Header */}
      <div className="mb-4">

        <h2 className="text-2xl font-bold text-gray-800">
          Products
        </h2>

        <p className="text-gray-500">
          Manage your AI Voice Agent products and services
        </p>

      </div>



      {/* Category Filters */}
      <div className="mb-5 d-flex flex-wrap gap-2">

        {categories.map(cat => (

          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-pill text-sm fw-semibold transition
              
              ${activeCategory === cat
                ? 'text-white'
                : 'bg-white text-gray-600 border'
              }
            `}
            style={activeCategory === cat
              ? {
                  background:
                    "linear-gradient(135deg,#6366f1,#9333ea)"
                }
              : {}
            }
          >
            {cat}
          </button>

        ))}

      </div>



      {/* Products Grid */}
      <Row className="g-4">

        {filteredProducts.map(product => {

          const stockStatus = getStockStatus(product.stock);

          return (

            <Col key={product.id} xs={12} sm={6} lg={4} xl={3}>

              <Card className="
                border-0
                shadow-sm
                h-100
                rounded-4
                overflow-hidden
                product-card
              ">

                {/* Image */}
                <div className="position-relative overflow-hidden">

                  <Card.Img
                    src={product.image}
                    style={{
                      height: "200px",
                      objectFit: "cover",
                      transition: "0.4s"
                    }}
                    className="product-image"
                  />

                  {product.featured &&

                    <span className="
                      position-absolute
                      top-0 start-0
                      m-3
                      px-3 py-1
                      bg-warning
                      text-dark
                      fw-semibold
                      rounded-pill
                      small
                    ">
                      Featured
                    </span>

                  }

                  <button className="
                    position-absolute
                    top-0 end-0
                    m-3
                    btn btn-light
                    rounded-circle
                    shadow-sm
                  ">
                    <FaHeart className="text-muted"/>
                  </button>

                </div>


                {/* Body */}
                <Card.Body>

                  <small className="text-primary fw-semibold">
                    {product.category}
                  </small>


                  <h6 className="fw-bold mt-1 mb-2 text-dark">
                    {product.name}
                  </h6>


                  {/* Rating */}
                  <div className="d-flex align-items-center mb-2">

                    <div className="me-2 text-warning">

                      {[...Array(5)].map((_, i) => (

                        <FaStar
                          key={i}
                          size={14}
                          className={
                            i < Math.floor(product.rating)
                              ? "text-warning"
                              : "text-muted"
                          }
                        />

                      ))}

                    </div>

                    <small className="text-muted">
                      ({product.reviews})
                    </small>

                  </div>



                  {/* Price and stock */}
                  <div className="d-flex justify-content-between align-items-center mb-3">

                    <h5 className="fw-bold mb-0">
                      {product.price}
                    </h5>

                    <span className={`
                      px-2 py-1 rounded-pill small fw-semibold
                      ${stockStatus.color}
                    `}>
                      {stockStatus.text}
                    </span>

                  </div>



                  {/* Buttons */}
                  <div className="d-flex gap-2">

                    <Button
                      className="flex-grow-1 border-0"
                      style={{
                        background:
                          "linear-gradient(135deg,#6366f1,#9333ea)"
                      }}
                    >
                      <FaShoppingCart className="me-2"/>
                      Add
                    </Button>


                    <Button variant="light">
                      <FaEye/>
                    </Button>

                  </div>

                </Card.Body>

              </Card>

            </Col>

          );

        })}

      </Row>


      {/* Load More */}
      <div className="text-center mt-5">

        <Button variant="light" className="px-4 py-2 shadow-sm">
          Load More Products
        </Button>

      </div>

    </div>

  );

};

export default Products;