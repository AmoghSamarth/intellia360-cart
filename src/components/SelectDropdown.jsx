import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Shared accessible custom listbox dropdown matching the Intellia360 dropdown
 * visual specification (white surface, rounded corners, thin border, blue active highlight).
 */
export function SelectDropdown({
  label,
  options,
  value,
  onChange,
  inlineLabel = false,
  buttonClassName = '',
  menuClassName = '',
  triggerAriaLabel,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    Math.max(0, options.findIndex((opt) => opt.value === value))
  );

  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const optionRefs = useRef([]);

  const labelId = useId();
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (isOpen) {
      const idx = options.findIndex((opt) => opt.value === value);
      setHighlightedIndex(idx >= 0 ? idx : 0);
    }
  }, [isOpen, options, value]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && optionRefs.current[highlightedIndex]) {
      optionRefs.current[highlightedIndex].scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, highlightedIndex]);

  function selectValue(nextValue) {
    onChange(nextValue);
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function handleTriggerKeyDown(event) {
    const currentIndex = Math.max(
      0,
      options.findIndex((opt) => opt.value === value)
    );

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (isOpen && options[highlightedIndex]) {
          selectValue(options[highlightedIndex].value);
        } else {
          setHighlightedIndex(currentIndex);
          setIsOpen(true);
        }
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setHighlightedIndex(currentIndex);
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) => (prev + 1) % options.length);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (!isOpen) {
          setHighlightedIndex(currentIndex);
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
        }
        break;
      case 'Home':
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      case 'End':
        if (isOpen) {
          event.preventDefault();
          setHighlightedIndex(options.length - 1);
        }
        break;
      case 'Escape':
        if (isOpen) {
          event.preventDefault();
          setIsOpen(false);
          buttonRef.current?.focus();
        }
        break;
      case 'Tab':
        if (isOpen) {
          setIsOpen(false);
        }
        break;
      default:
        break;
    }
  }

  const activeOption = options[highlightedIndex];
  const activeOptionId = isOpen && activeOption ? `${listboxId}-opt-${activeOption.value}` : undefined;

  return (
    <div
      ref={containerRef}
      className={
        inlineLabel
          ? 'relative inline-flex items-center gap-2.5'
          : 'relative flex flex-col gap-1.5 w-full'
      }
    >
      {label && (
        <label
          id={labelId}
          htmlFor={`${listboxId}-trigger`}
          onClick={() => buttonRef.current?.focus()}
          className={
            inlineLabel
              ? 'text-[13.5px] font-medium text-[#334155] select-none cursor-pointer'
              : 'text-[12px] font-semibold text-[#475569] select-none cursor-pointer'
          }
        >
          {label}
        </label>
      )}

      <div className="relative">
        <button
          ref={buttonRef}
          id={`${listboxId}-trigger`}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-label={triggerAriaLabel}
          aria-labelledby={label ? `${labelId} ${listboxId}-trigger` : undefined}
          aria-activedescendant={activeOptionId}
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
          className={`w-full min-h-[38px] sm:min-h-0 sm:h-9 px-3 rounded-lg bg-white text-[13px] font-semibold text-[#141928] flex items-center justify-between gap-2 transition-all duration-150 focus-visible:outline-none ${
            isOpen
              ? 'border-[1.5px] border-[#1E293B] ring-2 ring-[#2563EB]/25 shadow-sm'
              : 'border border-[#CBD5E1] hover:border-[#94A3B8] focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/25'
          } ${buttonClassName}`}
        >
          <span className="truncate">{selectedOption?.displayLabel ?? selectedOption?.label}</span>
          <ChevronDown
            className={`w-4 h-4 text-[#475569] shrink-0 transition-transform duration-150 ${
              isOpen ? 'rotate-180 text-[#141928]' : ''
            }`}
          />
        </button>

        {isOpen && (
          <ul
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : undefined}
            tabIndex={-1}
            className={`absolute right-0 mt-1 w-full min-w-[120px] max-h-72 sm:max-h-96 overflow-y-auto rounded-lg bg-white border border-[#DCE2EE] shadow-dropdown py-1 z-40 focus:outline-none ${menuClassName}`}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isHighlighted = index === highlightedIndex;

              return (
                <li
                  key={option.value}
                  id={`${listboxId}-opt-${option.value}`}
                  ref={(el) => {
                    optionRefs.current[index] = el;
                  }}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                  }}
                  onClick={() => selectValue(option.value)}
                  className={`px-3.5 py-2 sm:py-1.5 text-[13px] cursor-pointer select-none transition-colors ${
                    isSelected
                      ? 'bg-[#2563EB] text-white font-semibold'
                      : isHighlighted
                        ? 'bg-[#EFF4FF] text-[#1D4ED8] font-medium'
                        : 'text-[#334155] font-medium hover:bg-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
