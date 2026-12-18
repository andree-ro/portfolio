import { traces, nodes, letterA, letterR } from '@/lib/circuit';

// Fondo de pistas. Se refleja a los lados para cubrir pantallas anchas.
export function CircuitField({ id, letters = false, ...props }) {
  return (
    <svg viewBox="0 0 363 211" aria-hidden="true" {...props}>
      <defs>
        <g id={id} fill="none" stroke="#5c6470" strokeWidth="1.1" strokeLinejoin="round">
          <path d={traces} />
          <g fill="#3a3f47">
            {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />)}
          </g>
        </g>
      </defs>
      <use href={`#${id}`} />
      <use href={`#${id}`} transform="scale(-1 1)" />
      <use href={`#${id}`} transform="translate(746 0) scale(-1 1)" />
      {letters && (
        <g fill="none" strokeWidth="5">
          <path d={letterA} stroke="#ffc917" />
          <path d={letterR} stroke="#fff" />
          <circle cx="252" cy="146" r="5" strokeWidth="3" stroke="#ffc917" fill="#3a3f47" />
          <circle cx="270" cy="146" r="5" strokeWidth="3" stroke="#fff" fill="#3a3f47" />
        </g>
      )}
    </svg>
  );
}

export function Monogram(props) {
  return (
    <svg viewBox="192 40 128 124" fill="none" strokeWidth="8" aria-hidden="true" {...props}>
      <path d="M198 164V68L220 46H230L252 68V142M198 106H252" stroke="#ffc917" />
      <path d="M270 142V46H298L314 62V86L298 102H270M292 102L314 124V164" stroke="#fff" />
    </svg>
  );
}
