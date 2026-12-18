import React, { useMemo } from 'react';
import { SelectDropdown } from './SelectDropdown.jsx';

/**
 * Grade selector supporting optional 'all' ("All Grades") and Grades 1–10.
 */
export function GradeDropdown({ grades, selectedGrade, onChange, includeAllOption = true }) {
  const options = useMemo(() => {
    const gradeItems = grades.map((grade) => ({
      value: grade,
      label: `Grade ${grade}`,
    }));
    return includeAllOption
      ? [{ value: 'all', label: 'All Grades' }, ...gradeItems]
      : gradeItems;
  }, [grades, includeAllOption]);

  return (
    <SelectDropdown
      label="Grade:"
      inlineLabel
      options={options}
      value={selectedGrade}
      onChange={onChange}
      buttonClassName="min-w-[114px] sm:min-w-[122px] sm:px-3.5 text-[13.5px]"
    />
  );
}
