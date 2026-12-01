// Right bar
export function createClassifieds(data) {
  let html = "";

  for (let i = 0; i < data.length; i++) {
    let item = data[i];
    
    html += `
      <li>
        <a href="#"><b>&nbsp;${item.title}</b></a><br>
        <span>${item.category}</span>
      </li>
    `;
  }

  return html;
}