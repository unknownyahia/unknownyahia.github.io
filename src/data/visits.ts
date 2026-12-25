/** Inspection visits a month in Wake County, January 2024 to December 2025. Wake County Open Data, CC BY 4.0, as ClearPlate counts them. */
const counts = [707, 683, 598, 460, 462, 451, 492, 566, 432, 503, 491, 391, 500, 633, 595, 385, 491, 518, 596, 479, 552, 534, 444, 440];
const month = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const visits = counts.map((count, i) => ({ count, month: month.format(Date.UTC(2024, i, 1)) }));
export const most = Math.max(...counts);
