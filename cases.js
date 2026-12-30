/* The live studies reuse the exact artwork already shown in the gallery. */
const studies=(()=>{
const avito=[
 [[174.4,124.7],[268.2,124.7],[221.4,171.6],[315.2,171.6],[127.5,312.2]],
 [[393.3,77.8],[448.7,218.5],[354.8,218.5],[393.3,124.7]],
 [[553,218.5],[506.3,171.6],[553,124.7],[600,171.6],[482.6,171.6]],
 [[693.7,124.7],[646.8,171.6],[693.7,218.5]],
 [[777.3,124.7],[777.3,218.5],[824.1,218.5],[753.9,148.4]],
 [[279.1,325.5],[339.5,265.3],[292.5,218.5],[292.5,363]],
 [[419.2,359],[372.3,312.2],[419.2,265.3],[466.3,312.2],[348.7,312.2]],
 [[513.1,265.3],[513.1,359],[606.8,312.2],[606.8,265.3]],[[560,312.2],[560,359]],
 [[752.7,359],[752.7,312.2],[705.7,359],[658.8,312.2],[705.7,265.3],[752.7,312.2]],
 [[808.4,359],[808.4,265.3],[902.1,359],[949,312.2],[902.1,265.3],[842.6,324.8]],
 [[1039.3,275.4],[1039.3,359]],[[992.5,359],[992.5,265.3],[1086.1,312.2],[1086.1,359]],
 [[242.2,501.8],[336,362.6],[336,501.8]],
 [[398.2,501.8],[398.2,407.8],[492,501.8],[539,454.9],[492,407.8],[432.4,467.5]],
 [[610.3,407.8],[572.2,501.8],[666.1,501.8],[610.3,361.1]],
 [[714.3,407.8],[714.3,501.8],[772.3,472.8]],[[761.1,454.9],[761.1,501.8]]
];
function veil(){
 // Hide only the connecting lines. All dots, numbering and curves remain those of the original.
 const dots=avito.flat().map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.8"/>`).join('');
 const lines=avito.map((pts,i)=>`<polyline pathLength="1" points="${pts.map(p=>p.join(',')).join(' ')}" style="--i:${i}"/>`).join('');
 return `<svg class="veil" viewBox="0 0 1200 619.85294" aria-hidden="true"><defs><mask id="numbers" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="620"><rect width="1200" height="620" fill="white"/><g fill="black">${dots}</g></mask></defs><g fill="none" stroke="#fff" stroke-linejoin="round" stroke-width="5.25" mask="url(#numbers)">${lines}</g></svg>`
}
// Contours sampled directly from the author's Clumsy A–Z sheet (image 92).
const outlines={"A":[[33.1,"M13.3 0.5L11.3 0.5L10 3.5L0 50.5L0.3 51.8L6.3 51.8L7.7 52.5L0 88.5L12 88.5L12.4 63.5L13.3 62.5L19.3 62.5L20.3 62.5L20.9 63.5L21 88.5L32.3 88.8L32.7 85.5L25.8 52.5L26.3 51.8L32.3 51.9L33.1 50.5L26.7 19.5L22.3 0.7ZM12.3 24.4L12.6 45.5L20.3 45.8L21 44.5L21.1 24.5Z"],[32.3,"M11.3 0.5L9.8 1.5L8.9 6.5L0 88.5L11.3 88.8L11.9 80.5L19.3 80.2L20.6 81.5L20.6 87.5L21.3 88.8L31.3 88.8L32.3 87.5L22.8 1.5L21.3 0.5ZM13.3 38.5L11.9 39.5L11.9 53.5L13.3 54.2L20.3 54.2L20.8 39.5L20.3 38.6Z"],[31.7,"M12.4 0.5L10.4 0.5L9.1 3.5L0 88.5L11.4 88.6L11.7 75.5L19.4 75L20.4 75.5L20.8 88.5L31.4 88.9L31.7 83.5L22.4 1.5L21.4 0.5ZM13.4 38.5L11.7 39.5L11.7 64.5L12.4 65.8L19.4 65.9L20.5 64.5L20.4 39.5L19.4 38.5Z"],[32,"M11.3 0.5L9.6 1.5L9.1 4.5L0 88.5L11.3 88.6L11.6 76.5L12.3 75.5L19.3 75.5L20.3 76.5L20.7 88.5L31.3 88.8L32 87.5L31.6 82.5L22.6 1.5L21.3 0.6ZM13.3 38.4L11.8 39.5L11.8 58.5L20.3 58.8L20.7 39.5L19.3 38.5Z"]],"B":[[24.8,"M0.7 0.8L0 1.5L0.3 88.5L24.7 88.6L24.8 39.5L9.7 39.2L9.2 38.5L9.7 35.8L22.1 35.5L22.3 1.5L21.7 0.8ZM9.7 10L9.1 25.5L9.7 26.6L15.7 26.6L16.5 25.5L16.1 23.5L11.9 10.5ZM9.7 48.5L9.1 78.5L10.7 79.6L12.1 78.5L16 65.5L16 50.5L15.7 48.8L14.7 48.5Z"],[25,"M0.6 0.8L0 1.5L0.2 88.5L24.6 88.7L25 54.5L9.1 53.5L9.1 37.5L9.6 35.8L24.7 35.5L25 1.5L23.6 0.9ZM9.6 10L9.1 25.5L9.6 26.5L13.6 26.5L14.9 24.5L19.3 10.5ZM9.6 63.1L9.1 65.5L9.6 79.5L18.6 79.6L18.9 77.5L14.1 63.5Z"],[27.1,"M1.1 0.5L0 1.5L0.1 87.5L1.1 88.8L26.1 88.8L27.1 87.5L27.1 26.5L22.6 25.5L22.6 1.5L22.1 0.4ZM10.1 9.9L9.4 10.5L9.3 25.5L16.1 26L16.6 24.5L12.5 11.5L12.1 10.5ZM10.1 35.1L9.4 36.5L9.3 64.5L17.1 65L18.1 64.5L18.1 36.5L17.1 35.2Z"],[25.6,"M18.5 0.5L0.5 0.5L0 1.5L0.5 88.8L24.5 88.8L25.5 87.5L25.5 41.5L24.5 40.6L10.5 40.5L9.1 39.5L9.5 36.4L24.5 36.2L25.6 35.5L25.5 1.5L24.5 0.6ZM9.5 10.1L9.1 26.5L15.5 27L16.2 26.5L16.2 10.5L15.5 9.8ZM9.5 50.1L9.2 71.5L15.5 72L16.2 71.5L16.2 50.5L15.5 49.8Z"],[25.8,"M13.5 0.5L0.5 0.5L0 1.5L0.5 88.8L17.9 88.5L25.8 63.5L25.5 45.8L10.5 45.5L9.1 44.5L9.4 41.5L10.5 41.1L24.5 41.2L25.8 40.5L25.7 25.5L18.7 2.5L17.5 0.5ZM9.5 17.4L9.2 31.5L16.5 32L16.9 26.5L14.9 19.5L13.5 17.1ZM9.5 55.1L9.3 71.5L13.5 71.8L14.7 70.5L16.8 63.5L17 55.5L15.5 54.8Z"]],"C":[[25.1,"M0.7 0.8L0 1.5L0.3 88.5L24.7 88.6L24.7 63.2L16.7 63.4L12.1 78.5L9.7 79.6L9.2 78.5L9.2 10.5L9.7 10L12 10.5L16.7 26L24.7 26.2L25.1 1.5L23.7 0.8Z"]],"D":[[29.3,"M0.3 0.4L0 88.5L19.3 88.8L20.6 86.5L29.3 44.5L25.5 25.5L20.6 2.5L19.3 0.5ZM9.3 23.8L8.6 24.5L8.6 63.5L9.3 64.8L16.3 64.9L17.4 63.5L17.4 25.5L16.3 23.8Z"],[31.4,"M2.3 0.5L0 1.5L0 87.5L0.3 88.6L1.3 88.8L20.3 88.6L27.9 53.5L31.3 51.5L31.4 36.5L28 35.5L20.3 0.7ZM9.3 24.2L9 64.5L17.3 64.9L17.8 24.5Z"],[25.1,"M3.5 0.5L0.5 0.5L0 1.5L0.1 88.5L24.5 88.8L25.1 86.5L25.1 1.5L24.5 0.5ZM9.5 10L9.1 78.5L10.5 79.6L12 78.5L16.1 64.5L16.2 25.5L11.9 10.5Z"],[25.7,"M3.5 0.5L0.5 0.5L0 1.5L0.1 88.5L17.5 88.8L25.7 63.5L25.7 25.5L17.5 0.5ZM9.5 10L9.1 78.5L10.5 79.6L12.1 78.5L16.8 63.5L16.8 26.5L12 10.5Z"],[25.7,"M1 0.5L0 1.5L0.1 87.5L1 88.9L17 88.7L18.5 86.5L25.7 62.5L25.5 25.5L18 1.3L17 0.5ZM10 17.1L9.3 18.5L9.4 70.5L10 71.8L13 71.8L14.5 70.5L16.7 62.5L16.7 26.5L14 17.7Z"]],"E":[[24.7,"M1 0.4L0 1.5L0 87.5L1 88.8L24 88.9L24.6 87.5L24.7 65.5L24 63L16.5 63.5L12 78.5L10 79.6L9.3 78.5L9.3 51.5L10 50.5L17 50.5L17.6 49.5L17.7 38.5L17 37.5L10 37.4L9.3 36.5L9.3 10.5L11 9.8L11.8 10.5L16.3 25.5L17 26.2L24 26.2L24.6 25.5L24.6 1.5L24 0.4Z"],[25.8,"M1.3 0.5L0 1.5L0.2 88.5L24.3 88.8L25.3 87.5L25.3 63.5L24.3 62.8L17.3 62.9L12.3 78.2L11.3 79.5L9.4 78.5L9.3 53.5L11.3 52.8L25.3 52.8L25.8 38.5L25.3 36.1L10.3 36.2L9.4 35.5L9.3 14.5L9.4 10.5L11.3 9.8L12.6 11.5L17.3 26.3L24.5 26.5L25.4 25.5L25.3 1.5L24.3 0.4Z"],[25,"M0.3 0.5L0 88.5L24.3 88.8L25 87.5L25 63.5L24.3 62.8L17.3 62.8L16.6 63.5L11.9 78.5L10.3 79.5L9 78.5L9 53.5L16.8 52.5L17 38.5L16.3 36.1L10.3 36.2L9 35.5L9 11.5L9.3 10.1L11.8 10.5L17.2 26.5L24.3 26.6L25 25.5L25 1.5L24.3 0.4Z"],[25,"M1 0.5L0 1.5L0 87.5L1 88.8L24 88.9L25 87.5L25 63.5L24 62.9L17 62.9L12 78.3L11 79.5L9 78.5L9 53.5L11 52.8L11.7 51.5L11.7 39.5L11.5 36.5L9.1 35.5L9 11.5L9.1 10.5L11 9.8L12.4 11.5L17 26.2L24 26.5L25 25.5L25 1.5L24 0.5Z"],[25.2,"M0.7 0.4L0 1.5L0.3 88.5L23.7 88.9L25 87.5L24.7 63L17.7 62.8L16.7 63.4L12.1 78.5L9.7 79.6L9.2 78.5L9.7 57.5L24.7 57.6L25.2 56.5L25.2 33.5L24.7 31.6L23.7 31.4L9.6 31.5L9.2 11.5L9.7 9.8L12 10.5L16.7 26.2L24.7 26.2L25 1.5L23.7 0.5Z"]],"F":[[22.2,"M0.7 0.4L0 1.5L0 87.5L0.7 88.8L8.7 88.8L9.1 46.5L9.7 45.8L18.7 45.8L19.1 44.5L18.7 36.5L9.7 36.5L9.1 35.5L9.1 10.5L10.7 9.8L11.9 10.5L16.6 25.5L21.7 26L22.2 1.5L21.7 0.4Z"]],"G":[[25.4,"M1.1 0.5L0.1 1.5L0 5.5L0.1 87.5L0.4 88.5L2.1 88.9L24.1 88.9L25.4 87.5L25.1 46.4L12.5 46.5L12.1 62.5L17.1 63.5L12.1 79.3L10.1 79.6L9.4 78.5L9.4 10.5L10.1 9.8L12.5 10.5L17.1 25.9L25.1 26.2L25.4 1.5L24.1 0.5Z"],[25,"M0.3 0.4L0 88.5L24.3 88.8L25 87.5L25 38.5L24.3 37.2L12 37.5L11.8 62.5L12.3 63.2L16.5 63.5L12.6 77.5L11.3 79.6L9.3 79.3L9 78.5L9 11.5L9.3 10L11.3 9.8L12 10.5L17.3 26.5L24.3 26.5L25 25.5L24.9 1.5L24.3 0.4Z"],[22.6,"M1.1 0.4L0 1.5L0.1 87.5L1.1 88.8L22.1 88.8L22.1 37.2L12.7 37.5L12.4 62.5L16.7 63.5L12.4 78.5L10.1 79.6L9.4 78.5L9.4 10.5L10.1 9.8L12.4 10.5L17.1 25.6L18.1 26.5L22.1 26.5L22.6 1.5L22.1 0.4Z"]],"H":[[34.3,"M0.3 0.4L0 88.5L8.8 88.5L9.3 80.1L23.3 79.8L25 80.5L25.3 88.6L33.3 88.8L34.3 87.5L34.3 1.5L33.3 0.5L26.3 0.5L25 1.5L24.7 53.5L10.3 53.8L9 52.5L9 1.5L8.3 0.5Z"],[25.2,"M4.5 0.4L0.5 0.5L0 1.5L0.2 88.5L8.5 88.8L9.4 80.5L15.5 80.4L16.2 81.5L16.5 88.6L24.5 88.8L25.1 87.5L25.2 1.5L24.5 0.4L17.5 0.5L16.1 1.5L16.2 53.5L15.5 54.5L9.5 54.6L8.9 52.5L9 1.5L8.5 0.4Z"],[25.6,"M1 0.5L0 1.5L0 87.5L1 88.8L9 88.6L9.3 76.5L10 75.8L16 75.8L16.7 88.5L25 88.8L25.6 87.5L25.6 1.5L25 0.4L17 0.4L16.5 1.5L16.5 58.5L10 59L9.3 58.5L9.3 1.5L8 0.5Z"],[25.7,"M1.4 0.4L0 1.5L0.2 88.5L9.1 88.5L9.3 75.5L15.4 75L16.3 75.5L16.7 88.5L25.4 88.6L25.7 1.5L24.4 0.5L17.4 0.4L16.3 1.5L16.3 64.5L15.4 65.9L10.4 65.8L9.3 63.5L9.3 1.5L8.4 0.5Z"],[29.8,"M0.3 0.4L0 88.5L8.8 88.5L9 59.5L10.3 58.8L19.3 58.8L20.7 59.5L20.9 88.5L29.3 88.8L29.8 1.5L29.3 0.4L21.3 0.4L20.7 1.5L20.7 41.5L10.3 42L9 41.5L9 1.5L8.3 0.4Z"]],"I":[[9.2,"M0.7 0.4L0 1.5L0 87.5L0.7 88.8L8.7 88.8L9.2 1.5L8.7 0.5Z"]],"J":[[22.1,"M14.7 0.5L13 1.5L13 78.5L11.7 79.5L10.1 78.5L5.2 63.5L0 63.5L0 87.5L0.7 88.9L22 88.5L22.1 1.5L21.7 0.6Z"]],"K":[[25,"M1.6 0.5L0 1.5L0.2 88.5L9.1 88.5L9.6 49.4L11.3 50.5L15.5 88.5L24.6 88.8L25 86.5L20.1 39.5L24 1.5L22.6 0.5L15.6 0.5L14.3 1.5L11.3 30.5L10.6 31.5L9.6 31.5L9.1 1.5L8.6 0.6Z"],[32.4,"M5 0.5L1 0.6L0 2.5L0 87.5L1 88.8L16.5 88.5L20.8 51.5L22 50.4L23.4 51.5L23.6 88.5L32 88.9L32.4 41.5L23 41.2L22.2 40.5L26.5 1.5L25 0.4L18 0.5L16.6 1.5L11.4 49.5L10 50.2L9 48.5L9 1.5L8 0.5Z"]],"L":[[22,"M6 0.5L1 0.5L0.3 1.5L0 87.5L1 88.8L22 88.7L22 63.2L16.8 63.5L12.1 78.5L10 79.6L9 78.5L9 1.5L8 0.6Z"]],"M":[[53.2,"M18.7 0.5L0.7 0.5L0 1.5L0 87.5L0.7 88.2L8.7 88.1L9.2 87.5L9.1 10.5L10.7 9.8L12 13.5L20.3 88.5L32.9 88.5L41.3 12.5L41.6 10.5L42.7 9.9L43.7 10L44 11.5L44 87.5L44.7 88.2L52.7 88.2L53.2 87.5L53.1 1.5L51.7 0.5L31.7 0.6L30.7 1.5L30.7 49.5L29.7 50.5L22.7 50.6L22.2 1.5L21.7 0.5Z"]],"N":[[40.5,"M7 0.5L1 0.5L0 1.5L0.3 88.5L8 88.8L9.3 87.5L9.3 10.5L9.5 9.5L11 9.1L12.3 15.5L20.5 88.5L40 88.9L40.5 1.5L39 0.4L32 0.6L31.3 1.5L31.4 79.5L23 80L22.3 79.5L22.3 76.5L22.3 1.5L21 0.5Z"],[40.2,"M1.5 0.5L0 1.5L0.1 88.5L8.5 88.9L9.2 87.5L9.1 10.5L9.3 9.5L10.5 9.2L11.8 12.5L20.3 88.5L39.5 88.9L40.2 87.5L40.1 1.5L38.5 0.4L31.5 0.6L31 1.5L31 49.5L30.5 50.2L22.5 50.2L22.1 1.5L20.5 0.5Z"],[36.3,"M17 0.5L1 0.5L0 1.5L0.1 87.5L1 88.8L4 88.8L9 88.6L9.3 87.5L9.3 10.5L9.5 9.5L11 9.1L12.3 14.5L20.6 88.5L36 88.6L36.3 1.5L35 0.5L33 0.4L25 0.5L24.4 1.5L30 49.5L29 50.1L23 50.2L22.3 49.5L22.3 1.5L21 0.5Z"],[37,"M17.6 0.5L0.6 0.5L0 1.5L0.2 88.5L8.6 88.9L9.2 87.5L9.6 9.1L11 9.5L12 15.5L20.3 88.5L36.6 88.7L37 1.5L35.6 0.5L30.6 0.5L28.6 0.5L27.7 1.5L27.7 49.5L26.6 50.2L22.6 50.2L21.9 49.5L22.1 1.5L21.6 0.6Z"],[43,"M1.5 0.5L0 1.5L0.1 88.5L8.5 88.9L9.2 87.5L9.1 11.5L9.3 9.5L10.5 9.1L11.9 11.5L20.2 87.5L21.5 88.8L32.5 88.8L33.7 84.5L43 1.5L42.5 0.5L32.5 0.5L31.1 1.5L31 49.5L30.5 50.2L23.5 50.1L22.5 49.9L22.1 48.5L22.5 1.5L21.5 0.5Z"]],"O":[[32.8,"M14.8 0.5L9.8 0.6L8.4 3.5L0 44.5L9.3 88.5L22.8 88.8L24 86.5L32.8 44.5L23.7 1.5L22.8 0.5ZM12.8 23.8L12.1 24.5L12.1 63.5L12.8 64.9L19.8 64.9L20.5 63.5L20.5 24.5L19.8 23.8Z"],[25.1,"M6.7 0.5L0.7 0.6L0 1.5L0 87.5L0.7 88.9L24.7 88.9L25.1 1.5L23.7 0.5ZM9.7 24.1L9 25.5L9 64.5L15.7 65L16.2 25.5L15.7 24.2Z"],[25.5,"M5 0.5L1 0.5L0 1.5L0 87.5L1 88.8L25 88.9L25.5 1.5L25 0.5ZM10 17.1L9.3 18.5L9.3 71.5L15 72L16.3 71.5L16.3 18.5L16.1 17.5L15 17.1Z"],[25.3,"M0.6 0.5L0 1.5L0.2 88.5L24.6 88.9L25.3 87.5L25.3 1.5L24.6 0.5ZM9.6 9.8L9.1 78.5L9.6 79.5L15.6 79.5L16.2 10.5L15.6 9.8Z"]],"P":[[25,"M0.5 0.9L0 87.5L0.5 88.9L8.5 88.9L9.1 87.5L9.1 54.5L10.5 53.8L24.8 53.5L25 1.5L24.5 0.9ZM9.5 10.1L9.1 43.5L10.5 44.6L15.5 44.5L15.9 23.5L11.9 10.5Z"],[22.5,"M20 0.5L1 0.5L0 1.5L0.1 84.5L0.1 87.5L1 88.8L8 88.8L9 88.6L9.4 87.5L9.6 35.5L22 35.2L22.5 34.5L22.5 1.5L22 0.5ZM11 9.5L9.3 10.5L9.3 25.5L16 26L16.9 25.5L16.4 23.5L12.2 10.5Z"],[25.8,"M3.3 0.5L0.3 0.8L0 1.5L0 87.5L0.2 88.5L1.3 88.8L8.3 88.9L9.4 86.5L9.6 57.5L25.3 57.1L25.8 56.5L25.8 26.5L18.2 1.5L17.3 0.6ZM10.3 17.2L9.3 18.5L9.3 47.5L16.3 48.1L16.8 25.5L14.3 17.9Z"],[25.4,"M0.7 0.6L0 1.5L0 87.5L0.7 88.8L8.7 88.9L9.4 57.5L24.7 57.2L25.4 56.5L25.3 1.5L24.7 0.5ZM10.7 9.4L9.2 10.5L9.2 39.5L9.7 40.5L15.7 40.5L16.2 10.5L15.7 9.5Z"]],"Q":[[25.3,"M3.3 0.5L0.3 0.8L0 1.5L0 87.5L0.2 88.5L1.3 88.9L12.3 89.3L15.3 96.7L16.3 97.5L20.3 97.6L20.8 89.5L21.3 88.8L24.3 88.8L25.3 87.5L25.3 1.5L23.3 0.5ZM9.3 17.2L9 71.5L15.3 72L16.4 71.5L16.4 17.5Z"],[32.7,"M13.4 0.5L9.4 0.7L9 1.5L0 45.5L9.3 88.5L31.4 88.9L32 83.5L25.2 80.5L32.7 45.5L32.6 42.5L23.8 1.5L22.4 0.5ZM13.4 23.4L12 24.5L12.1 63.5L13.4 64.8L19.4 64.9L20.5 64.5L20.7 63.5L20.7 24.5L19.4 23.5Z"],[25.7,"M0.3 1L0 88.5L11.3 88.9L12.3 97.9L20.3 97.9L21 96.5L21 89.5L25.7 88.5L25.6 1.5L24.3 0.9ZM9.3 10.5L9.3 78.5L10.3 79.8L15.3 79.9L16.4 78.5L16.4 10.5L10.3 10Z"]],"R":[[25.5,"M20 0.5L1 0.5L0.1 1.5L0 86.5L1 88.8L8 88.9L9 88.6L9.4 87.5L9.3 53.5L10 53L12.4 53.5L16 88.1L17 88.8L25.4 88.5L21.9 54.5L22 53.5L25.5 52.5L25.5 1.5L25 0.5ZM11 9.5L9.4 10.5L9.4 35.5L10 36.5L15 36.5L16.4 35.5L16.4 10.5L15 9.5Z"],[25,"M0.4 0.9L0 88.5L8.8 88.5L9.4 53L10.7 53.5L18.4 87.4L19.4 88.8L23.4 88.8L24 87.5L24 46.5L23.4 45.6L9.4 45.2L9 36.5L10.4 35.8L24.8 35.5L25 1.5L24.4 0.8ZM9.4 10.1L9 25.5L10.4 26.6L13.4 26.5L14.6 25.5L19.2 10.5Z"],[25.5,"M0.1 0.8L0 88.5L8.8 88.5L9.1 53.5L10.1 52.8L15.1 52.8L16.1 53.1L16.4 54.5L16.6 88.5L25.1 88.7L25.4 44.5L24.1 43.5L10.1 43.5L9.1 42.5L9 38.5L10.1 36.2L24.1 36.2L25.5 35.5L25.4 1.5L24.1 0.5ZM10.1 9.5L9.1 10.5L9.2 26.5L16.1 26.9L16.4 10.5L15.1 9.4Z"]],"S":[[22,"M0.7 0.5L0 1.5L0 51.5L0.7 52.9L12.7 52.9L13.1 53.5L13.2 77.5L12.7 79.5L10.7 79.4L5.2 63.5L0 63.5L0.2 88.5L20.7 88.8L21.8 88.5L22 87.5L22 37.5L21.7 36.4L20.7 36.2L9.7 36.2L9 35.5L9 10.5L10.7 9.4L12 10.5L16.5 25.5L21.7 25.9L22 1.5L20.7 0.6Z"]],"T":[[35.4,"M0 1.5L0 25.5L1 26.5L5 26.5L10.6 10.5L12 10L13.3 10.5L13.4 87.5L14 88.9L22 88.8L22.5 10.5L24.7 10.5L30 26.3L35 26.1L35.4 1.5L30 0.8L1 0.9Z"],[34.7,"M0 0.8L0 10L12.7 10.5L12.7 87.5L12.9 88.5L14 88.8L21 88.8L22 87.5L22 10.5L34 10L34.7 9.5L34.7 1.5L34 0.8Z"],[35.1,"M0 1.1L0 17L12 17.1L13 18.5L13 87.5L14 88.8L21 88.8L22.1 88.5L22.3 87.5L22.3 18.5L23 17.2L34 17.2L35 16.5L35.1 1.5L34 0.8Z"],[34.7,"M3.6 1.1L0 16.5L0.6 17.1L12.6 17.2L13.1 18.5L13.2 88.5L21.6 88.8L22.2 87.5L22.2 18.5L23.6 17.1L34.6 17.1L34.7 15.5L31.9 2.5L30.6 0.8Z"]],"U":[[25.4,"M0.3 1L0 87.5L1.3 88.5L24.3 88.6L25.3 86.5L25.4 1.5L24.3 0.8L17.3 0.9L16 1.5L16 62.5L11.3 63L9.3 62.5L9.3 1.5L8.3 0.8Z"]],"V":[[32.3,"M2 0.5L0 1.5L9.6 87.5L9.9 88.5L11 88.8L22 88.8L32.3 1.5L31 0.4L21 0.4L20.5 1.5L20.3 49.5L19 50.2L13 50.2L11.6 49.5L11.6 1.5L11 0.5Z"],[25.3,"M0.3 0.5L0 88.5L24.3 88.8L25.3 87.5L25.3 1.5L24.3 0.4L17.3 0.5L16 1.5L16 62.5L11.6 77.5L10.3 79.5L8.9 78.5L9 1.5L8.3 0.5Z"]],"W":[[55.9,"M11 0.5L1 0.5L0 1.5L10 88.5L23.3 88.5L23.6 39.5L25 38.5L32 38.4L32.7 40.5L32.7 88.5L46 88.6L55.9 1.5L55 0.5L45 0.4L44 1.5L44.4 64.5L42 65L34.7 1.5L34 0.4L22 0.5L14.5 64.5L13 65L11.6 64.5L12 2.5Z"],[72.6,"M0.9 0.5L0 1.5L0.4 6.5L9.9 88.5L31.6 88.5L32.3 39.5L32.9 38.8L35.9 38.8L39.9 38.8L41 39.5L40.9 88.5L62.6 88.5L72.3 6.5L72.6 1.5L72 0.5L63.9 0.5L63.4 1.5L54.3 76.5L54 78.5L52.9 79.5L51.9 79.5L51.4 78.5L42.6 1.5L41.9 0.5L30.9 0.4L30 1.5L21.3 78.5L19.9 79.5L18.6 78.5L9.4 1.5L8.9 0.6Z"],[52.8,"M0.3 0.8L0 88.5L21.6 88.5L22 39.5L23.3 38.8L30.3 38.8L30.9 88.5L52.3 88.8L52.8 1.5L52.3 0.8L44.3 0.8L43.8 1.5L43.8 78.5L43.3 79.5L42.3 79.6L41 75.5L32.8 1.5L31.3 0.5L20.3 0.5L11.7 74.5L10.3 79.6L9.3 79.5L8.8 78.5L8.8 1.5L8.3 0.8Z"],[72.7,"M0.9 0.4L0 1.5L0.5 7.5L9.9 88.4L31.5 88.5L32.2 39.5L32.9 38.4L38.9 38.4L41.2 39.5L41.2 88.5L62.9 88.6L72.2 7.5L72.7 1.5L72 0.5L63.9 0.5L63.4 1.5L56.1 61.5L55.5 64.5L53.9 65L49.9 64.5L43.1 1.5L41.9 0.5L30.9 0.5L29.9 1.3L22.9 64.5L19.9 65L17 64.5L16.7 62.5L9.4 1.5L8.9 0.5Z"]],"X":[[35.7,"M0.4 0.2L0 2.5L9 44.5L0 88.5L12.9 88.5L13.1 58.5L14.4 57.5L21.4 57.5L22.4 58.5L22.7 88.5L35.4 88.8L35.7 87.5L26.5 44.5L35.7 0.5L22.7 0.5L22.5 30.5L21.4 31.9L14.4 31.8L13.4 31.6L13.1 30.5L12.9 0.5Z"]],"Y":[[35.6,"M0.4 0.5L0 3.5L12.9 61.5L13.2 88.5L21.4 88.8L22.4 88.5L22.7 87.5L23 59.5L35.6 1.5L34.4 0.5L23.4 0.5L22.4 1.5L22.3 35.5L21.4 36.5L14.4 36.6L13 35.5L13 1.5L12.4 0.5Z"]],"Z":[[22.7,"M2.3 0.5L0 1.5L0.3 25.9L5.8 25.5L10.7 10.5L11.3 9.5L12.8 10.5L0.1 79.5L0.2 88.5L22.3 88.6L22.3 63.2L16.9 63.5L12.6 77.5L11.3 79.5L10.3 79.6L9.9 78.5L22.6 10.5L22.7 1.5L21.3 0.5Z"],[22.4,"M0.1 1L0.1 9.6L10.1 9.8L10.6 10.5L0 88.5L21.1 88.8L22.4 87.5L22.1 79.9L12.1 79.5L11.5 78.5L22.2 1.5L21.1 0.8Z"],[22.6,"M0.5 0.4L0 25.5L0.5 26.2L5.8 25.5L10.5 10.5L11.5 9.4L12.7 10.5L0.2 78.5L0.2 88.5L21.5 88.9L22.6 87.5L22.6 63.5L17.5 63L14.4 71.5L12.5 72.2L11.2 71.5L21.9 13.5L22.5 1.5L21.5 0.5Z"]]};
function sample(box){
 const slider=(name,label,lo,hi,step,value)=>`<label class="adjust"><span>${label}<output for="t-${name}"></output></span><input id="t-${name}" type="range" min="${lo}" max="${hi}" step="${step}" value="${value}"></label>`;
 box.innerHTML=`<div class="labHead"><label>Набери слово <input type="text" value="TRUFANOV" maxlength="28" aria-label="Слово латиницей" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="A–Z"></label>
 <button type="button" class="labReset" title="Сбросить настройки">Сбросить <span aria-hidden="true">↺</span></button></div>
 <div class="testStrip" role="group" aria-label="Образец Clumsy"><div class="testWord"></div></div>
 <div class="labFoot"><button type="button" class="altShapes">Другие формы <span aria-hidden="true">↻</span></button><button class="swell" type="button" aria-pressed="false">Волна <svg viewBox="0 0 28 15" aria-hidden="true"><path d="M1 8Q7 -3 14 8T27 8" stroke="currentColor" stroke-width="2" fill="none"/></svg></button></div>
 <div class="adjustments">
 ${slider('size','Размер',30,214,1,120)}
 ${slider('track','Трекинг',-3,26,1,6)}
 <label class="whichPair">Пара букв<select aria-label="Пара букв"></select></label>
 ${slider('kern','Кернинг',-10,22,1,0)}
 </div>
 <div class="labNote" role="status"></div>`;
 const $=s=>box.querySelector(s),input=$('input[type=text]'),word=$('.testWord'),strip=$('.testStrip'),pair=$('select'),size=$('#t-size'),track=$('#t-track'),kern=$('#t-kern'),note=$('.labNote'),alts=$('.altShapes'),wave=$('.swell');
 let letters=[],variant=[],offsets=[],manual=false,pairIndex=-1;
 function value(e,v){e.parentElement.querySelector('output').textContent=v;e.style.setProperty('--value',(e.value-e.min)/(e.max-e.min)*100+'%')}
 function typeset(){
  const scale=Number(size.value)/89;
  word.style.setProperty('--glyph',size.value+'px');
  strip.style.setProperty('--sample',size.value+'px');
  const k=+track.value;
  Array.from(word.children).forEach((el,i)=>{
   el.style.marginLeft=i?Math.max(-13,k+(offsets[i-1]||0))*scale+'px':'0';
   el.classList.toggle('pairMark',i===pairIndex||i===pairIndex+1&&pairIndex>=0)
  });
  value(size,size.value+' px');value(track,(k>0?'+':'')+k);value(kern,(kern.value>0?'+':'')+kern.value)
 }
 function select(show=false){
  pairIndex=pair.disabled?-1:Number(pair.value);kern.disabled=pair.disabled;kern.value=offsets[pairIndex]||0;
  typeset();
  if(show&&pairIndex!==-1){
   const start=word.children[pairIndex],next=word.children[pairIndex+1];
   const pos=(start.offsetLeft+next.offsetLeft+next.offsetWidth)/2;
   strip.scrollLeft=pos-strip.clientWidth/2
  }
 }
 function draw(){
  let sum=0,canChange=false;
  word.innerHTML=letters.map((ch,i)=>{
   const forms=outlines[ch];const [w,d]=forms?forms[variant[i]%forms.length]:[24,null];
   sum+=w+6;const alt=forms?.length>1;canChange||=alt;
   const style=`style="--w:${w/89};--step:${-i*.115}s"`;
   if(!d)return '<span '+style+'></span>';
   let svg=`<svg viewBox="-1 -2 ${w+2} 102" aria-hidden="true" preserveAspectRatio="none"><path d="${d}" fill="currentColor" fill-rule="evenodd"/></svg>`;
   return alt?`<button type="button" data-alt="${i}" aria-label="Изменить форму ${ch}, позиция ${i+1}" title="Другая форма ${ch}" ${style}>${svg}</button>`:`<span aria-label="${ch}" ${style}>${svg}</span>`
  }).join('');
  if(!manual)size.value=Math.min(162,Math.max(30,Math.floor((box.clientWidth*.85)*89/(sum-6))));
  alts.disabled=!canChange;
  word.setAttribute('aria-label',letters.join(''));select();
 }
 function init(){
  manual=false;letters=Array.from(input.value.replace(/[^a-zA-Z ]/g,'').trim().toUpperCase()||'CLUMSY');
  note.textContent=/[^a-zA-Z ]/.test(input.value)?'В образце есть только латиница A–Z.':'';
  variant=letters.map(()=>0);offsets=letters.map(()=>0);
  const pairs=letters.map((c,i)=>c!==' '&&letters[i+1]&&letters[i+1]!==' '?`<option value="${i}">${c}${letters[i+1]} · ${i+1}–${i+2}</option>`:'').join('');
  pair.disabled=!pairs;pair.innerHTML=pairs||'<option>—</option>';draw()
 }
 input.onfocus=()=>input.select();input.oninput=init;
 size.oninput=()=>{manual=true;typeset()};
 track.oninput=typeset;
 kern.oninput=()=>{if(pairIndex>=0)offsets[pairIndex]=Number(kern.value);typeset()};
 pair.onchange=()=>select(true);
 alts.onclick=()=>{variant=variant.map((v,i)=>v+1);draw()};
 word.onclick=e=>{const el=e.target.closest('[data-alt]');if(!el)return;const i=Number(el.dataset.alt);variant[i]++;draw();word.children[i].focus({preventScroll:true})};
 function sway(on){wave.setAttribute('aria-pressed',on);word.classList.toggle('sway',on)}
 wave.onclick=()=>sway(!word.classList.contains('sway'));
 $('.labReset').onclick=()=>{sway(false);input.value='TRUFANOV';track.value=6;strip.scrollLeft=0;init()};
 init();
 if(window.ResizeObserver){let last=box.clientWidth;
  const ro=new ResizeObserver(()=>{if(!box.isConnected){ro.disconnect();return}if(box.clientWidth!==last&&!manual){last=box.clientWidth;draw()}});
  ro.observe(box)
 }
}


const tailored={
 'avito-infopack':[[0],[1],[2,3],[4,5],[6,7],[8,9],[10]],
 color:[[0],[1,2],[3,4],[5],[6,7]],
 avito:[[0],[1],[2],[3],[4]],
 clumsy:[[0],[1,2],[3],[4,5,6],[7,8]],
 dynasty:[[0],[1],[2]],
 virtuozo:[[0],[1,2],[3],[4]],
 molinari:[[0,1],[2],[3,4],[5,6,7]],
 siberia:[[0],[1,2],[3],[4,5],[6]],
 'case-610':[[0],[1],[2]]
};
function group(w,frames){
 const plan=tailored[w.slug];if(!plan)return null;
 return plan.map((row,i)=>`<div class="editLine" data-plate="${i}">${row.map(j=>frames[j]).join('')}</div>`+(w.slug==='clumsy'&&i===0?'<section class="typeLab" aria-label="Интерактивный образец Clumsy"></section>':'')).join('')
}
function mount(w,story,src,motion){
 if(w.slug==='avito'){
  const btn=story.querySelector('[data-shot="1"]');
  btn.insertAdjacentHTML('beforeend',veil());
  const fig=btn.closest('figure');
  fig.querySelector('figcaption').innerHTML=`<button type="button" class="connect" aria-pressed="false">Соединить точки <span>↗</span></button>`;
  const control=fig.querySelector('.connect');
  function toggle(){
   const show=fig.classList.toggle('joined');
   control.setAttribute('aria-pressed',String(show));control.innerHTML=(show?'Оставить точки':'Соединить точки')+' <span>'+(show?'↺':'↗')+'</span>';
   btn.setAttribute('aria-label',show?'Увеличить надпись':'Соединить точки');
   if(show){btn.dataset.shot='1';btn.dataset.pointer='zoom'}else{delete btn.dataset.shot;delete btn.dataset.pointer}
  }
  control.onclick=toggle;btn.setAttribute('aria-label','Соединить точки');delete btn.dataset.shot;delete btn.dataset.pointer;
  btn.addEventListener('click',e=>{if(!fig.classList.contains('joined')){e.preventDefault();e.stopPropagation();toggle()}})
 }
 if(w.slug==='clumsy')sample(story.querySelector('.typeLab'));
 if(w.slug==='promade'){
  const video=story.querySelector('video'),movie=video.closest('.movie');
  const scrub=document.createElement('input');scrub.type='range';scrub.min=0;scrub.max=1000;scrub.value=0;scrub.setAttribute('aria-label','Повернуть секции тубуса на видео');movie.append(scrub);
  const seek=progress=>{if(!Number.isFinite(video.duration))return;video.pause();video.currentTime=progress*(video.duration-.04)};
  scrub.oninput=()=>{if(!video.readyState){video.onloadedmetadata=()=>seek(scrub.value/1000);video.load()}else seek(scrub.value/1000)};
  video.ontimeupdate=()=>{if(video.duration)scrub.value=Math.round(video.currentTime/video.duration*1000)};
  let start=null;
  movie.addEventListener('pointerdown',e=>{if(e.target!==video||!video.duration)return;start=[e.clientX,video.currentTime/video.duration];video.setPointerCapture(e.pointerId)});
  video.onpointermove=e=>{if(!start||!video.hasPointerCapture(e.pointerId))return;const dist=(e.clientX-start[0])/video.clientWidth;if(Math.abs(dist)>.008)seek((start[1]+dist+1)%1)};
  video.onlostpointercapture=()=>start=null;
  // The horizontal wheel gesture scrubs the actual clip, vertical scrolling stays native.
  movie.addEventListener('wheel',e=>{if(motion.matches||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||!video.duration)return;e.preventDefault();seek((video.currentTime/video.duration+e.deltaX/800+1)%1)},{passive:false})
 }
}
function size(box,limit,ratio){
 const rows=box.querySelectorAll('.editLine');
 if(!rows.length)return false;
 const gap=parseFloat(getComputedStyle(box).columnGap)||14,width=box.clientWidth;
 rows.forEach((row,i)=>{
  const figs=Array.from(row.querySelectorAll('figure')),ns=figs.map(f=>+f.querySelector('img').dataset.n);
  const wrap=width<525&&ns.length>1&&(ns.some(n=>ratio(n)>1.18)||ns.length>2);
  row.classList.toggle('vertical',wrap);
  const maxH=Math.max(375,innerHeight*(i===0?.79:.87));
  const fit=Math.min(maxH,(width-gap*(ns.length-1))/ns.reduce((sum,n)=>sum+ratio(n),0),...ns.map(n=>limit(n)/ratio(n)));
  figs.forEach((f,j)=>{
   const n=ns[j],w=Math.floor(wrap?Math.min(maxH*ratio(n),width,limit(n)):fit*ratio(n));
   f.style.setProperty('--limit',limit(n)+'px');f.style.width=w+'px'
  })
 });
 return true
}
return {group,mount,size}
})();
