const FilterSection = ({ showOutOfStock, setShowOutOfStock }) => (
  <div className="flex items-center gap-2 mb-6">
    <input
      type="checkbox"
      id="outOfStock"
      checked={showOutOfStock}
      onChange={() => setShowOutOfStock(!showOutOfStock)}
      className="accent-black h-4 w-4 "
    />
    <label htmlFor="outOfStock" className="text-black">
      Show Products Out of Stock
    </label>
  </div>
);

export default FilterSection;
