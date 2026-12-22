import { Link } from 'react-router-dom'

const AdminAccessButton = () => (
  <Link to="/admin/login" aria-label="Admin access" title="Admin access" className="fixed bottom-4 right-4 z-50 w-8 h-8 rounded-full border border-[#bfeaf7]/40 text-[#bfeaf7]/60 flex items-center justify-center hover:text-[#bfeaf7] hover:border-[#bfeaf7] transition-colors">
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
  </Link>
)

export default AdminAccessButton
