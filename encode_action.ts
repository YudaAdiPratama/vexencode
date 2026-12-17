import {abiJsonToBin, makeClient} from './abi-codec.ts'
const client = makeClient()
const {binargs} = await abiJsonToBin(client, 'vex.token', 'transfer', {
    from: 'kunka',
    to: 'indodaxvexan',
    quantity: '0.1000 VEX',
    memo: 'sign_transaction live test',
})
console.log(binargs)
