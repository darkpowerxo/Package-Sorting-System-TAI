# Package-Sorting-System-TAI

## The sort(width, height, length, mass) function implements the exact specifications:

**Bulky Detection:** Checks if volume ≥ 1,000,000 cm³ OR any dimension ≥ 150 cm<br/>
**Heavy Detection:** Checks if mass ≥ 20 kg<br/>
**Dispatch Logic:**<br/>
REJECTED for packages that are both bulky AND heavy<br/>
SPECIAL for packages that are either bulky OR heavy (but not both)<br/>
STANDARD for packages that are neither bulky nor heavy<br/>




## Quality Assurance:

Input validation for negative values and non-finite numbers<br/>
Comprehensive test suite with 17+ test cases<br/>
Edge case handling (exact threshold values, zero dimensions, decimals)<br/>
Error handling tests<br/>
Clear documentation and examples<br/>