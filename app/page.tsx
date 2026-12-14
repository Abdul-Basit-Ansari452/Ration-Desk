"use client";

import { AREAS } from "@/lib/ration-desk";

export default function Home() {
  return (
    <main>
      <h1>Ration Desk</h1>
      <p className="subtitle">Register families and check ration eligibility.</p>

      <section className="card">
        <h2>Register family</h2>
        <form className="form">
          <label className="field">
            <span>Head of family name</span>
            <input name="name" type="text" placeholder="Fatima Bibi" />
          </label>

          <label className="field">
            <span>CNIC</span>
            <input name="cnic" type="text" placeholder="42101-1234567-1" />
          </label>

          <label className="field">
            <span>Phone</span>
            <input name="phone" type="text" placeholder="03001234567" />
          </label>

          <label className="field">
            <span>Area</span>
            <select name="area" defaultValue="">
              <option value="" disabled>
                Select an area
              </option>
              {AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Family members</span>
            <input name="members" type="number" inputMode="numeric" placeholder="4" />
          </label>

          <label className="field">
            <span>Monthly income (rupees)</span>
            <input name="income" type="number" inputMode="numeric" placeholder="32000" />
          </label>

          <button type="submit" className="button">
            Register
          </button>
        </form>
      </section>
    </main>
  );
}
