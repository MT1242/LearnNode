const connection = require("../config/database");

const vaoTrangChu = (req, res) => {
  let users = [];
  connection.query("select * from users", function (err, results, fields) {
    users = results;
    console.log("Danh sach user la: ", results); // results contains rows returned by server
    // console.log("ressults= ", results); // results contains rows returned by server
     res.send(JSON.stringify(users));
  });

 
};
const functionTest = (req, res) => {
  res.render("sample");
};
module.exports = {
  vaoTrangChu,
  functionTest,
};
