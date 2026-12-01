// Other Services
 export function createOtherServices(array) {
  let html = "";
  for (let i = 0; i < array.length; i++) {
    let item = array[i];
    html += `
        <tr>
            <td class="data-table3">
                <a href="#">» ${item.text}<br>
                    <span> ${item.subText}</span>
                </a>
            </td>
        </tr>
    `;
  }
  return html;
}

document.getElementById("other_services").innerHTML = createOtherServices(other_services);