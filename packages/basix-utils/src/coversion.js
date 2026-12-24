

 const decimalToBinaryFn = (num,radix = 2) => {
  let start = num
  let stems = ''
  while(start > 0) {
    stems = (start % radix) + stems
    start = Math.floor(start / radix)
  }
  return stems
}
 const decimalToBinary = (num,radix = 2) => {
  return num.toString(radix)
}

const binaryToDecimal = (num) => {
  const str = num.toString()
  let result = 0
  let i = 0
  while(i < str.length) {
   const cur = str[i]
   result += Number(cur) * Math.pow(2, str.length - i - 1)
   i++
  }
  return result
}

const binaryToDecimalFn = (num,radix = 2) => {
  return parseInt(num,radix)
}


const binaryToHexFn = (num) => {
  const map = {
    '0000': '0',
    '0001': '1',
    '0010': '2',
    '0011': '3',    
    '0100': '4',
    '0101': '5',  
    '0110': '6',
    '0111': '7',
    '1000': '8',
    '1001': '9',
    '1010': 'A',
    '1011': 'B',
    '1100': 'C',
    '1101': 'D',
    '1110': 'E',
    '1111': 'F',
  }
  let result = ''
  for(let i = 0; i < num.length; i += 4) {
    const cur = num.slice(i, i + 4)
    result += map[cur]
  }
  return result
}

const binaryToHex = (num) => {
  return num.toString(16)
}

