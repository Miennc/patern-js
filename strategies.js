const strategies = {
    normal: (p) => p,
    discount: (p) => p * 0.5,
    vip: (p) => p * 10,
}

const getPrice = (price, type='normal') => {
    return strategies[type](price)
}

const a = getPrice(100);
const b = getPrice(200, 'vip')
console.log(a)
console.log(b)