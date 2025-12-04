const vaoTrangChu = (req, res) => {
  res.send("Xin chao day la trang chu");
};
const functionTest = (req, res) =>
{
 res.render("sample");  
}
module.exports = 
{
    vaoTrangChu,functionTest
}