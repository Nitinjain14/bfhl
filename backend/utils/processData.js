function processInputArray(arr) {
  const even_numbers = [];
  const odd_numbers = [];
  const alphabets = [];
  const special_characters = [];
  let sum = 0;
  let concat_string = "";

  arr.forEach((item) => {
    if (!isNaN(item)) {
      const num = parseInt(item);
      sum += num;
      if (num % 2 === 0) even_numbers.push(item);
      else odd_numbers.push(item);
    } else if (/^[a-zA-Z]+$/.test(item)) {
      alphabets.push(item.toUpperCase());
      concat_string += item;
    } else {
      special_characters.push(item);
    }
  });

  // Reverse concat string and alternate caps
  concat_string = concat_string
    .split("")
    .reverse()
    .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
    .join("");

  return {
    even_numbers,
    odd_numbers,
    alphabets,
    special_characters,
    sum: sum.toString(),
    concat_string
  };
}

module.exports = processInputArray;
