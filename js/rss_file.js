// RSS File
export function createRSSFile(array) {
  let html = "";
  for (let i = 0; i < array.length; i++) {
    let item = array[i];
    html += `
        <tr>
            <td class="feed-icon">
                <div class="feed-icon-data">
                    <img src="images/feed-icon.png" alt="feed-icon">
                    <a href="#">
                     ${item.text}
                    </a>
                </div>
            </td>
        </tr>
    `;
  }
  return html;
}

