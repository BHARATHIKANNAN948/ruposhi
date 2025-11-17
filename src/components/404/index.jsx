import React from "react";
import { Link } from "react-router-dom";
import Title from "../Title";

function PageNotFound() {
  return (
    <>
      <Title title="404 Error | Ruposhi Global">
        <div class="container-xxl py-5 mt-5 wow fadeInUp" data-wow-delay="0.1s">
          <div class="container text-center">
            <div class="row justify-content-center">
              <div class="col-lg-6">
                <i class="bi bi-exclamation-triangle display-1 text-primary"></i>
                <h1 class="display-1">404</h1>
                <h1 class="mb-4">Page Not Found</h1>
                <p class="mb-4">
                  The page you are looking for might have been removed had its
                  name changed or is temporarily unavailable.
                </p>
                <Link to={"/"} class="btn btn-primary rounded-pill py-3 px-5">
                  Go Back To Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Title>
    </>
  );
}

export default PageNotFound;
