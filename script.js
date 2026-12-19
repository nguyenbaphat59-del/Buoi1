const products = [
  {
    name: "Áo dài thêu họa tiết",
    price: 122000,
    image: "images/ao-dai-tho-hoa-tiet.jpg",
  },
  {
    name: "Áo dài truyền thống",
    price: 400000,
    image: "images/ao-dai-truyen-thong.jpg",
  },
  {
    name: "Áo dài",
    price: 350000,
    image: "images/ao-dai.jpg",
  },
  {
    name: "Áo dài hiện đại",
    price: 564000,
    image: "images/ao-dai-hien-dai.jpg",
  }
];

const grid = document.querySelector("#product-grid");
const notice = document.querySelector("#notice");
let cartItems = 0;
let noticeTimeout;

function createCartIcon() {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2ZM1 2v2h2l3.6 7.59-1.35 2.45A2 2 0 0 0 7 17h12v-2H7l1.1-2h7.45a2 2 0 0 0 1.75-1.03L21 5H5.21l-.94-2H1Zm15 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2Z");
  icon.append(path);

  return icon;
}

function showCartNotice(productName) {
  cartItems += 1;
  notice.textContent = `Đã thêm ${productName} vào giỏ hàng (${cartItems})`;
  notice.classList.add("is-visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2200);
}

function renderProducts() {
  for (const product of products) {
    const card = document.createElement("article");
    card.className = "product";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.loading = "lazy";

    const name = document.createElement("h2");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `${product.price}đ`;

    const addButton = document.createElement("button");
    addButton.className = "add-to-cart";
    addButton.type = "button";
    addButton.append(createCartIcon());
    addButton.addEventListener("click", () => showCartNotice(product.name));

    card.append(image, name, price, addButton);
    grid.append(card);
  }
}

renderProducts();
