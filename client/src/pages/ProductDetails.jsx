import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Rating from '../components/Rating';
import api from '../services/api';
import { Loader2, Minus, Plus, ShoppingCart, ArrowLeft, AlertCircle, CheckCircle2 } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState(null);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [reviewLoading, setReviewLoading] = useState(false);

  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, reviewSuccess]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const submitReviewHandler = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    setReviewError(null);
    try {
      await api.post(`/products/${id}/reviews`, {
        rating,
        comment,
      });
      setReviewSuccess(true);
      setRating(0);
      setComment('');
      setReviewLoading(false);
    } catch (err) {
      setReviewError(err.response?.data?.message || err.message);
      setReviewLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center font-medium border border-red-100">
        Product not found
      </div>
    );
  }

  return (
    <div className="py-6">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="aspect-square bg-gray-50 flex items-center justify-center p-8 md:p-12">
            <img 
              src={product.image} 
              alt={product.name} 
              className="max-h-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Product Info */}
          <div className="p-8 md:p-12 md:pl-0 flex flex-col justify-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-indigo-600 font-semibold">{product.brand}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
              <Rating value={product.rating} text={`${product.numReviews} reviews`} />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
              <span className="text-gray-500">{product.category}</span>
            </div>
            
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${product.countInStock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            
            <div className="text-4xl font-black text-gray-900 mb-8">
              ₹{product.price.toFixed(2)}
            </div>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>
            
            {product.countInStock > 0 && (
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden h-14 w-32 shrink-0">
                  <button 
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-4 h-full bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 flex items-center justify-center font-semibold text-lg text-gray-900 h-full border-x border-gray-300 bg-white">
                    {qty}
                  </div>
                  <button 
                    onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                    className="px-4 h-full bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-indigo-600 text-white h-14 rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 font-bold text-lg"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Add to Cart
                </button>
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4 text-sm mt-auto pt-8 border-t border-gray-100">
              <div>
                <span className="text-gray-500 block mb-1">Category</span>
                <span className="font-semibold text-gray-900">{product.category}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Stock Level</span>
                <span className="font-semibold text-gray-900">{product.countInStock} units</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Customer Reviews</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Write a Review</h3>
              
              {reviewError && (
                <div className="mb-6 bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="font-medium text-sm">{reviewError}</p>
                </div>
              )}
              
              {reviewSuccess && (
                <div className="mb-6 bg-green-50 border border-green-100 text-green-700 p-4 rounded-xl flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="font-medium text-sm">Review submitted successfully!</p>
                </div>
              )}
              
              {user ? (
                <form onSubmit={submitReviewHandler} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-900"
                      required
                    >
                      <option value="">Select a rating...</option>
                      <option value="1">1 - Poor</option>
                      <option value="2">2 - Fair</option>
                      <option value="3">3 - Good</option>
                      <option value="4">4 - Very Good</option>
                      <option value="5">5 - Excellent</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Comment</label>
                    <textarea
                      rows="4"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-900 resize-none"
                      placeholder="Share your thoughts about this product..."
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    disabled={reviewLoading}
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 flex items-center justify-center gap-2"
                  >
                    {reviewLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    Submit Review
                  </button>
                </form>
              ) : (
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center">
                  <p className="text-gray-600 mb-4">Please sign in to write a review.</p>
                  <Link to={`/login?redirect=/product/${id}`} className="inline-block bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
                    Sign In
                  </Link>
                </div>
              )}
            </div>
            
            <div className="md:col-span-7">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Reviews ({product.numReviews})</h3>
              
              {product.reviews.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
                </div>
              ) : (
                <div className="space-y-6 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                  {product.reviews.map((review) => (
                    <div key={review._id} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <strong className="text-gray-900 block">{review.name}</strong>
                          <Rating value={review.rating} />
                        </div>
                        <span className="text-xs text-gray-400 font-medium bg-white px-2.5 py-1 rounded-full border border-gray-100">
                          {review.createdAt.substring(0, 10)}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-3 text-sm leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
