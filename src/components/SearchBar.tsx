
interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}
const SearchBar = ({ value, onChange, placeholder = "Search clothing..." }: Props) => {
  return (
    <div className="w-full max-w-xl mx-auto">
      <label htmlFor="search" className="sr-only">Search products</label>
      <div className="relative text-gray-600">
        <input
          id="search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-gray-300 bg-white rounded-lg py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          aria-label="Search products"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar