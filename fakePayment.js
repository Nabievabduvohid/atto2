
function fakePayment(amount, method = "Telefon to'lovi") {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.2) {
        const transaction = {
          id: "TX" + Date.now(),
          amount,
          method,
          date: new Date().toLocaleString("uz-UZ"),
          status: "success"
        };
        localStorage.setItem("lastReceipt", JSON.stringify(transaction));
        resolve(transaction);
      } else {
        reject({ status: "failed", message: "To'lov amalga oshmadi!" });
      }
    }, 1200);
  });
}
