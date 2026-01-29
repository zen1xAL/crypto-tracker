const Search = ({ value, onChange }) => {
    return (
        <div className="mb-6">
            <input
                type="text"
                placeholder="Поиск монет..."
                className="w-full bg-bg-card text-text-primary px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-blue-500 transition-colors placeholder:text-text-secondary"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

export default Search;