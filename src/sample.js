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
  let sum = 0; // 单位：分
  for (let i = 0; i < items.length; i++) {
    const priceCents = Math.round(items[i].price * 100); // 元换算为整数分
    sum += priceCents + Math.floor((priceCents + 5) / 10); // 10% 附加费，四舍五入到分
  }
  return sum;
}

module.exports = { getUser, totalPrice };
