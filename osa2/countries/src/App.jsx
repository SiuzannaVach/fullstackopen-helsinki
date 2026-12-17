import { useState, useEffect } from "react";
import axios from "axios";

const CountryDetails = ({ country }) => {
  const languages = Object.values(country.languages || {});

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>Capital {country.capital?.[0]}</div>
      <div>Area {country.area}</div>

      <h3>Languages</h3>
      <ul>
        {languages.map((lang) => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={`Flag of ${country.name.common}`}
        width="150"
      />
    </div>
  );
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const [filter, setFilter] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    const apiUrl = [
      "https://studies.cs",
      "helsinki.fi/restcountries/api/all",
    ].join(".");
    axios.get(apiUrl).then((response) => {
      setCountries(response.data);
    });
  }, []);

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
    setSelectedCountry(null);
  };

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(filter.toLowerCase()),
  );

  const renderContent = () => {
    if (selectedCountry) {
      return <CountryDetails country={selectedCountry} />;
    }

    if (!filter) {
      return null;
    }

    if (filteredCountries.length > 10) {
      return <div>Too many matches, specify another filter</div>;
    }

    if (filteredCountries.length > 1) {
      return (
        <div>
          {filteredCountries.map((country) => (
            <div key={country.cca3}>
              {country.name.common}{" "}
              <button onClick={() => setSelectedCountry(country)}>Show</button>
            </div>
          ))}
        </div>
      );
    }

    if (filteredCountries.length === 1) {
      return <CountryDetails country={filteredCountries[0]} />;
    }

    return <div>No matches found</div>;
  };

  return (
    <div>
      <div>
        find countries <input value={filter} onChange={handleFilterChange} />
      </div>
      {renderContent()}
    </div>
  );
};

export default App;
