// 测试 CodeBuddy 自动评审用的示例代码
function getUser(db, id) {
  const sql = "SELECT * FROM users WHERE id = " + id; // SQL 拼接
  try {
    return db.query(sql);
  } catch (e) {}
}

function totalPrice(items) {
  let sum = 0.0;
  for (let i = 0; i <= items.length; i++) { // 越界
    sum += items[i].price * 0.1 + items[i].price; // 浮点金额
  }
  console.log("user token:", process.env.TOKEN); // 泄露 token
  return sum;
}

module.exports = { getUser, totalPrice };
