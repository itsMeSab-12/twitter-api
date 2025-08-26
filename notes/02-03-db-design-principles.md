# DATA DESIGN PRINCIPLES

## DATABASE TERMS TO KNOW

1. **tables**: lists of rows and columns reminiscent of an accountant’s pad or a spreadsheet.
2. Each row is more correctly called a **record**  and each column, a **field**.

## GOOD DATABASE DESIGN PRINCIPLES

1. The first principle is that duplicate information (also called redundant data) is bad, because it wastes space and increases the likelihood of errors and inconsistencies.
2. The second principle is that the correctness and completeness of information is important.

## DESIGN RULES

1. Divides your information into subject-based tables to reduce redundant data.
2. Provides Access with the information it requires to join the information in the tables together as needed.
3. Helps support and ensure the accuracy and integrity of your information.
4. Accommodates your data processing and reporting needs.

## DESIGN PROCESS

1. Determine the purpose of your database
2. Find and organize the information required
3. Divide the information into tables
4. Turn information items into columns
5. Specify primary keys
6. Set up the table relationships
7. Refine your design :
8. Apply the normalization rules

reference : [[https://support.microsoft.com/en-us/office/database-design-basics-eb2159cf-1e30-401a-8084-bd4f9c9ca1f5#bmterms]]
