export function createJob(data) {
  let html = "";

  for (let i = 0; i < data.length; i++) {
    let item = data[i];

    const spanStyle = item.italic ? 'style="font-style: italic; font-size: 12px"' : '';
    const extraBreak = item.extraBreak ? '<br>&nbsp;' : '';
    const imgSource = item.isNew ? 'new.gif' : 'static.png';
    const imgAlt = item.isNew ? 'new' : 'static';

    html += `
      <li>
        <img src="images/${imgSource}" alt="${imgAlt}">
        <a href="#"><b>&nbsp;&nbsp;${item.title}</b></a><br>
        <span ${spanStyle}>${item.company}&nbsp;</span>
        ${extraBreak}<img src="images/companydetails.png" alt="companydetail">
      </li>
    `;
  }

  return html;
}