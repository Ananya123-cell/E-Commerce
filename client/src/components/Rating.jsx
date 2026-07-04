import { Star } from 'lucide-react';

const Rating = ({ value, text }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex text-yellow-400">
        {[1, 2, 3, 4, 5].map((index) => (
          <span key={index}>
            {value >= index ? (
              <Star className="w-4 h-4 fill-current" />
            ) : value >= index - 0.5 ? (
              <div className="relative w-4 h-4">
                <Star className="w-4 h-4 absolute text-gray-300" />
                <div className="absolute overflow-hidden w-[50%]">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            ) : (
              <Star className="w-4 h-4 text-gray-300" />
            )}
          </span>
        ))}
      </div>
      {text && <span className="text-sm text-gray-500 font-medium">{text}</span>}
    </div>
  );
};

export default Rating;
