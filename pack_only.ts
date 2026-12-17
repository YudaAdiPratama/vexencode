import {readFileSync, writeFileSync} from 'node:fs'
import {PackedTransaction, SignedTransaction} from '@pixelgeniusid/antelope'

const signed = JSON.parse(readFileSync('/tmp/kunka_signed_tx2.json', 'utf8'))
const packed = PackedTransaction.fromSigned(SignedTransaction.from(signed))
const json = JSON.parse(JSON.stringify(packed))
json.compression = 'zlib' // nodeos JSON API expects the enum name, not the raw byte
const out = JSON.stringify(json, null, 2)
writeFileSync('/tmp/kunka_packed2.json', out)
console.log(out)
