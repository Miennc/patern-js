const createIterator = (items) => {
    let index = 0;
    return {
        next: () => {
           if (index < items.length) {
                return {value: items[index++], done: false}
           }
              return {value: undefined, done: true}
        }
    }
}
const items = ['a', 'b', 'c']
const iterator = createIterator(items)

let result = iterator.next()
while (!result.done){
    console.log(result)
    result = iterator.next()
}

