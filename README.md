# vexencode

A drop-in replacement for the `/v1/chain/abi_json_to_bin` and `/v1/chain/abi_bin_to_json` node routes. Both stopped working once the VEX node moved to Spring 1.2.2; they were removed upstream in Antelope/Leap, and ABI serialization is now a client-side job.

It uses [`@pixelgeniusid/antelope`](https://github.com/pixelgenius-id/antelope) (a fork of `@wharfkit/antelope`) to encode and decode action data against a contract's ABI, so you don't need that route on the node at all.

## Install

```bash
npm install
```

## Usage

```ts
import {abiJsonToBin, abiBinToJson, makeClient} from './abi-codec.ts'

const client = makeClient('http://127.0.0.1:8888') // your VEX node endpoint

// equivalent to abi_json_to_bin
const {binargs} = await abiJsonToBin(client, 'vex.token', 'transfer', {
    from: 'corecorecore',
    to: 'teamgreymass',
    quantity: '0.0042 VEX',
    memo: 'test',
})

// equivalent to abi_bin_to_json
const {args} = await abiBinToJson(client, 'vex.token', 'transfer', binargs)
```

## Test

Runs a real encode-then-decode roundtrip against a live VEX node. You need one reachable at the URL passed to `makeClient`.

```bash
npx tsx test.ts
```
