# TODO: Fix Userdetails Page to Use Single State 'userdetail'

## Steps to Complete

- [x] Update `src/component/authContext.tsx`:

  - Change `user` state to `userdetail` as an object `{ name: string, email: string }`.
  - Update `setUser` to `setUserdetail` that takes the object.
  - Update the interface and provider accordingly.

- [x] Update `src/component/Userdetails.tsx`:

  - Change accesses from `auth.name` and `auth.user` to `auth.userdetail.name` and `auth.userdetail.email`.

- [x] Update `src/component/Loginpage.tsx`:

  - Add local state for `name` and `email` using `useState`.
  - Define `handleNameChange` and `handleEmailChange` functions.
  - In `handleSubmit`, call `auth.setUserdetail({ name, email })`.
  - Update input values to use local state.
  - Fix hook order to avoid ESLint errors.

- [ ] Test the application:
  - Run the app and verify login sets userdetail correctly.
  - Check Userdetails page displays name and email properly.
