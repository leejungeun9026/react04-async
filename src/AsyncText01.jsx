
function AsyncText01() {
  // function printMe() {
  //   console.log("hello world");
  // }
  // setTimeout(printMe, 3000)
  // console.log("대기 중")
  // console.log("대기 중2")

  // function increase(number, callback) {
  //   setTimeout(() => {
  //     const result = number + 10;
  //     if (callback) {
  //       callback(result);
  //     }
  //   }, 1000)
  // }
  // 
  // increase(0, result => {
  //   console.log(result);
  //   increase(result, result => {
  //     console.log(result);
  //   })
  // })

  function increase(number) {
    const promise = new Promise((response, reject) => {
      setTimeout(() => {
        const result = number + 10;
        if (result >= 50) {
          const e = new Error("number too big");
          return reject(e);
        }
        response(result);
      }, 1000)
    })
    return promise;
  }

  async function runTask() {
    try {
      let result = await increase(0);
      console.log(result);
      result = await increase(result);
      console.log(result);
      result = await increase(result);
      console.log(result);
      result = await increase(result);
      console.log(result);
      result = await increase(result);
      console.log(result);
    } catch (e) {
      console.log(e)
    }
  }
  runTask();

  // increase(0)
  //   .then(number => {
  //     console.log(number);
  //     return increase(number)
  //   })
  //   .then(number => {
  //     console.log(number);
  //     return increase(number)
  //   })
  //   .then(number => {
  //     console.log(number);
  //     return increase(number)
  //   })
  //   .then(number => {
  //     console.log(number);
  //     return increase(number)
  //   })
  //   .catch(e => {
  //     console.log(e);
  //   })

  return (
    <div>
      AsyncText01
    </div>
  )
}

export default AsyncText01