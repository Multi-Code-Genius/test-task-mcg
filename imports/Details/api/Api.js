export const productDetails = async () => {
  const fetchOptions = {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  };
  const response = await fetch(
    "https://fakestoreapi.com/products",
    fetchOptions
  );
  if (response.status != 200) {
    const text = await response.text();
    throw new Error(text);
  }
  return response.json();
};
