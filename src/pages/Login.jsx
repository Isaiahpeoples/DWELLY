import { FormInput, SubmitBtn, Header, Navbar, Footer } from '../components'
import { Form, Link, redirect, useNavigate } from 'react-router-dom'
import { customFetch } from '../utils'
import { toast } from 'react-toastify'
import { loginUser } from '../features/user/userSlice'
import { useDispatch } from 'react-redux'

const GUEST_EMAIL = 'test@test.com'
const GUEST_PASSWORD = 'secret'

export const action =
  (store) =>
  async ({ request }) => {
    const formData = await request.formData()
    const data = Object.fromEntries(formData)

    try {
      const response = await customFetch.post('/auth/local', data)
      store.dispatch(loginUser(response.data))
      toast.success('Logged in Successfully!')
      return redirect('/')
    } catch (error) {
      console.log(error)
      const errorMessage =
        error?.response?.data?.error?.message ||
        'Please Double Check Your Credentials..'
      toast.error(errorMessage)
      return null
    }
  }

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const loginAsGuestUser = async () => {
    try {
      const response = await customFetch.post('/auth/local', {
        identifier: GUEST_EMAIL,
        password: GUEST_PASSWORD,
      })
      dispatch(loginUser(response.data))
      toast.success('Welcome Guest User!')
      navigate('/')
    } catch (error) {
      console.log(error)
      toast.error('Guest User Login Error..Please Try Later..')
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navbar />
      <section className="flex-1 grid place-items-center px-4 py-10">
        <Form
          method="post"
          className="card w-full max-w-md p-8 bg-base-100 shadow-lg flex flex-col gap-y-4"
        >
          <h4 className="text-center text-4xl sm:text-5xl font-bold">Login</h4>
          <FormInput type="email" label="email" name="identifier" />
          <FormInput type="password" label="password" name="password" />
          <div className="mt-4">
            <SubmitBtn text="Login" />
          </div>
          <div className="rounded-box border-2 border-primary bg-base-200 p-4 flex flex-col gap-y-3">
            <p className="text-center text-sm font-bold uppercase tracking-wide">
              Test / demo
            </p>
            <button
              type="button"
              className="btn btn-primary btn-block font-bold text-lg"
              onClick={loginAsGuestUser}
            >
              Guest User
            </button>
            <p className="text-center text-sm leading-6">
              Use this demo button to sign in as a guest and try checkout.
            </p>
          </div>
          <p className="text-center font-bold">
            Not a Member Yet?
            <Link
              to="/register"
              className="ml-2 link link-hover link-primary capitalize"
            >
              Register
            </Link>
          </p>
        </Form>
      </section>
      <Footer />
    </div>
  )
}

export default Login
