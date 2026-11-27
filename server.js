const express = require('express');
const path = require('node:path');

const app = express();
const port = process.env.PORT || 3000;
const domains = ['Full Stack Development', 'Frontend Development', 'Data Analytics', 'UI/UX Design'];
const fields = [
  { name: 'fullName', label: 'Full name', max: 100, placeholder: 'Your full name' },
  { name: 'email', label: 'Email address', max: 254, placeholder: 'you@example.com' },
  { name: 'college', label: 'College or university', max: 160, placeholder: 'Institution name' },
  { name: 'course', label: 'Course or degree', max: 120, placeholder: 'e.g. BSc Computer Science' },
  { name: 'domain', label: 'Internship domain', max: 80 },
  { name: 'skills', label: 'Skills', max: 250, placeholder: 'e.g. HTML, CSS, JavaScript' },
  { name: 'message', label: 'Short message', max: 600, placeholder: 'What would you like to learn?', optional: true }
];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.fields = fields;
app.locals.domains = domains;
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false, limit: '16kb', parameterLimit: 30 }));

app.get('/', (req, res) => {
  res.render('index', { values: {}, errors: {} });
});

app.post('/submit', (req, res) => {
  res.set('Cache-Control', 'no-store');
  if (!req.is('application/x-www-form-urlencoded')) {
    return res.status(415).send('Please submit the form from the registration page.');
  }

  const values = {};
  const errors = {};
  for (const field of fields) {
    const input = req.body?.[field.name];
    const value = typeof input === 'string' ? input.trim() : '';
    values[field.name] = value;
    if (input !== undefined && typeof input !== 'string') {
      errors[field.name] = 'Enter one value for this field.';
    } else if (!value && !field.optional) {
      errors[field.name] = 'Please complete this field.';
    } else if (value.length > field.max) {
      errors[field.name] = 'Use ' + field.max + ' characters or fewer.';
    }
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter an email address such as alex@example.com.';
  }
  if (values.domain && !domains.includes(values.domain)) {
    errors.domain = 'Choose a domain from the list.';
  }
  if (Object.keys(errors).length) {
    return res.status(422).render('index', { values, errors });
  }
  res.render('success', { values });
});

// Body parser failures arrive here before the route runs.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  res.status(status).send(status === 413 ? 'Form submission is too large.' : 'Unable to process this request.');
});

app.listen(port, () => console.log('InternConnect is available at http://localhost:' + port));
