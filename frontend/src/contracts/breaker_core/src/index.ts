
import { Buffer } from "buffer";
import { Client as ContractClient, Spec as ContractSpec } from "@stellar/stellar-sdk/contract";
import type {
  AssembledTransaction,
  ClientOptions as ContractClientOptions,
  MethodOptions,
} from "@stellar/stellar-sdk/contract";
import type {
  u32,
} from "@stellar/stellar-sdk/contract";
export * from "@stellar/stellar-sdk";
export * as contract from "@stellar/stellar-sdk/contract";
export * as rpc from "@stellar/stellar-sdk/rpc";

if (typeof window !== "undefined") {

  window.Buffer = window.Buffer || Buffer;
}


export const networks = {
  testnet: {
    networkPassphrase: "Test SDF Network ; September 2015",
    contractId: "CDTHQ2SJLZ55PWF2UGGAFFQR6YPOOFBU4T6IICVFFRNJUNVFCC4GYTGU",
  }
} as const

export const Errors = {
  1: {message:"LevelNotFound"},
  2: {message:"UnknownInstance"},
  3: {message:"AlreadyCompleted"},
  4: {message:"ObjectiveNotMet"},
  5: {message:"NotInitialised"},
  6: {message:"AccessLocked"},
  7: {message:"InvalidPrerequisite"}
}


export interface LevelInfo {
  validator: string;
  wasm_hash: Buffer;
}





export interface Client {
  /**
   * Construct and simulate a renew transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Anyone can call this for any player: it only pushes expiry dates forward and writes no
   * game state, so it grants nothing and takes nothing away.
   */
  renew: ({player}: {player: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a levels transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  levels: (options?: MethodOptions) => Promise<AssembledTransaction<Array<u32>>>

  /**
   * Construct and simulate a instances transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  instances: ({player, level_id}: {player: string, level_id: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Array<string>>>

  /**
   * Construct and simulate a can_access transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  can_access: ({player, level_id}: {player: string, level_id: u32}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a level_info transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  level_info: ({level_id}: {level_id: u32}, options?: MethodOptions) => Promise<AssembledTransaction<LevelInfo>>

  /**
   * Construct and simulate a is_completed transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_completed: ({player, level_id}: {player: string, level_id: u32}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a set_validator transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_validator: ({level_id, validator}: {level_id: u32, validator: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a set_wasm_hash transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_wasm_hash: ({level_id, wasm_hash}: {level_id: u32, wasm_hash: Buffer}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a register_level transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  register_level: ({level_id, wasm_hash, validator}: {level_id: u32, wasm_hash: Buffer, validator: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a create_instance transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  create_instance: ({player, level_id}: {player: string, level_id: u32}, options?: MethodOptions) => Promise<AssembledTransaction<string>>

  /**
   * Construct and simulate a submit_instance transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  submit_instance: ({instance}: {instance: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a set_prerequisites transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_prerequisites: ({level_id, prerequisites}: {level_id: u32, prerequisites: Array<u32>}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

}
export class Client extends ContractClient {
  static async deploy<T = Client>(
        /** Constructor/Initialization Args for the contract's `__constructor` method */
        {admin}: {admin: string},
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options: MethodOptions &
      Omit<ContractClientOptions, "contractId"> & {
        /** The hash of the Wasm blob, which must already be installed on-chain. */
        wasmHash: Buffer | string;
        /** Salt used to generate the contract's ID. Passed through to {@link Operation.createCustomContract}. Default: random. */
        salt?: Buffer | Uint8Array;
        /** The format used to decode `wasmHash`, if it's provided as a string. */
        format?: "hex" | "base64";
      }
  ): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy({admin}, options)
  }
  constructor(public readonly options: ContractClientOptions) {
    super(
      new ContractSpec([ "AAAABAAAAAAAAAAAAAAABUVycm9yAAAAAAAABwAAAAAAAAANTGV2ZWxOb3RGb3VuZAAAAAAAAAEAAAAAAAAAD1Vua25vd25JbnN0YW5jZQAAAAACAAAAAAAAABBBbHJlYWR5Q29tcGxldGVkAAAAAwAAAAAAAAAPT2JqZWN0aXZlTm90TWV0AAAAAAQAAAAAAAAADk5vdEluaXRpYWxpc2VkAAAAAAAFAAAAAAAAAAxBY2Nlc3NMb2NrZWQAAAAGAAAAAAAAABNJbnZhbGlkUHJlcmVxdWlzaXRlAAAAAAc=",
        "AAAAAQAAAAAAAAAAAAAACUxldmVsSW5mbwAAAAAAAAIAAAAAAAAACXZhbGlkYXRvcgAAAAAAABMAAAAAAAAACXdhc21faGFzaAAAAAAAA+4AAAAg",
        "AAAABQAAAAAAAAAAAAAAC1dhc21IYXNoU2V0AAAAAAEAAAANd2FzbV9oYXNoX3NldAAAAAAAAAIAAAAAAAAACGxldmVsX2lkAAAABAAAAAEAAAAAAAAACXdhc21faGFzaAAAAAAAA+4AAAAgAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADFZhbGlkYXRvclNldAAAAAEAAAANdmFsaWRhdG9yX3NldAAAAAAAAAIAAAAAAAAACGxldmVsX2lkAAAABAAAAAEAAAAAAAAACXZhbGlkYXRvcgAAAAAAABMAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAD0xldmVsUmVnaXN0ZXJlZAAAAAABAAAAEGxldmVsX3JlZ2lzdGVyZWQAAAACAAAAAAAAAAhsZXZlbF9pZAAAAAQAAAABAAAAAAAAAAl3YXNtX2hhc2gAAAAAAAPuAAAAIAAAAAAAAAAC",
        "AAAABQAAAAAAAAAAAAAAEFByZXJlcXVpc2l0ZXNTZXQAAAABAAAAEXByZXJlcXVpc2l0ZXNfc2V0AAAAAAAAAgAAAAAAAAAIbGV2ZWxfaWQAAAAEAAAAAQAAAAAAAAANcHJlcmVxdWlzaXRlcwAAAAAAA+oAAAAEAAAAAAAAAAI=",
        "AAAAAAAAAI9BbnlvbmUgY2FuIGNhbGwgdGhpcyBmb3IgYW55IHBsYXllcjogaXQgb25seSBwdXNoZXMgZXhwaXJ5IGRhdGVzIGZvcndhcmQgYW5kIHdyaXRlcyBubwpnYW1lIHN0YXRlLCBzbyBpdCBncmFudHMgbm90aGluZyBhbmQgdGFrZXMgbm90aGluZyBhd2F5LgAAAAAFcmVuZXcAAAAAAAABAAAAAAAAAAZwbGF5ZXIAAAAAABMAAAAA",
        "AAAAAAAAAAAAAAAGbGV2ZWxzAAAAAAAAAAAAAQAAA+oAAAAE",
        "AAAAAAAAAAAAAAAJaW5zdGFuY2VzAAAAAAAAAgAAAAAAAAAGcGxheWVyAAAAAAATAAAAAAAAAAhsZXZlbF9pZAAAAAQAAAABAAAD6gAAABM=",
        "AAAAAAAAAAAAAAAKY2FuX2FjY2VzcwAAAAAAAgAAAAAAAAAGcGxheWVyAAAAAAATAAAAAAAAAAhsZXZlbF9pZAAAAAQAAAABAAAAAQ==",
        "AAAAAAAAAAAAAAAKbGV2ZWxfaW5mbwAAAAAAAQAAAAAAAAAIbGV2ZWxfaWQAAAAEAAAAAQAAB9AAAAAJTGV2ZWxJbmZvAAAA",
        "AAAAAAAAAAAAAAAMaXNfY29tcGxldGVkAAAAAgAAAAAAAAAGcGxheWVyAAAAAAATAAAAAAAAAAhsZXZlbF9pZAAAAAQAAAABAAAAAQ==",
        "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAANc2V0X3ZhbGlkYXRvcgAAAAAAAAIAAAAAAAAACGxldmVsX2lkAAAABAAAAAAAAAAJdmFsaWRhdG9yAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAANc2V0X3dhc21faGFzaAAAAAAAAAIAAAAAAAAACGxldmVsX2lkAAAABAAAAAAAAAAJd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAA",
        "AAAAAAAAAAAAAAAOcmVnaXN0ZXJfbGV2ZWwAAAAAAAMAAAAAAAAACGxldmVsX2lkAAAABAAAAAAAAAAJd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAAAAAACXZhbGlkYXRvcgAAAAAAABMAAAAA",
        "AAAAAAAAAAAAAAAPY3JlYXRlX2luc3RhbmNlAAAAAAIAAAAAAAAABnBsYXllcgAAAAAAEwAAAAAAAAAIbGV2ZWxfaWQAAAAEAAAAAQAAABM=",
        "AAAAAAAAAAAAAAAPc3VibWl0X2luc3RhbmNlAAAAAAEAAAAAAAAACGluc3RhbmNlAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAARc2V0X3ByZXJlcXVpc2l0ZXMAAAAAAAACAAAAAAAAAAhsZXZlbF9pZAAAAAQAAAAAAAAADXByZXJlcXVpc2l0ZXMAAAAAAAPqAAAABAAAAAA=" ]),
      options
    )
  }
  public readonly fromJSON = {
    renew: this.txFromJSON<null>,
        levels: this.txFromJSON<Array<u32>>,
        instances: this.txFromJSON<Array<string>>,
        can_access: this.txFromJSON<boolean>,
        level_info: this.txFromJSON<LevelInfo>,
        is_completed: this.txFromJSON<boolean>,
        set_validator: this.txFromJSON<null>,
        set_wasm_hash: this.txFromJSON<null>,
        register_level: this.txFromJSON<null>,
        create_instance: this.txFromJSON<string>,
        submit_instance: this.txFromJSON<null>,
        set_prerequisites: this.txFromJSON<null>
  }
}