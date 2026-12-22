import { FormInput, SubmitBtn, Header, Navbar, Footer } from '../components'
import { Form, redirect, Link } from 'react-router-dom'
import { customFetch } from '../utils'
import { toast } from 'react-toastify'

export const action = async ({ request }) => {
  const formData = await request.formData()
  const data = Object.fromEntries(formData)

  try {
    const response = await customFetch.post('/auth/local/register', data)
    toast.success('Account Created Successfully!')
    return redirect('/login')
  } catch (error) {
    const errorMessage =
      error?.response?.data?.error?.message ||
      'Please Double Check Your Credentials..'

    toast.error(errorMessage)
    return null
  }
}

const Register = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navbar />
      <section className="flex-1 grid place-items-center px-4 py-10">
        <Form
          method="POST"
          className="card w-full max-w-md py-8 px-8 bg-base-100 shadow-lg flex flex-col gap-y-4"
        >
          <h4 className="text-center text-3xl font-bold">Register</h4>
          <FormInput type="text" label="username" name="username" />
          <FormInput type="email" label="email" name="email" />
          <FormInput type="password" label="password" name="password" />
          <div className="mt-4">
            <SubmitBtn text="Register" />
          </div>

          <p className="text-center font-bold">
            Already a Member?
            <Link
              to="/login"
              className="ml-2 link link-hover link-primary capitalize"
            >
              Login
            </Link>
          </p>
        </Form>
      </section>
      <Footer />
    </div>
  )
}

export default Register
