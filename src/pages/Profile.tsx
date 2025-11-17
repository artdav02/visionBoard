import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Package, Settings, Edit2, Save, X, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Profile: React.FC = () => {
  const { user, logout, updateUser, orders } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'settings'>('profile')
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  if (!user) {
    navigate('/login')
    return null
  }

  const handleSave = () => {
    if (editData.name.trim() === '' || editData.email.trim() === '') {
      toast.error('Name and email are required')
      return
    }

    if (editData.newPassword) {
      if (editData.newPassword !== editData.confirmPassword) {
        toast.error('New passwords do not match')
        return
      }
      if (editData.currentPassword !== user.password) {
        toast.error('Current password is incorrect')
        return
      }
      updateUser({
        name: editData.name,
        email: editData.email,
        password: editData.newPassword
      })
      toast.success('Profile and password updated successfully')
    } else {
      updateUser({
        name: editData.name,
        email: editData.email
      })
      toast.success('Profile updated successfully')
    }

    setIsEditing(false)
    setEditData({
      name: user.name,
      email: user.email,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditData({
      name: user.name,
      email: user.email,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'shipped':
        return 'bg-blue-100 text-blue-800'
      case 'processing':
        return 'bg-yellow-100 text-yellow-800'
      case 'pending':
        return 'bg-gray-100 text-gray-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-neutral-50 to-stone-100 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-stone-900 mb-2">My Profile</h1>
          <p className="text-stone-600">Manage your account settings and view your order history</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl border border-stone-200 mb-6 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-stone-900 to-stone-700 p-8">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {getInitials(user.name)}
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white mb-2">{user.name}</h2>
                <p className="text-stone-200">{user.email}</p>
                <p className="text-stone-300 text-sm mt-1">
                  Member since {formatDate(user.createdAt)}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-all duration-200 flex items-center gap-2 backdrop-blur-sm"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-stone-200">
            <div className="flex gap-2 px-8 pt-6">
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-6 py-3 font-semibold transition-all duration-200 border-b-2 ${
                  activeTab === 'profile'
                    ? 'border-stone-900 text-stone-900'
                    : 'border-transparent text-stone-600 hover:text-stone-900'
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-6 py-3 font-semibold transition-all duration-200 border-b-2 relative ${
                  activeTab === 'orders'
                    ? 'border-stone-900 text-stone-900'
                    : 'border-transparent text-stone-600 hover:text-stone-900'
                }`}
              >
                Orders
                {orders.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {orders.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-6 py-3 font-semibold transition-all duration-200 border-b-2 ${
                  activeTab === 'settings'
                    ? 'border-stone-900 text-stone-900'
                    : 'border-transparent text-stone-600 hover:text-stone-900'
                }`}
              >
                Settings
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-stone-900">Personal Information</h3>
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-all duration-200 flex items-center gap-2"
                    >
                      <Edit2 size={18} />
                      Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 border-2 border-stone-300 text-stone-700 rounded-lg font-medium hover:bg-stone-50 transition-all duration-200 flex items-center gap-2"
                      >
                        <X size={18} />
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-all duration-200 flex items-center gap-2"
                      >
                        <Save size={18} />
                        Save
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                      />
                    ) : (
                      <div className="flex items-center gap-3 px-4 py-3 bg-stone-50 rounded-lg">
                        <User className="text-stone-400" size={20} />
                        <span className="text-stone-900">{user.name}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-2">
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                      />
                    ) : (
                      <div className="flex items-center gap-3 px-4 py-3 bg-stone-50 rounded-lg">
                        <Mail className="text-stone-400" size={20} />
                        <span className="text-stone-900">{user.email}</span>
                      </div>
                    )}
                  </div>

                  {isEditing && (
                    <div className="pt-4 border-t border-stone-200 space-y-4">
                      <h4 className="font-semibold text-stone-900">Change Password</h4>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          Current Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400" size={20} />
                          <input
                            type="password"
                            value={editData.currentPassword}
                            onChange={(e) => setEditData({ ...editData, currentPassword: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                            placeholder="Enter current password"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          New Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400" size={20} />
                          <input
                            type="password"
                            value={editData.newPassword}
                            onChange={(e) => setEditData({ ...editData, newPassword: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                            placeholder="Enter new password"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-700 mb-2">
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400" size={20} />
                          <input
                            type="password"
                            value={editData.confirmPassword}
                            onChange={(e) => setEditData({ ...editData, confirmPassword: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none transition-colors duration-200 text-stone-900"
                            placeholder="Confirm new password"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-stone-900 mb-6">Order History</h3>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="mx-auto text-stone-300 mb-4" size={64} />
                    <p className="text-stone-600 text-lg">No orders yet</p>
                    <p className="text-stone-500 mt-2">Start shopping to see your orders here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border-2 border-stone-200 rounded-lg p-6 hover:border-stone-300 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <p className="font-semibold text-stone-900">Order #{order.id.slice(-8)}</p>
                            <p className="text-sm text-stone-600 mt-1">{formatDate(order.createdAt)}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                            <span className="text-lg font-bold text-stone-900">${order.total.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex items-center gap-4 text-sm">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-16 h-16 object-cover rounded-lg"
                                />
                              )}
                              <div className="flex-1">
                                <p className="font-medium text-stone-900">{item.name}</p>
                                <p className="text-stone-600">Quantity: {item.quantity}</p>
                              </div>
                              <p className="font-semibold text-stone-900">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          ))}
                        </div>
                        {order.shippingAddress && (
                          <div className="mt-4 pt-4 border-t border-stone-200">
                            <p className="text-sm font-semibold text-stone-700 mb-1">Shipping Address:</p>
                            <p className="text-sm text-stone-600">
                              {order.shippingAddress.name}, {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.zipCode}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-stone-900 mb-6">Settings</h3>
                <div className="space-y-4">
                  <div className="border-2 border-stone-200 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Settings className="text-stone-600" size={24} />
                      <h4 className="text-lg font-semibold text-stone-900">Account Settings</h4>
                    </div>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-stone-700">Email Notifications</span>
                        <input type="checkbox" className="w-5 h-5 text-stone-900 border-stone-300 rounded focus:ring-stone-400" defaultChecked />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-stone-700">Order Updates</span>
                        <input type="checkbox" className="w-5 h-5 text-stone-900 border-stone-300 rounded focus:ring-stone-400" defaultChecked />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-stone-700">Marketing Emails</span>
                        <input type="checkbox" className="w-5 h-5 text-stone-900 border-stone-300 rounded focus:ring-stone-400" />
                      </label>
                    </div>
                  </div>

                  <div className="border-2 border-stone-200 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Package className="text-stone-600" size={24} />
                      <h4 className="text-lg font-semibold text-stone-900">Shipping Preferences</h4>
                    </div>
                    <div className="space-y-3">
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-stone-700">Express Shipping</span>
                        <input type="checkbox" className="w-5 h-5 text-stone-900 border-stone-300 rounded focus:ring-stone-400" />
                      </label>
                      <label className="flex items-center justify-between cursor-pointer">
                        <span className="text-stone-700">Save Shipping Address</span>
                        <input type="checkbox" className="w-5 h-5 text-stone-900 border-stone-300 rounded focus:ring-stone-400" defaultChecked />
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile

