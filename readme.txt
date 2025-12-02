# Product Filter Section - Setup Guide

## What This Does

The product filter lets your customers browse products by clicking on collection buttons and tag buttons. When they click a collection, they see products from that collection. When they click tags, they narrow down the results further. There's also a reset button to clear all filters.

## Files You'll Receive

You'll get 3 files:

1. `product-filter.liquid` - Goes in the sections folder
2. `filter.css` - Goes in the assets folder  
3. `filter.js` - Goes in the assets folder
4. `product.custom.json` - Goes in the templates folder

## Installation Steps

### Adding the Section File

1. Log into your Shopify admin
2. Go to Online Store > Themes
3. Click the three dots next to your theme and select "Edit code"
4. Find the "Sections" folder on the left
5. Click "Add a new section"
6. Name it `product-filter`
7. Copy and paste the code from the product-filter.liquid file
8. Click Save

### Adding the CSS File

1. Still in the code editor, find the "Assets" folder
2. Click "Add a new asset"
3. Choose "Create a blank file"
4. Name it `filter.css`
5. Copy and paste the CSS code
6. Click Save

### Adding the JavaScript File

1. In the "Assets" folder again
2. Click "Add a new asset"
3. Choose "Create a blank file"
4. Name it `filter.js`
5. Copy and paste the JavaScript code
6. Click Save

### Adding It to Your Page

1. Go back to your Shopify admin dashboard
2. Navigate to the page where you want the filter (usually a Products page or custom page)
3. Click "Customize" 
4. Click "Add section"
5. Look for "Product Filter" in the list
6. Click it to add
7. Click Save in the top right

## Settings You Can Change

Once the section is added to your page, you can click on it in the customizer to see these options:

- **Heading**: Change the title text (default is "Our Products")
- **Maximum products**: Set how many products to show (default is 20)

## How the Filtering Works

I built this with a simple approach that makes sense for customers:

### Collection Filtering
When someone clicks a collection button, only products from that collection show up. Only one collection can be active at a time. Think of it like a radio button - selecting one automatically deselects the others.

### Tag Filtering  
Tags work differently. Customers can click multiple tags, and the products shown must have ALL the selected tags. This is an "AND" logic, not "OR". So if they select "Blue" and "Medium", they only see products that are both blue AND medium.

### Reset Button
When customers click reset, everything goes back to showing all products.

## Technical Approach

Let me explain how I structured this:

### The Liquid Code
In the section file, I loop through all your collections first to gather every unique tag across all products. This ensures the tag buttons show all available tags, not just tags from the first 20 products. The products themselves are pulled from the main "All Products" collection with a limit you can set.

Each product card gets data attributes that store which collections it belongs to and which tags it has. These attributes look like:
- `data-collections="collection-summer,collection-winter"`
- `data-tags="Blue,Large,Cotton"`

### The JavaScript
The JavaScript is straightforward. When someone clicks a filter button, it:
1. Updates which filters are active
2. Loops through all product cards
3. Checks each card's data attributes against the active filters
4. Shows or hides the card based on whether it matches

I added console logs so you can open the browser developer tools and see exactly what's happening when filters are clicked.

### The CSS
The styling is kept simple with standard CSS. I used flexbox for the filter buttons and CSS Grid for the product layout. The grid automatically adjusts based on screen size:
- Desktop: Shows 4 columns
- Tablet: Shows 3 columns  
- Mobile: Shows 2 columns

## Questions?

If something isn't working right, send me:
1. A screenshot of what you're seeing
2. The browser console output
3. Let me know which products/collections you're testing with

I can then help troubleshoot and adjust the code if needed.