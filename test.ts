import assert from 'node:assert/strict'
import {abiBinToJson, abiJsonToBin, makeClient} from './abi-codec.ts'

const client = makeClient()

const args = {
    from: 'corecorecore',
    to: 'teamgreymass',
    quantity: '0.0042 VEX',
    memo: 'roundtrip test',
}

const {binargs} = await abiJsonToBin(client, 'vex.token', 'transfer', args)
assert.ok(/^[0-9a-f]+$/.test(binargs), `binargs is not hex: ${binargs}`)
console.log('abi_json_to_bin ->', binargs)

const {args: decoded} = await abiBinToJson(client, 'vex.token', 'transfer', binargs)
console.log('abi_bin_to_json ->', decoded)

assert.deepEqual(decoded, args, 'encode/decode roundtrip mismatch')

console.log('OK: abi_json_to_bin <-> abi_bin_to_json roundtrip matches')
