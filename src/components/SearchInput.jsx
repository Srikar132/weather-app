import React, { useState, useRef, useEffect } from 'react';

const SearchInput = ({ 
    value, 
    onChange, 
    onSubmit, 
    suggestions, 
    onSuggestionClick, 
    onCurrentLocation, 
    isLoadingLocation,
    placeholder = "Search for city...",
    disabled = false 
}) => {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const inputRef = useRef(null);
    const suggestionsRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                suggestionsRef.current && 
                !suggestionsRef.current.contains(event.target) &&
                !inputRef.current.contains(event.target)
            ) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e) => {
        const newValue = e.target.value;
        onChange(newValue);
        setShowSuggestions(newValue.length > 0 && suggestions.length > 0);
    };

    const handleSuggestionClick = (suggestion) => {
        onSuggestionClick(suggestion);
        setShowSuggestions(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit();
        setShowSuggestions(false);
    };

    const handleInputFocus = () => {
        if (value.length > 0 && suggestions.length > 0) {
            setShowSuggestions(true);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full">
            <div className="flex gap-3">
                {/* Current Location Button */}
                <button
                    type="button"
                    onClick={onCurrentLocation}
                    disabled={isLoadingLocation || disabled}
                    className="flex items-center justify-center p-3 bg-box border border-gray-600 rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Use current location"
                >
                    {isLoadingLocation ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    )}
                </button>

                {/* Search Input */}
                <div className="flex-1 relative">
                    <input
                        ref={inputRef}
                        type="text"
                        value={value}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        className="w-full bg-box border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-custumBlue transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        placeholder={placeholder}
                        disabled={disabled}
                        autoComplete="off"
                    />
                    
                    {/* Search Button */}
                    <button
                        type="submit"
                        disabled={!value.trim() || disabled}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-gray-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && suggestions.length > 0 && (
                <div 
                    ref={suggestionsRef}
                    className="absolute left-0 right-0 top-full mt-2 bg-box border border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10"
                >
                    {suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="w-full text-left px-4 py-3 hover:bg-gray-600 transition-colors border-b border-gray-700 last:border-b-0 text-white"
                        >
                            <div className="flex items-center space-x-2">
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span>{suggestion}</span>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </form>
    );
};

export default SearchInput;
