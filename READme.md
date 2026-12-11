&#x20;HaulCraft 

&#x20;Truck Shifting Service

This project is a truck shifting service website for Lahore it has 3 pages Home Planner and Registration

&#x20;Home page shows 9 trucks in 3x3 grid the data comes from data.js file. Each record has id, name, category, price, capacity, description and image home page also shows summary total records, lowest price and highest price these values are calculated from data.js using loop, not written by hand in HTML

Planner page is according to assignment user can search by name, filter by category and sort by price search ignores capital letters and extra spaces filter and search work together restore button brings back full list each card has quantity plus and minus buttons quantity cannot go below 0 and cannot go above the smaller value of capacity and maxQtyRule maxQtyRule is made from roll number. My roll number ends with 2 so maxQtyRule is 4, discountRate is 7 percent and serviceCharge is 140 if user adds same truck again, quantity updates instead of making duplicate entry

Planner calculation is done in planner.js file subtotal is price multiplied by quantity for all items discount is only applied when there are 3 or more distinct items service charge is only applied when planner is not empty total is subtotal minus discount plus service charge all money values show 2 decimal places if subtotal is 20000 or above, extra rule shows FREE Loading budget check has 3 cases within budget, exactly on budget and over budget empty budget and negative budget are invalid. Clear button asks confirm first

Registration page has separate registration.js file. It checks name at least 3 characters, email format, phone 11 digits starting with 03, age 16 to 65, date cannot be past, gender radio is required, at least 1 service checkbox is required and comments cannot be more than 200 words. Word count shows live while typing. Errors show in red and success shows in green.

Loop practice file loop-practice.js shows do while and while loop practice.

Style is green and white, no yellow. Buttons are white with green border. Cards are 3 in one line on home and 2 in one line on planner. On mobile they become 1 in one line.

