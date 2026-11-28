import { useState, useEffect } from "react";

import CategoryDropdown from "../CategoryDropdown/CategoryDropdown.jsx";
import Search from "../Search/Search.jsx";

import "./Filter.css";

import { BsFillTreeFill, BsBank } from "react-icons/bs";
import { GiWhiteTower, GiWaterfall, GiMountainCave } from "react-icons/gi";
import {
  FaSearch,
  FaChurch,
  FaLocationArrow,
  FaMonument,
} from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
import { PiGrains, PiCompassRoseThin } from "react-icons/pi";
import { IoRose } from "react-icons/io5";
import { LuWaves, LuSun, LuMountain, LuTrees } from "react-icons/lu";
import { RiSoundModuleLine } from "react-icons/ri";

function FilterContent({
  values,
  onChange,
  selectedCategories,
  setSelectedCategories,
  categoryIcons,
  regionIcons,
}) {
  return (
    <>
      <h1 className="header-filter">
        <PiCompassRoseThin />
        Филтрирай
      </h1>
      <div className="category-filter-container">
        <h2 className="category-header pl">Категории</h2>
        <div className="category-container">
          {Object.keys(categoryIcons).map((category) => (
            <label htmlFor="" className="category-label" key={category}>
              <input
                type="checkbox"
                name="category"
                value={category}
                checked={selectedCategories.includes(category)}
                onChange={(e) => {
                  const { value, checked } = e.target;
                  const updatedCategories = checked
                    ? [...selectedCategories, value]
                    : selectedCategories.filter((item) => item !== value);
                  setSelectedCategories(updatedCategories);
                  onChange({ ...values, category: updatedCategories });
                }}
              />
              {categoryIcons[category]}
              <span>{category}</span>
            </label>
          ))}
        </div>

        <hr className="filter-line" />

        <div className="dropdown-menu-container pl">
          <h2 className="category-header">
            <FaLocationArrow />
            Район
          </h2>
          <CategoryDropdown
            value={values}
            onChange={onChange}
            options={regionIcons}
          />
        </div>

        <div className="dropdown-menu-container pl">
          <h2 className="category-header">
            <FaSearch />
            Търсене
          </h2>
          <Search value={values} onSearch={onChange} />
        </div>
      </div>
    </>
  );
}

export default function Filter({ values, onChange }) {
  const [selectedCategories, setSelectedCategories] = useState(["Всички"]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState(values);
  const [draftCategories, setDraftCategories] = useState(selectedCategories);

  const regionIcons = {
    Всички: <IoIosMenu />,
    "Североизточен район": <LuWaves />,
    "Югоизточен район": <LuSun />,
    "Северозападен район": <LuMountain />,
    "Югозападен район": <LuTrees />,
    "Северен централен район": <PiGrains />,
    "Южен централен район": <IoRose />,
  };

  const categoryIcons = {
    Всички: <IoIosMenu className="filter-icon" />,
    Природа: <BsFillTreeFill className="filter-icon" />,
    История: <GiWhiteTower className="filter-icon" />,
    Манастир: <FaChurch className="filter-icon" />,
    Култура: <BsBank className="filter-icon" />,
    Паметник: <FaMonument className="filter-icon" />,
    Водопад: <GiWaterfall className="filter-icon" />,
    Пещера: <GiMountainCave className="filter-icon" />,
  };

  useEffect(() => {
    if (isFilterOpen) {
      setDraftFilters({
        ...values,
        category: selectedCategories,
      });

      setDraftCategories(selectedCategories);
    }
  }, [isFilterOpen]);

  const applyFilters = () => {
    onChange(draftFilters);
    setSelectedCategories(draftCategories);
    setIsFilterOpen(false);
  };

  return (
    <div className="filters-container">
      <button
        type="button"
        className="open-filter-btn"
        onClick={() => setIsFilterOpen(true)}
        aria-label="Отвори филтъра"
      >
        <RiSoundModuleLine />
        <span>Филтри</span>
      </button>

      <div className="filter desktop-filter">
        <FilterContent
          values={values}
          onChange={onChange}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          categoryIcons={categoryIcons}
          regionIcons={regionIcons}
        />
      </div>

      {isFilterOpen && (
        <div className="filter-modal-overlay">
          <div className="filter-modal">
            <button
              type="button"
              className="close-filter-btn"
              onClick={() => setIsFilterOpen(false)}
              aria-label="Затвори филтъра"
            >
              x
            </button>
            <FilterContent
              values={draftFilters}
              onChange={setDraftFilters}
              selectedCategories={draftCategories}
              setSelectedCategories={setDraftCategories}
              categoryIcons={categoryIcons}
              regionIcons={regionIcons}
            />
            
            <div className="filter-modal-actions">
              <button
                type="button"
                className="clear-filters-btn"
                onClick={() => {
                  setDraftFilters({
                    ...values,
                    category: ["Всички"],
                    region: "Всички",
                    searchTerm: "",
                  });
                  setDraftCategories(["Всички"]);
                }}
                aria-label="Изчисти филтрите"
              >
                Изчисти филтрите
              </button>
              <button
                type="button"
                className="apply-filters-btn"
                onClick={applyFilters}
                aria-label="Покажи резултатите"
              >
                Покажи резултатите
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
