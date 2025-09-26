# Test Roles

![screenshot](images/1.png)

Monorepository with separate back-end and front-end. 

* Back-end: Nest.js, PrismaORM (sqlite). 

* Front-end: Vite, React, Antd, react-query

## Instalation
 - **"npm run install:all"**

## Start app for development
 - **"npm run start:dev"**
 - open **"http://localhost:5173"** in browser

 ## Assumptions and tradeoffs
 1) The filter in the table only works with data passed to the dataSource parameter. It is set to “data” from useQuery. This is necessary, but it prevents the data from being updated on the client without refetch. You can use queryClient.setQueryData, but it is better to use some kind of Store (redux, mobx, recoil). In this example, refetch is used (which is, of course, redundant).
2) A better option would be to save roles when the Save button is clicked in the Dropdown menu (or on the onBlur event on the input field), rather than on every click.
