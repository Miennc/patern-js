const createUser = (type,name)=> {
    const base = {name}
    if (type === 'admin') {
        return {
            ...base,
            role:'admin',
            permissions:['read','write','delete']
        }
    }
    if(type==='guest'){
        return {
            ...base,
            role:'guest',
            permissions:['read']
        }
    }
};

const user1 = createUser('admin','Alice')
const user2 = createUser('guest','Bob')
console.log(user1) // { name: 'Alice', role: 'admin', permissions: [ 'read', 'write', 'delete' ] }
console.log(user2) // { name: 'Bob', role: 'guest', permissions: [ 'read' ] }