import React from 'react';
import { MDBFooter, MDBContainer, MDBRow, MDBCol, MDBIcon } from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <MDBFooter  className='text-center text-lg-start text-muted custom-footer bg-success'>
      {/* 🔹 Social Links Section */}
      <section className='d-flex justify-content-center justify-content-lg-between p-4 border-bottom'>
        <div className='me-5 d-none d-lg-block'>
          <span>Get connected with  social networks:</span>
        </div>

        <div>
          <a href='#' className='me-4 text-reset'>
            <MDBIcon fab icon="facebook-f" />
          </a>
          <a href='#' className='me-4 text-reset'>
            <MDBIcon fab icon="instagram" />
          </a>
          <a href='#' className='me-4 text-reset'>
            <MDBIcon fab icon="twitter" />
          </a>
          <a href='#' className='me-4 text-reset'>
            <MDBIcon fab icon="linkedin" />
          </a>
          <a href='#' className='me-4 text-reset'>
            <MDBIcon fab icon="github" />
          </a>
        </div>
      </section>

      {/* 🔹 Main Footer Content */}
      <section>
        <MDBContainer className='text-center text-md-start mt-5'>
          <MDBRow className='mt-3'>

            {/* Company Info */}
            <MDBCol md="3" lg="4" xl="3" className='mx-auto mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>
                <MDBIcon icon="utensils" className="me-3" />
                E commerce Website
              </h6>
              <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia facere nobis inventore quas incidunt deleniti nostrum eum illo? Dignissimos, suscipit aperiam maiores voluptates culpa iure vel sed est mollitia! Laboriosam.

              </p>
            </MDBCol>

            {/* Navigation Links (React Router Links) */}
            <MDBCol md="2" lg="2" xl="2" className='mx-auto mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>Quick Links</h6>
              <p><Link to="/Home" className='text-reset'>Home</Link></p>
              <p><Link to="/About" className='text-reset'>About</Link></p>
              <p><Link to="/Contact" className='text-reset'>Contact</Link></p>
              <p><a href='#' className='text-reset'>Pre-Order</a></p>
            </MDBCol>

            {/* Useful Section */}
            <MDBCol md="3" lg="2" xl="2" className='mx-auto mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>Services</h6>
              <p><a href='#' className='text-reset'>Online Delivery</a></p>
              <p><a href='#' className='text-reset'>EMI Payment</a></p>
              <p><a href='#' className='text-reset'>Special Offers</a></p>
              <p><a href='#' className='text-reset'>Customer Support</a></p>
            </MDBCol>

            {/* Contact Info */}
            <MDBCol md="4" lg="3" xl="3" className='mx-auto mb-md-0 mb-4'>
              <h6 className='text-uppercase fw-bold mb-4'>Contact</h6>
              <p><MDBIcon icon="home" className="me-2" /> Delhi, India</p>
              <p><MDBIcon icon="envelope" className="me-3" /> support@zaikaindia.com</p>
              <p><MDBIcon icon="phone" className="me-3" /> ‪+91 98765 43210‬</p>
              <p><MDBIcon icon="print" className="me-3" /> ‪+91 98765 43211‬</p>
            </MDBCol>

          </MDBRow>
        </MDBContainer>
      </section>

      {/* 🔹 Copyright */}
      <div className='text-center p-4 footer-bottom'>
        © 2025 E commerce Website | Designed with ❤ by Rakhi
      </div>
    </MDBFooter>
  );
}
