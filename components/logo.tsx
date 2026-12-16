import styles from "./logo.module.css"

const symbol = [
  { d: "M14 8 2 20l12 12", color: "#67e8f9" },
  { d: "M22 37 34 3", color: "#c4b5fd" },
  { d: "M42 8 54 20 42 32", color: "#c084fc" },
]

export function Logo() {
  return (
    <h1 id="logo" className="w-[clamp(15rem,13.5rem+10vw,20rem)] max-w-full sm:-ml-4">
      <span className="sr-only">Alex Kobylinski — The Computer Guy</span>
      <svg viewBox="-16 -16 300 72" className="h-auto w-full" aria-hidden="true">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {symbol.map(({ d, color }, index) => (
            <g key={d} color={color}>
              <path className={styles.neon} d={d} stroke="currentColor" strokeWidth="4" />
              <path
                className={styles.trace}
                d={d}
                pathLength="1"
                stroke="white"
                strokeWidth="2.5"
                style={{ animationDelay: `${index * 0.32}s` }}
              />
            </g>
          ))}
        </g>

        {/* Alex Kobylinski */}
        <path
          fill="none"
          stroke="#c4b5fd"
          strokeWidth="2.4"
          strokeLinecap="square"
          d="M73 16.5 80 5l7 11.5M77 13h6
             M91 5v11.5h10
             M116 5h-11v11.5h11M105 10.75h8
             M120 5q0 5.75 6 5.75T132 5m-12 11.5q0-5.75 6-5.75t6 5.75
             M143 5v11.5m0-5.75h2q8 0 8-5.75m-5 5.75q0 5.75 6 5.75
             M161 5h5q3 0 3 3v5.5q0 3-3 3h-5q-3 0-3-3V8q0-3 3-3Z
             M174 5h8a2.875 2.875 0 0 1 0 5.75a2.875 2.875 0 0 1 0 5.75h-8zM174 10.75h8
             M189 5q0 6 6 6t6-6m-6 6v5.5
             M205 5v11.5h10
             M219 5v11.5
             M224 16.5V6.25l11 9V5
             M250 5h-8a2.875 2.875 0 0 0 0 5.75h5.5a2.875 2.875 0 0 1 0 5.75H239
             M255 5v11.5m0-5.75h2q8 0 8-5.75m-5 5.75q0 5.75 6 5.75
             M270 5v11.5"
        />

        {/* The Computer Guy */}
        <path
          fill="none"
          stroke="#a79ad7"
          strokeWidth="1.6"
          strokeLinecap="square"
          strokeLinejoin="round"
          d="M73 27.5h6m-3 0v8
             M84 27.5v8m5.5-8v8M84 31.5h5.5
             M100 27.5h-5v8h5M95 31.5h4
             M116 27.5h-4l-1.5 1.5v5l1.5 1.5h4
             M122.5 27.5h3l1.5 1.5v5l-1.5 1.5h-3L121 34v-5z
             M132 35.5v-8l3.5 5 3.5-5v8
             M144 35.5v-8h4.5L150 29v2l-1.5 1.5H144
             M155 27.5V34l1.5 1.5h3L161 34v-6.5
             M166 27.5h6m-3 0v8
             M182 27.5h-5v8h5m-5-4h4
             M187 35.5v-8h4.5L193 29v1.5l-1.5 1.5H187m3 0 3 3.5
             M209 27.5h-4l-1.5 1.5v5l1.5 1.5h4v-4h-2
             M214 27.5V34l1.5 1.5h3L220 34v-6.5
             M225 27.5l3 4.5 3-4.5m-3 4.5v3.5"
        />
      </svg>
    </h1>
  )
}
