# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## React is a javascript library which is used to build single page applications
## single page
    --its opposite to multipage application
    --it will reload the page
    --just update the somepart of page
    --thats why its a single page application

## hooks
## useState
    --use to maintain the state of the variable
    --when the state variable value changes, the component will re render
## counter app
    --with counter app we can learn the state of the variable
    --whenever the state changes the component will re render

## livetext app
    -- with help of this we can learn the on change event on state managment live

## image app
    --with this we learned how to import an image
    --and also conditional rendering with ternary opeartor(if test?true :false ) and && only for true

## todo list
    --with the help of this, we learned the useref hook and map,filter functions usage
    --array update in usestate

## useEffect hook is used to perform side actions, we can before mounting and after mounting
    --dependency array helps to render the component based on specific state variable change
    --if no dependecy array, then component will re render every time when the state variable chanages.
## react component life cycle
    --component mounting
    --component updating phase
    -- component unmounting phase

## combined the front end app with backend, with cors headers,
    --now using axios to use apis
    --to maintain the data organised
    --and use in components
    --installed react loader spinner
    -- npm install react-loader-spinner

## react router dom
    --adding router to app to travel over the app using the url
    --adding the browser router to app
    --adding sub urls to apps where you want got
    --npm install react-router-dom

## useContext,Usenavigate,protected route
    --added protection to routes
    --storing jwt token in local storage
    --accessing the token in global context
    --attached the authcontext provider to app
    --so that we can access anywhere in the app
    --added logout functionality
    --after logout the token will deleted in localstorage