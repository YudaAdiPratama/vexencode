// Replacement for /v1/chain/abi_json_to_bin & abi_bin_to_json, removed from the
// node since Spring 1.2.2. Same flow as the vexascan go-scanserver implementation
// (api/abi_encoder.go, api/abi_decoder.go), but serialization is handled by the
// built-in Serializer from @pixelgeniusid/antelope instead of manual byte packing.
import {ABI, APIClient, Serializer} from '@pixelgeniusid/antelope'

export function makeClient(url = 'http://127.0.0.1:8888') {
    return new APIClient({url})
}

function actionStructType(abi: ABI, action: string): string {
    const entry = abi.actions.find((a) => String(a.name) === action)
    if (!entry) throw new Error(`action '${action}' not found in abi`)
    return String(entry.type)
}

// equivalent to ABIJSONToBin (handlers.go:1464)
export async function abiJsonToBin(
    client: APIClient,
    code: string,
    action: string,
    args: Record<string, unknown>
) {
    const {abi: rawAbi} = await client.v1.chain.get_abi(code)
    const abi = ABI.from(rawAbi)
    const type = actionStructType(abi, action)
    const bytes = Serializer.encode({object: args, type, abi})
    return {binargs: bytes.hexString}
}

// equivalent to ABIBinToJSON (handlers.go:1439)
export async function abiBinToJson(
    client: APIClient,
    code: string,
    action: string,
    binargs: string
) {
    const {abi: rawAbi} = await client.v1.chain.get_abi(code)
    const abi = ABI.from(rawAbi)
    const type = actionStructType(abi, action)
    const args = Serializer.decode({data: binargs, type, abi})
    return {args: Serializer.objectify(args)}
}
