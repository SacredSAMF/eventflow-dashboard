// Create a React component that has an expensive calculation
// The calculation should filter a large array based on search criteria
// Use useMemo to optimize it so it only recalculates when dependencies change

// Refactor this to use useMemo for better performance:
// const expensiveData = props.items.filter(item => {
//   return item.price > 100 && item.category === selectedCategory;
// });