import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./PriceCal.css";

const PriceCal = () => {
  const [category, setCategory] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [cementBags, setCementBags] = useState(0);
  const [steelKg, setSteelKg] = useState(0);
  const [sandCubicFeet, setSandCubicFeet] = useState(0);
  const [gravelCubicFeet, setGravelCubicFeet] = useState(0);
  const [totalCost, setTotalCost] = useState(0);

  const estimates = {
    "5Marla": { cementBags: 100, steelKg: 500, sandCubicFeet: 300, gravelCubicFeet: 200 },
    "10Marla": { cementBags: 200, steelKg: 1000, sandCubicFeet: 600, gravelCubicFeet: 400 },
    "1Kanal": { cementBags: 300, steelKg: 1500, sandCubicFeet: 900, gravelCubicFeet: 600 },
    "2Kanal": { cementBags: 400, steelKg: 2000, sandCubicFeet: 1200, gravelCubicFeet: 800 },
  };

  // Note: land cost and rent-estimate lookups used to call external APIs here
  // (one pointed at a placeholder example.com URL, the other required a paid
  // RapidAPI key that was hardcoded in source). Both are removed for now since
  // neither could actually work - this calculator is fully self-contained again.
  useEffect(() => {
    if (category !== "" && estimates[category]) {
      setCementBags(estimates[category].cementBags);
      setSteelKg(estimates[category].steelKg);
      setSandCubicFeet(estimates[category].sandCubicFeet);
      setGravelCubicFeet(estimates[category].gravelCubicFeet);
    }
  }, [category]);

  const calculateCost = () => {
    let cementCost = 0;
    let steelCost = 0;
    let sandCost = 0;
    let gravelCost = 0;

    switch (materialType) {
      case "TypeA":
        cementCost = cementBags * 500;
        steelCost = steelKg * 100;
        sandCost = sandCubicFeet * 50;
        gravelCost = gravelCubicFeet * 40;
        break;
      case "TypeB":
        cementCost = cementBags * 600;
        steelCost = steelKg * 120;
        sandCost = sandCubicFeet * 60;
        gravelCost = gravelCubicFeet * 50;
        break;
      default:
        break;
    }

    setTotalCost(cementCost + steelCost + sandCost + gravelCost);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="container">
        <div className="text-center mb-4">
          <h1 className="orangeText">Construction Cost Calculator</h1>
          <p className="primaryText">
            Calculate the cost of construction materials for different plot
            sizes and material types
          </p>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">Price Calculator</h5>
                <form>
                  <div className="mb-3">
                    <label className="form-label">Select Plot Size</label>
                    <select
                      className="form-control"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="">Select Plot Size</option>
                      <option value="5Marla">5 Marla</option>
                      <option value="10Marla">10 Marla</option>
                      <option value="1Kanal">1 Kanal</option>
                      <option value="2Kanal">2 Kanal</option>
                    </select>
                  </div>

                  {category && estimates[category] && (
                    <div className="mb-3">
                      <p>Estimated materials for {category}:</p>
                      <ul>
                        <li>Cement Bags: {estimates[category].cementBags}</li>
                        <li>Steel (Kg): {estimates[category].steelKg}</li>
                        <li>Sand (Cubic Feet): {estimates[category].sandCubicFeet}</li>
                        <li>Gravel (Cubic Feet): {estimates[category].gravelCubicFeet}</li>
                      </ul>
                    </div>
                  )}

                  <div className="mb-3">
                    <label className="form-label">Select Material Type</label>
                    <select
                      className="form-control"
                      value={materialType}
                      onChange={(e) => setMaterialType(e.target.value)}
                    >
                      <option value="">Select Material Type</option>
                      <option value="TypeA">Type A</option>
                      <option value="TypeB">Type B</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Cement Bags</label>
                    <input
                      type="number"
                      className="form-control"
                      value={cementBags}
                      onChange={(e) => setCementBags(Number(e.target.value))}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Steel (Kg)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={steelKg}
                      onChange={(e) => setSteelKg(Number(e.target.value))}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Sand (Cubic Feet)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={sandCubicFeet}
                      onChange={(e) => setSandCubicFeet(Number(e.target.value))}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Gravel (Cubic Feet)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={gravelCubicFeet}
                      onChange={(e) => setGravelCubicFeet(Number(e.target.value))}
                    />
                  </div>

                  <button type="button" className="btn btn-primary" onClick={calculateCost}>
                    Calculate
                  </button>
                </form>

                {totalCost > 0 && (
                  <div className="mt-3">
                    <h5>Total Cost: PKR {totalCost.toLocaleString()}</h5>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-6 d-flex justify-content-center align-items-center">
            <div className="image-container mb-4 mb-lg-0">
              <img src="/imagestruct.jpg" alt="Construction" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceCal;
