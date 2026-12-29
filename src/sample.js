// 测试 CodeBuddy 自动评审用的示例代码
function getUser(db, id) {
  const sql = "SELECT * FROM users WHERE id = ?"; // 参数化查询
  try {
    return db.query(sql, [id]);
  } catch (err) {
    console.error("getUser failed:", err);
    throw err;
  }
}

function totalPrice(items) {
  if (!Array.isArray(items)) {
    throw new TypeError("items must be an array");
  }
  let sum = 0; // 单位：分
  for (let i = 0; i < items.length; i++) {
    const price = items[i] && items[i].price;
    if (!Number.isInteger(price) || price < 0) {
      throw new RangeError(`items[${i}].price must be a non-negative integer`);
    }
    const priceCents = Math.round(price * 100); // 元换算为整数分
    sum += priceCents + Math.floor((priceCents + 5) / 10); // 10% 附加费，四舍五入到分
  }
  return sum;
}

module.exports = { getUser, totalPrice };
