// 测试 CodeBuddy 自动评审用的示例代码
function getUser(db, id) {
  const sql = "SELECT * FROM users WHERE id = ?";
  try {
    return db.query(sql, [id]);
  } catch (e) {
    throw new Error("查询用户失败", { cause: e });
  }
}

function totalPrice(items) {
  let sumCents = 0;
  for (let i = 0; i < items.length; i++) {
    const priceCents = Math.round(items[i].price * 100);
    sumCents += priceCents + Math.round(priceCents / 10);
  }
  return sumCents / 100;
}

module.exports = { getUser, totalPrice };
