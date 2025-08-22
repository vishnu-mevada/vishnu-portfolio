const SingleProject = ({
  name,
  description,
  topic,
  img,
  link,
  techonology,
}) => {
  return (
    <>
      <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-shadow duration-300">
        
        {/* Image Section */}
        <div className="md:w-[55%] w-full h-[250px] md:h-[400px] overflow-hidden">
          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Details Section */}
        <div className="md:w-[45%] w-full p-6 flex flex-col justify-between bg-gradient-to-br from-purple-50 to-purple-100">
          <div>
            {/* Title + Link */}
            <h2 className="font-bold text-2xl text-gray-900 mb-4">{name}</h2>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 bg-purple-200/60 px-3 py-1 rounded-lg hover:bg-purple-300 hover:underline transition"
            >
              Visit here
              <svg viewBox="0 0 112.55 122.88" className="w-4">
                <path
                  fillRule="evenodd"
                  fill="purple"
                  clipRule="evenodd"
                  d="M104.41,6.1c6.26,5.13,6.93,11.83,7.62,13.46l0.34,2.5c0.9,5.39-1.65,12.75-5.58,17.38L89.2,59.84c-6.76,7.84-18.04,10.44-27.48,6.37l-0.03,0.04c3.45,5.63,3.15,9.64,3.46,10.57c0.9,5.41-1.65,12.74-5.58,17.38L41.97,114.6c-8.53,9.89-23.58,11.1-33.53,2.61c-5.04-5.04-7.84-9.31-8.37-16.49c-0.47-6.24,1.53-12.37,5.59-17.18l17.92-20.79c5.01-5.14,7.5-5.86,13.33-7.47l2.5-0.34l10.66,1.56c0.22,0.08,0.44,0.18,0.65,0.27l0.03-0.04c-5.35-8.71-4.57-20.11,2.14-27.97L70.48,8.37c4.11-4.77,9.99-7.71,16.15-8.19c5.37-0.89,12.77,1.64,17.38,5.58L104.41,6.1z"
                />
              </svg>
            </a>

            {/* Description */}
            <p className="text-gray-700 text-sm mt-4">{description}</p>

            {/* Topics */}
            <ul className="mt-4 space-y-2 text-sm font-medium text-gray-900">
              {topic.map((obj, index) => (
                <li key={index} className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="h-4 text-purple-600"
                    viewBox="0 0 32 32"
                  >
                    <path d="M18.85,6.41c.15,.21,.38,.33,.62,.33,.14,0,.29-.04,.42-.13,.34-.23,.43-.7,.2-1.04l-1.08-1.59c-.23-.34-.7-.43-1.04-.2-.34,.23-.43,.7-.2,1.04l1.08,1.59Z" />
                  </svg>
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          {/* Technology */}
          <div className="mt-6">
            <h3 className="font-semibold text-sm text-gray-800">Technology</h3>
            <p className="text-xs text-gray-600">{techonology}</p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-purple-300 w-[15%] md:w-[6%] mx-auto h-1 rounded-full my-8"></div>
    </>
  );
};

export default SingleProject;
