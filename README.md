# Pakistan Technologies — Fast Food SaaS

A responsive sign-in page foundation for the Fast Food SaaS product. This milestone includes the login interface and client-side form validation only; authentication and password recovery are not connected to a backend.

## Requirements

- A modern web browser
- Python 3 (for the optional local preview server)

## Preview

From the project directory, start a local static file server:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`.

The page can also be opened directly from `index.html`; using a local server is recommended for a browser-like preview.

## Included

- Responsive desktop and mobile login UI
- Required email and password fields, with email format and minimum password length validation
- Show/hide password control and remember-me checkbox
- Informational forgot-password and sign-in messages; no credentials or authentication service are included
