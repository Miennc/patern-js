let instance;

function getApiClient() {
    if(!instance){
        instance = {id: Date.now()}
    }
    return instance
}

const a = getApiClient()
const b = getApiClient()

console.log(a===b,'log')
console.log(a)