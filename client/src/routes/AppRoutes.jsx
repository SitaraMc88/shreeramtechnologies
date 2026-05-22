import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import ProductDetail from '../pages/ProductDetail'
import Services from '../pages/Services'
import Projects from '../pages/Projects'
import DemoVideos from '../pages/DemoVideos'
import About from '../pages/About'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'
import AdminLogin from '../pages/Admin/Login'
import AdminDashboard from '../pages/Admin/Dashboard'
import AdminProducts from '../pages/Admin/Products'
import AdminProductForm from '../pages/Admin/ProductForm'
import AdminCategories from '../pages/Admin/Categories'
import AdminCategoryForm from '../pages/Admin/CategoryForm'
import AdminLeads from '../pages/Admin/Leads'
import AdminLeadForm from '../pages/Admin/LeadForm'
import AdminProjects from '../pages/Admin/Projects'
import AdminProjectForm from '../pages/Admin/ProjectForm'
import AdminVideos from '../pages/Admin/Videos'
import AdminVideoForm from '../pages/Admin/VideoForm'
import AdminReviews from '../pages/Admin/Reviews'
import AdminSettings from '../pages/Admin/Settings'
import ProtectedRoute from './ProtectedRoute'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:id" element={<ProductDetail />} />
    <Route path="/services" element={<Services />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/demo-videos" element={<DemoVideos />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/products" element={<AdminProducts />} />
      <Route path="/admin/products/new" element={<AdminProductForm />} />
      <Route path="/admin/products/:id/edit" element={<AdminProductForm />} />
      <Route path="/admin/categories" element={<AdminCategories />} />
      <Route path="/admin/categories/new" element={<AdminCategoryForm />} />
      <Route path="/admin/categories/:id/edit" element={<AdminCategoryForm />} />
      <Route path="/admin/leads" element={<AdminLeads />} />
      <Route path="/admin/leads/new" element={<AdminLeadForm />} />
      <Route path="/admin/projects" element={<AdminProjects />} />
      <Route path="/admin/projects/new" element={<AdminProjectForm />} />
      <Route path="/admin/projects/:id/edit" element={<AdminProjectForm />} />
      <Route path="/admin/videos" element={<AdminVideos />} />
      <Route path="/admin/videos/new" element={<AdminVideoForm />} />
      <Route path="/admin/videos/:id/edit" element={<AdminVideoForm />} />
      <Route path="/admin/reviews" element={<AdminReviews />} />
      <Route path="/admin/settings" element={<AdminSettings />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default AppRoutes
