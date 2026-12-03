# Module 01 assessment

1. Why is StaffID a better key than FullName? **Answer:** names can change and are not guaranteed unique.
2. What is a foreign key? **Answer:** a field referencing a key in another entity.
3. What is referential integrity? **Answer:** references point to existing related records.
4. A duplicate StaffID appears. Which quality dimension failed? **Answer:** uniqueness.
5. An attendance row has no date. Which dimension failed? **Answer:** completeness.
6. A status is "On time-ish". Which dimension failed? **Answer:** validity against the agreed vocabulary.
7. Why separate Team from Staff? **Answer:** avoid repeating team attributes and support consistent relationships.
8. What is a composite business key for one attendance per staff per day? **Answer:** StaffID plus AttendanceDate, if the business rule permits one daily record.
9. Should names be used to join datasets? **Answer:** not as a reliable primary join key; use stable identifiers.
10. What should happen to an unknown StaffID? **Answer:** reject or route for controlled review, not silently create a staff member.
