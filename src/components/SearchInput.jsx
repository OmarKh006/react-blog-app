export default function SearchInput({
  value,
  onChange,
  placeholder = "Search",
}) {
  return (
    <div className="relative w-full max-w-55 sm:max-w-60">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-gray-200 bg-[#F4F4F5] py-2 pl-3 pr-9
                   text-sm text-gray-700 placeholder:font-inter placeholder:text-gray-400
                   focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300"
      />
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
      >
        <path
          d="M5.65906 0.75C4.68814 0.75 3.73903 1.03791 2.93174 1.57733C2.12444 2.11674 1.49524 2.88343 1.12368 3.78045C0.752127 4.67746 0.654911 5.66451 0.844328 6.61677C1.03375 7.56904 1.50129 8.44375 2.18783 9.13029C2.87438 9.81684 3.74909 10.2844 4.70135 10.4738C5.65362 10.6632 6.64067 10.566 7.53768 10.1944C8.4347 9.82289 9.20139 9.19368 9.7408 8.38639C10.2802 7.5791 10.5681 6.62998 10.5681 5.65906C10.568 4.35712 10.0508 3.10853 9.1302 2.18792C8.20959 1.26731 6.961 0.750083 5.65906 0.75Z"
          stroke="#52525B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
        />
        <path
          d="M9.32178 9.32156L12.7502 12.75"
          stroke="#52525B"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
