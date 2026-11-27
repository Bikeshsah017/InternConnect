# InternConnect — Intern Registration Portal

**Cognifyz IT Solutions · Full Stack Development Internship · Level 1, Task 1**

InternConnect demonstrates HTML Structure and Basic Server Interaction. A visitor enters fictional student details, selects an internship domain, and receives a personalized confirmation page. Express uses the submitted information only while handling that request. The application has no registration database, file storage, or submission logging.

## Objectives and features

Follow a single registration from an HTML control to an HTTP request and back to a rendered page. Practice using labels and native form controls, validating input on the server, and reusing a shared layout. The portal includes a responsive two-column desktop layout, a stacked mobile layout, keyboard focus indicators, reset and submit controls, inline errors, and a confirmation with all seven submitted fields. Six fields are required. The short message is optional.

## Technology

HTML5, CSS3, JavaScript, Node.js, Express, EJS, and npm. Express and EJS are the two direct dependencies.

## Project structure

```text
InternConnect/
├── server.js                 Express setup, field definitions, validation, and routes
├── package.json              Dependency declarations and npm start command
├── package-lock.json         Exact dependency versions for reproducible installs
├── .gitignore                Excludes installed packages, local settings, and logs
├── README.md                 Setup, walkthrough, and demo notes
├── views/
│   ├── index.ejs             Registration controls, retained values, and field errors
│   ├── success.ejs           Personalized confirmation and submitted details
│   └── partials/
│       ├── header.ejs        Document head, stylesheet link, logo, and navigation
│       └── footer.ejs        Shared footer and closing document tags
└── public/
    └── css/
        └── style.css         Colors, typography, form states, and mobile layout
```

## Install and run

The project was tested with Node.js 22.13.1 and npm 10.9.2. Starting from the parent Internship folder, use these PowerShell commands. The explicit `npm.cmd` executable also works when PowerShell restricts npm scripts.

```powershell
cd InternConnect
npm.cmd ci
npm.cmd start
```

Open <http://localhost:3000>. Press Ctrl+C in the server terminal to stop it. Dependencies are already installed in the development workspace, so a subsequent run only needs the start command. The standard command on other shells is `npm start`. To use another port, set the PORT environment variable before starting.

## Follow one submission

1. **GET /** asks Express for the registration page. The route calls `res.render('index', ...)` with empty values and errors. EJS generates the form HTML. The browser separately requests the stylesheet, which `express.static` serves from `public`.
2. The visitor fills the form. Each label identifies a control through its ID. Each control's **name** becomes a key in the request body. For example, the email control sends a value under the key `email`.
3. **POST /submit** sends URL-encoded form data. The `express.urlencoded` middleware runs before the route and makes the parsed fields available in `req.body`. The handler reads the listed fields, trims strings, and checks required values, length limits, email shape, and the allowed domains.
4. Invalid fields return HTTP 422 with the form and its errors. Valid fields reach `res.render('success', { values })`. Inside that template, `<%= values.fullName %>` inserts the name as escaped text. EJS also loops over the fields to build the details list. The browser receives the complete HTML in the POST response.
5. **Back to Registration** requests a fresh form. The success page uses the submitted request only. Returning to the form starts a new registration.

The parser limits body size and parameter count. A repeated field is rejected because the handler expects a single string. An unsupported submission format returns 415. Oversized form data returns 413. Trusted partial files are included with the EJS include syntax so their HTML becomes part of the page. User-entered values use escaped output.

## Manual testing checklist

- [ ] Open the portal, press Tab, and check that labels and visible focus make each control easy to identify. Narrow the window to phone width and check for a single-column form.
- [ ] On a fresh form, type a name and choose Reset. The form should return to its initial values.
- [ ] Submit a blank form. The browser should focus a required field. Try an incomplete email address as well.
- [ ] Enter **Alex River**, **alex@example.com**, **Example College**, **BSc Computing**, **Full Stack Development**, and **HTML, CSS**. Use **Build <accessible> forms.** as the message. Submit and confirm all seven values, including literal angle brackets, appear on the page.
- [ ] In browser developer tools, open Network before submitting. Select the POST to /submit and inspect its Response tab. Find the welcome heading and the escaped message in the returned HTML.
- [ ] Choose Back to Registration and submit again with the optional message empty. Check for “No message provided”.
- [ ] Exercise server validation independently of browser checks. With the server running, execute the command below in another PowerShell window. Expect HTTP 422, inline errors, and the submitted name in the returned form.

```powershell
curl.exe -i -d "fullName=Alex+River" http://localhost:3000/submit
```

## Verification performed

Ten live HTTP checks passed locally. The registration page and stylesheet returned 200. A complete fictional registration and a submission without a message both returned 200. The complete registration response contained the personalized heading, submitted values, and escaped special characters. A blank required field, invalid email/domain pair, and repeated field each returned 422. An unsupported body type returned 415 and an oversized body returned 413. A final GET returned 200. Browser appearance, native reset, and keyboard behavior remain manual checks.

## Requirements and learning outcomes

| Internship requirement | Implementation to demonstrate |
| --- | --- |
| HTML structure with forms | Show the semantic page regions, labels, input types, select, textarea, and submit/reset buttons in index.ejs. |
| Simple Node.js server with Express | Locate app creation, middleware registration, and app.listen in server.js. |
| Endpoint for form submissions | Follow the form action to POST /submit, then identify the validation and response branches. |
| Dynamic HTML generated with EJS | Trace one name from req.body through values into the welcome heading in success.ejs. |

After the walkthrough, practice explaining why the form needs both a name and an ID on each control, why validation runs on the server even with required attributes, and how server rendering produces a personalized page without browser JavaScript.

## Make it yours

Start with one small edit at a time. Change the welcome introduction in index.ejs and reload the page. Change the navy color variable in style.css to try another shade. Add a domain to the domains array in server.js, restart the server, and submit that choice. Both the dropdown and server validation use that array.

## Short demonstration script

“I built InternConnect for Level 1, Task 1. Opening this page sends a GET request. I'll register Alex River using fictional details. When I submit, the browser sends a POST request containing the named form fields. Express parses and checks them, then gives the values to EJS. Here is Alex's name in the confirmation. In the Network panel you can see the same heading in the response HTML. Back to Registration opens a fresh form. The server does not save a registration record.”
