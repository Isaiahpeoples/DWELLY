const descriptions = {
  1: 'A deep reclining sectional with padded arms and a chaise for stretching out. The fabric holds up to daily use, and the low profile keeps a living room feeling open.',
  2: 'A compact comfort sofa with a soft seat and straight arms. It fits apartments and smaller living rooms without crowding the walkway.',
  3: 'A leather sectional with a wide seat and clean stitching. The hide softens with use and wipes clean after everyday spills.',
  4: 'A dining chair with a curved back and a firm cushion. Pair a set around a table for weeknight meals or longer dinners.',
  5: 'An oak coffee table with a solid top and a lower shelf for books or trays. The grain stays visible under a clear finish.',
  6: 'A king platform bed with a low frame and a wide headboard. It sits close to the floor and leaves room for storage underneath.',
  7: 'A small rainbow chair sized for kids. The rounded back and light frame make it easy to pull up to a table or a play corner.',
  8: 'An office chair with lumbar support, adjustable height, and a breathable back. It is built for long stretches at a desk.',
  9: 'A dining table with a wooden top and sturdy legs. It seats a family meal and keeps its shape through daily use.',
  10: 'A queen upholstered bed with a padded headboard. The fabric softens the room and gives a place to sit up and read.',
  11: 'A kids study desk with a smooth top and room for books, a lamp, and homework. The height suits a growing student.',
  12: 'An L-shaped sectional that turns a corner and seats a group. The chaise end works as a lounge spot or extra seating.',
  13: 'A wingback accent chair with a high back and rolled arms. It gives a reading corner a finished look.',
  14: 'A marble side table with a cool stone top and a slim base. It holds a lamp or a drink beside a sofa or bed.',
  15: 'A storage platform bed with drawers built into the base. It keeps linens close and frees up closet space.',
  16: 'A kids bunk bed with a ladder and guard rail on the top bunk. It saves floor space in a shared room.',
  17: 'A sleeper sofa that opens into a bed for guests. Closed, it works as everyday living-room seating.',
  18: 'A set of bar stools with a footrest and a stable base. They pull up to a kitchen island or a high table.',
  19: 'A narrow console table for an entry or hallway. It holds keys, a lamp, or a small plant without blocking the path.',
  20: 'A kids toy storage unit with open cubbies. Baskets or bins keep toys sorted and easy to put away.',
  21: 'A modern accent chair with a slim frame and a cushioned seat. It adds a second seat without taking over the room.',
}

export const getProductDescription = (id, fallback) => {
  return descriptions[id] || fallback
}
