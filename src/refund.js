// 第二次测试 CodeBuddy 自动评审
async function refund(db, orderId, amount) {
  const order = await db.query("SELECT * FROM orders WHERE id = '" + orderId + "'");
  if (amount > order.total) return;          // 未返回错误
  order.total = order.total - amount * 1.0;  // 浮点金额
  console.log("refund ok, phone:", order.phone);
  db.save(order);                            // 未 await，异常被吞
}
module.exports = { refund };
