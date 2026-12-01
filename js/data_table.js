
export function createDataTable(array) {
  let html = "";
  for (let i = 0; i < array.length; i++) {
    let item = array[i];
    html += `
        <tr>
            <td class="data-table">
            <a href="#">»${item.text}</a>
            ${item.badge ? `<span style="color: red">${item.badge}</span>` : ""}
            </td>
        </tr>
    `;
  }
  return html;
}

