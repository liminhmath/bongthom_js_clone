// Other Announcements
export function createOtherAnnouncements(array) {
  let html = "";
  for (let i = 0; i < array.length; i++) {
    let item = array[i];
    html += `
        <tr>
            <td class="data-table2">
            <a href="#">»${item.text} &nbsp;(${item.count})</a>
            </td>
        </tr>
    `;
  }
  return html;
}
