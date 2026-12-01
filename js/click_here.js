// Click here
 export function createClickhere(array) {
  let html = "";
  for (let i = 0; i < array.length; i++) {
    let item = array[i];
    html += `
        <tr>
          <td class="click-here">
            <a href="#" style="color:blue; text-decoration: underline;">
              <b>${item.linkText}</b>
            </a>
            ${item.description}
          </td>
        </tr>
    `;
  }
  return html;
}
