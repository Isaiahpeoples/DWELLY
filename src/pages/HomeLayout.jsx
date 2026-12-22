import { Outlet, useNavigation } from 'react-router-dom'
import { Navbar, Loading, Header, Footer } from '../components'

const HomeLayout = () => {
  const navigation = useNavigation()
  const isPageLoading = navigation.state === 'loading'
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navbar />
      {isPageLoading ? (
        <Loading />
      ) : (
        <section className="align-element py-10 lg:py-20 flex-1">
          <Outlet />
        </section>
      )}
      <Footer />
    </div>
  )
}

export default HomeLayout
