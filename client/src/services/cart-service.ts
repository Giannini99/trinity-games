import type { ICartItem, IProduct } from "@/commons/types";

const CART_UPDATED_EVENT = "cartUpdated";

const notifyCartUpdated = () => {
  window.dispatchEvent(new Event(CART_UPDATED_EVENT));
};

const getCurrentUsername = () => {
  const user =
    localStorage.getItem("authenticatedUser") ||
    localStorage.getItem("user") ||
    localStorage.getItem("trinity_user");

  if (!user) {
    return "guest";
  }

  try {
    const parsed = JSON.parse(user);

    if (parsed?.username) {
      return parsed.username;
    }
  } catch {
    return user.replaceAll('"', "");
  }

  return "guest";
};

const getCartKey = () => {
  return `trinity_cart_${getCurrentUsername()}`;
};

const getCart = (): ICartItem[] => {
  const storedCart = localStorage.getItem(getCartKey());

  if (!storedCart) {
    return [];
  }

  return JSON.parse(storedCart) as ICartItem[];
};

const saveCart = (cart: ICartItem[]) => {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  notifyCartUpdated();
};

const addToCart = (product: IProduct) => {
  const cart = getCart();

  const existingItem = cart.find((item) => item.product.id === product.id);

  if (existingItem) {
    existingItem.quantidade += 1;
  } else {
    cart.push({
      product,
      quantidade: 1,
    });
  }

  saveCart(cart);
};

const updateQuantity = (productId: number, quantidade: number) => {
  let cart = getCart();

  if (quantidade <= 0) {
    cart = cart.filter((item) => item.product.id !== productId);
  } else {
    cart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantidade } : item
    );
  }

  saveCart(cart);
};

const removeFromCart = (productId: number) => {
  const cart = getCart().filter((item) => item.product.id !== productId);
  saveCart(cart);
};

const clearCart = () => {
  localStorage.removeItem(getCartKey());
  notifyCartUpdated();
};

const getTotalItems = () => {
  return getCart().reduce((total, item) => total + item.quantidade, 0);
};

const getTotal = () => {
  return getCart().reduce(
    (total, item) => total + item.product.preco * item.quantidade,
    0
  );
};

const CartService = {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  getTotalItems,
  getTotal,
};

export default CartService;