function romanToInt(s: string): number {
    const lib = {
        "1": "I",
        "5": "V",
        "10": "X",
        "50": "L",
        "100": "C",
        "500": "D",
        "1000": "M"
    }

  const romans: string[] = s.split("")
  console.log(romans)
  const numbers: number[] = []
  let result: number = 0
  const getRomanWeight = (roman: string) => Object.keys(lib).find(key => lib[key] === roman)
    // Take the approperiate number I = 1
  romans.forEach((roman, index, entries) => {
    const currentWeight = Number(getRomanWeight(entries[index]))
    const prevWeight = Number(getRomanWeight(entries[index - 1]))
    for (const [key, value] of Object.entries(lib)) {
        if (roman === value) {
          // if (!numbers.includes(Number(key))) numbers.push(Number(key))
          // else {
          //   numbers.pop()
          //   numbers.push(currentWeight - prevWeight)
          // }

          numbers.push(Number(key))
        }
    }
  })

  console.log(numbers)
    let skip = false;
    numbers.forEach((number, index, entries) => {
      if (skip) {
        skip = false
        return
      }
      const currentNumber = entries[index]
      const nextNumber = entries[index + 1]
      if (index !== numbers.length - 1) {

        if (currentNumber >= nextNumber) {
          result += currentNumber
        } else {
          result += nextNumber - currentNumber
          skip = true
        }
      } else {
        result += currentNumber
      }
        console.log(`result: `, result)
    })


  return result
};

console.log(romanToInt("IV"))
