/**
 * Play with URLs
 * @param {string} url - The URL that's we want to manipulate
 * @param {string} param - The parameter that we want to change or add
 * @returns {string} The result URL.
 */
function addOrChangeUrlParameter(url, param) {
  console.log("url, param: ", url, param)
  const arr = url.split("?")

  const res = [arr[0]]
  console.log("arr: ", arr, arr.length)
  let flag = false

  if (!param) {
    return url
  } else if (arr.length === 1) {
    return url.concat("?", param)
  };

  let arrKey = []
  if (arr[1].includes("&")) {
    arrKey = arr[1].split("&")
  } else {
    arrKey = arr[1]
  }
  console.log("arrKey=arr[1]: ", arrKey)



  const [paramKey, paramValue] = param.split("=")
  const [urlKey1, urlValue1] = arrKey.split("=")

  if (urlKey1 === paramKey) {
    res.push("?", param)
    flag = true
  } else {
    res.push("?", arr[1])
  }

  for (const urlKeyValue of arrKey.slice(1)) {
    console.log("urlKeyValue: ", urlKeyValue)
    const [urlKey, urlValue] = urlKeyValue.split("=")

    if (urlKey === paramKey) {
      res.push("&", param)
      flag = true
    } else {
      res.push("&", urlKeyValue)
    }
  }
  
  if (flag === true) {
    console.log(res.join(""))
    return res.join("")
  } else {
    res.push("&", param)
    console.log(res.join(""))
    return res.join("")
  }
}


console.log(addOrChangeUrlParameter("www.example.com", "key=value"))

console.log(addOrChangeUrlParameter("www.example.com?key=value", "key2=value2"))
// -> 'www.example.com?key=value&key2=value2' (adds another parameter).

console.log(addOrChangeUrlParameter("www.example.com?key=oldValue`", "key=newValue"))
// ->'www.example.com?key=newValue' (changes the parameter).