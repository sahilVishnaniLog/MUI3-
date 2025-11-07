// import { useState, useMemo } from "react";
// import "./CallbackHook.css";

// export default function CallbackHook() {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("name");

//   // using the memo
//   const sortedandFiltered = useMemo(() => {
//     console.log("Computing filtered and products...");
//     let result = [...products];
//     return;
//   }, [search, sortBy, products]);

//   // using the callback
//   const memoizedCallback = useCallback(() => {
//     //function logic
//   }, [dependencies1, dependencies2]);

//   return (
//     <>
//       <div className="container">
//         <input
//           placeholder="Search..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         ></input>
//         <button className="SortBy" onClick={() => setSortBy("name")}>
//           Sort by Name{" "}
//         </button>
//         <button className="SortBy" onClick={() => setSortBy("price")}>
//           {" "}
//           Sort by Price{" "}
//         </button>

//         <table></table>
//       </div>
//     </>
//   );
// }
import React, { useState, useMemo, useCallback, memo } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Pagination,
  Chip,
  Stack,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";

function generateProducts() {
  const names = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Tablet",
    "Phone",
    "Cable",
    "Charger",
    "Webcam",
    "Speaker",
  ];
  const brands = [
    "Dell",
    "Lenovo",
    "HP",
    "Asus",
    "Acer",
    "MSI",
    "Apple",
    "Samsung",
  ];

  return Array.from({ length: 1000 }, (_, i) => ({
    id: 1 + 1,
    name: `${names[Math.floor(Math.random() * names.length)]} ${i % 100}`,
    brand: brands[Math.floor(Math.random() * brands.length)],
    price: Math.floor(Math.random() * 500) + 50,
    inStock: Math.random() > 0.5, // half of the time it will be true and other timmes it will be false
  }));
}
const products = generateProducts(); // array of objjects
console.log(products);

const ProductRow = memo(({ product }) => {
  console.log(`Rendering row: ${product.name}`);
  return;
  <>
    <TableRow hover>
      <TableCell>{product.name}</TableCell>
      <TableCell>{product.brand}</TableCell>
      <TableCell>${product.price}</TableCell>
      <TableCell>
        <Chip
          label={product.inStock ? "In Stock" : "Out of Stock"}
          color={product.inStock ? "success" : "error"}
          size="small"
        />
      </TableCell>
    </TableRow>
  </>;
}); // HOC which takes the functio nand dependencies to memoized the function passed
export default function CallbackHook() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  function handleSearch(e) {
    setSearch(e.target.value);
  }
  function handlePageChange(e, page) {
    setPage(page);
  }

  // this will collect the return value of the function  and recalculate  only when there is a change in dependencies value 
  
  const handleSort = useCallback((column) => { 
    if(sortBy === column) { 
        setSortOrder((prev) => (prev ==='asc' ? 'desc': 'asc' )) ; 

    }

  }, [sortBy] ; 

  const ProcessedProducts = useMemo(() => {
    console.log("Computing filtered..., sorted . pagination and products ");
    let result = [...products];

    if (search.trim()) {
      const lowerSearch = search.toLowerCase();
      result = result.filter((product) => {
        product.name.toLowerCase() === lowerSearch ||
          product.brand.toLowerCase() === lowerSearch;
      });
    }

    result.sort((a,b) => { 
        const aVal = sortBy === 'name' ? a.name: a.price ; 
        const bVal = sortBy ==="price" ? b.name: b.price ; 

        if(sortOrder === 'asc' )  { 
            return aVal > bVal ? 1 : -1 ; 
        
        }else 
        { 
            return aVal < bVal ? 1 : -1 ; 
        }
    
    }); 
    
  }, [search, products]);
  return (
    <Box p={3} maxWidth="lg" mx="auto">
      <Typography variant="h4" gutterBottom>
        Product Dashboard
      </Typography>

      {/* Search Bar */}
      <TextField
        fullWidth
        placeholder="Search by name or brand..."
        value={search}
        onChange={handleSearch}
        nputProps={{
          startAdornment: <SearchIcon sx={{ mr: 1, color: "action.active" }} />,
        }}
        sx={{ mb: 3 }}
      />

      {/* Results Summary */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="body2" color="text.secondary">
          Showing {processedProducts.data.length} of {processedProducts.total}{" "}
          products
        </Typography>
        <Pagination
          count={processedProducts.totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Stack>

      {/* Table */}
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={sortBy === "name"}
                  direction={sortBy === "name" ? sortOrder : "asc"}
                  onClick={() => handleSort("name")}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Brand</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortBy === "price"}
                  direction={sortBy === "price" ? sortOrder : "asc"}
                  onClick={() => handleSort("price")}
                >
                  Price
                </TableSortLabel>
              </TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {processedProducts.data.map((product) => (
              <ProductRow key={product.id} product={product} />
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Bottom Pagination */}
      <Box mt={2} display="flex" justifyContent="center">
        <Pagination
          count={processedProducts.totalPages}
          page={page}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </Box>
  );
}
