Simple Node.js Web Server

A simple web server built using Node.js that serves multiple HTML pages, handles routing, serves CSS, and displays a custom 404 page. Ideal for beginners learning server-side JavaScript.



Features

- Serves multiple HTML pages:
  - Home- (`/home`)
  - About- (`/about`)
  - Contact- (`/contact`)
- Custom 404 page for invalid routes
- CSS styling for modern look
- Built with Node.js `http` module
- Asynchronous file handling
- Modular and easy to extend


Screenshots

Screenshot 1: Server Running in Terminal
         Shows: VS Code terminal with server running on port 3000


Screenshot 2: Home Page 
         Shows: Home page with navigation, hero section and features
         Status Code: 200 Ok


Screenshot 3: About Page 
         Shows: About page with company information and statistics
         Status Code: 200 ok


Screenshot 4: Contact Page         
         Shows: Contact page with form and contact informationt
         Status Code: 200 Ok



Screenshot 5: 404 Error Page   
         Shows: Custom 404 error page for invalid routes
         Status Code: 404 Not Found



How It Works

1. Server starts and listens on port 3000.
2. User requests a URL (like `/home` or `/about`).
3. Routing logic determines which HTML file to serve.
4. Server reads the file asynchronously and sends it to the browser.
5. Special routes:
   - `/style.css` serves the CSS file.
   - Unknown routes are handled by `404.html`.

Github repository link: [https://github.com/Virang41/assignment-6---2.git](https://github.com/Virang41/assignment-6---2.git)






