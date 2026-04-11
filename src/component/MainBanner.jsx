// src/components/MainBanner.jsx
import { Link } from "react-router-dom";

import "../assets/css/mainbanner.css";


function MainBanner() {
  return (
    <div className="main-banner">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="top-text header-text">
              <h6>Over 500+ Active Services</h6>
              <h2>Find Nearby Services </h2>
            </div>
          </div>

          <div className="col-lg-12">
            <form
              id="search-form"
              name="gs"
              role="search"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="row">
                <div className="col-lg-3 align-self-center">
                  <fieldset>
                    <select
                      name="area"
                      className="form-select"
                      aria-label="Area"
                      id="chooseCategory"
                    >
                      <option defaultValue>All Areas</option>
                      <option value="New Village">New Village</option>
                      <option value="Old Town">Old Town</option>
                      <option value="Modern City">Modern City</option>
                    </select>
                  </fieldset>
                </div>

                <div className="col-lg-3 align-self-center">
                  <fieldset>
                    <input
                      type="text"
                      name="address"
                      className="searchText"
                      placeholder="Enter a location"
                      autoComplete="on"
                      required
                    />
                  </fieldset>
                </div>

                <div className="col-lg-3 align-self-center">
                  <fieldset>
                    <select
                      name="price"
                      className="form-select"
                      aria-label="Price Range"
                      id="chooseCategory"
                    >
                      <option defaultValue>Price Range</option>
                      <option value="$100 - $250">$100 - $250</option>
                      <option value="$250 - $500">$250 - $500</option>
                      <option value="$500 - $1000">$500 - $1,000</option>
                      <option value="$1000+">$1,000 or more</option>
                    </select>
                  </fieldset>
                </div>

                <div className="col-lg-3">
                  <fieldset>
                    <button type="submit" className="main-button">
                      <i className="fa fa-search"></i> Search Now
                    </button>
                  </fieldset>
                </div>
              </div>
            </form>
          </div>

          <div className="col-lg-10 offset-lg-1">
            
            <ul className="categories">
              <li>
                <Link to="#">
                  <span className="">
                    {/* <i className="fa-solid fa-fan"></i> */}
                  </span>
                  AC Repair
                </Link>
              </li>
              <li>
                <Link to="#">
                  <span className="">
                    {/* <i className="fa-solid fa-bolt"></i> */}
                  </span>
                  Electrician
                </Link>
              </li>
              <li>
                <Link to="#">
                  <span className="">
                    {/* <i className="fa-solid fa-wrench"></i> */}
                  </span>
                  Plumber
                </Link>
              </li>
              <li>
                <Link to="#">
                  <span className="">
                    {/* <i className="fa-solid fa-house"></i> */}
                  </span>
                  House Cleaning
                </Link>
              </li>
              <li>
                <Link to="#">
                  <span className="">
                    {/* <i className="fa-solid fa-paint-roller"></i> */}
                  </span>
                  Painter
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainBanner;